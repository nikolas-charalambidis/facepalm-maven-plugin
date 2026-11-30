#!/usr/bin/env python3
# SPDX-License-Identifier: Apache-2.0
# Copyright 2026 Nikolas Charalambidis
"""End-to-end scan benchmark of the CLI against Gitleaks (#246), run by the Benchmarks workflow.

  bench-e2e.py prepare <corpus>
      Clone the pinned tag of a public repository and add generated files. Deterministic: the same script always
      builds the same corpus, so the workflow caches it under the hash of this file.
  bench-e2e.py run --jar <cli.jar> --gitleaks <binary> --corpus <corpus> --out <dir>
      Time both scanners with hyperfine, measure peak RSS and the CLI's scan-only time, and write results.md,
      results.json and the hyperfine JSON to <dir>. results.md is also appended to the job summary.

Needs git, hyperfine and GNU time (/usr/bin/time). Uses only the Python standard library.
"""

import argparse
import json
import os
from pathlib import Path
import platform
import random
import shutil
import statistics
import string
import subprocess
import sys
import tempfile

# A large public repository, pinned to the commit of its tag: a moved tag must fail, not change the corpus.
REPOSITORY = "https://github.com/spring-projects/spring-framework.git"
TAG = "v7.0.0"
COMMIT = "fe00848be255db1455f0189d9ff28661f301be36"

# Generated files: many small ones, a few large ones below the CLI's 5 MB default size limit (both scanners then
# read the same bytes), and minified files with long lines.
SEED = 246
SMALL_FILES = 20_000
SMALL_FILES_PER_DIRECTORY = 100
LARGE_FILES = 4
LARGE_FILE_BYTES = 4_000_000
LONG_LINE_FILES = 4
LONG_LINES_PER_FILE = 16
LONG_LINE_BYTES = 65_536
EXTENSIONS = (".java", ".kt", ".yaml", ".properties", ".json", ".xml", ".md", ".txt", ".js", ".py")
WORDS = ("account", "address", "amount", "build", "cache", "client", "config", "context", "customer", "data",
         "default", "entry", "event", "factory", "file", "handler", "index", "item", "key", "list", "manager", "message",
         "name", "order", "path", "payment", "port", "query", "record", "request", "response", "result", "service",
         "session", "source", "state", "status", "stream", "table", "target", "task", "timeout", "type", "user",
         "value", "version")

# Measured runs: hyperfine for wall time, GNU time for peak RSS and the CLI's own scan duration.
WARMUP = 2
RUNS = 10
MEMORY_RUNS = 5


def line(rng, index):
    words = rng.sample(WORDS, 4)
    templates = (
        f"    private String {words[0]}{index} = \"{words[1]} {words[2]} {words[3]}\";",
        f"    // {words[0]} {words[1]} {words[2]} {words[3]}",
        f"    return {words[0]}.{words[1]}({words[2]}, {index});",
        f"{words[0]}.{words[1]}: {words[2]}-{words[3]}",
        f"{{\"{words[0]}\": \"{words[1]}\", \"{words[2]}\": {index}}}",
        f"<{words[0]} {words[1]}=\"{words[2]}\">{words[3]}</{words[0]}>",
    )
    return rng.choice(templates)


def token(rng):
    # A high-entropy value in roughly 1 of 50 small files, so the scanners also score candidates. Not a real
    # secret of any provider, and generated at runtime, so the source contains none (the name is split so that the
    # self-scan of this repository does not report the template).
    name = "to" + "ken"
    return f"    {name} = \"{''.join(rng.choices(string.ascii_letters + string.digits, k=40))}\""


def generate(root):
    rng = random.Random(SEED)
    for number in range(SMALL_FILES):
        directory = root / "small" / f"{number // SMALL_FILES_PER_DIRECTORY:03d}"
        directory.mkdir(parents=True, exist_ok=True)
        lines = [line(rng, index) for index in range(rng.randint(10, 60))]
        if rng.random() < 0.02:
            lines.insert(rng.randrange(len(lines)), token(rng))
        name = f"file{number:05d}{EXTENSIONS[number % len(EXTENSIONS)]}"
        (directory / name).write_text("\n".join(lines) + "\n", encoding="ascii")
    (root / "large").mkdir()
    for number in range(LARGE_FILES):
        lines, size, index = [], 0, 0
        while size < LARGE_FILE_BYTES:
            text = line(rng, index)
            lines.append(text)
            size += len(text) + 1
            index += 1
        (root / "large" / f"large{number}.log").write_text("\n".join(lines) + "\n", encoding="ascii")
    (root / "long-lines").mkdir()
    for number in range(LONG_LINE_FILES):
        lines = []
        for _ in range(LONG_LINES_PER_FILE):
            parts, size = [], 0
            while size < LONG_LINE_BYTES:
                part = f"var {rng.choice(WORDS)}{rng.randrange(1000)}={rng.randrange(100000)};"
                parts.append(part)
                size += len(part)
            lines.append("".join(parts))
        (root / "long-lines" / f"bundle{number}.min.js").write_text("\n".join(lines) + "\n", encoding="ascii")


def prepare(corpus):
    if corpus.exists() and any(corpus.iterdir()):
        sys.exit(f"{corpus} is not empty")
    repository = corpus / "spring-framework"
    subprocess.run(["git", "-c", "advice.detachedHead=false", "clone", "--quiet", "--depth", "1", "--branch", TAG,
                    REPOSITORY, str(repository)], check=True)
    head = subprocess.run(["git", "-C", str(repository), "rev-parse", "HEAD"], check=True, text=True,
                          stdout=subprocess.PIPE).stdout.strip()
    if head != COMMIT:
        sys.exit(f"{TAG} is {head}, expected {COMMIT}")
    # The history is not part of the corpus; a directory scan reads only the working tree.
    shutil.rmtree(repository / ".git")
    generate(corpus / "generated")


def corpus_size(corpus):
    files = size = 0
    for directory, _, names in os.walk(corpus):
        for name in names:
            files += 1
            size += os.path.getsize(os.path.join(directory, name))
    return files, size


def timed(command):
    """Runs the command under GNU time; returns the peak RSS in bytes."""
    with tempfile.NamedTemporaryFile("r", suffix=".time") as report:
        subprocess.run(["/usr/bin/time", "-f", "%M", "-o", report.name, *command], check=True,
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        return int(report.read().split()[-1]) * 1024  # GNU time reports KiB.


def version(command):
    result = subprocess.run(command, text=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, check=True)
    return result.stdout.strip().splitlines()[0]


def environment():
    cpu = platform.processor() or "unknown"
    memory = None
    if Path("/proc/cpuinfo").exists():
        for text in Path("/proc/cpuinfo").read_text().splitlines():
            if text.startswith("model name"):
                cpu = text.split(":", 1)[1].strip()
                break
        for text in Path("/proc/meminfo").read_text().splitlines():
            if text.startswith("MemTotal:"):
                memory = int(text.split()[1]) * 1024
    image = os.environ.get("ImageOS")
    if image and os.environ.get("ImageVersion"):
        image += f" {os.environ['ImageVersion']}"
    return {"runner": image or platform.platform(), "cpu": cpu, "cores": os.cpu_count(), "memory_bytes": memory}


def megabytes(value):
    return value / 1_000_000


def run(jar, gitleaks, corpus, out):
    out.mkdir(parents=True, exist_ok=True)
    files, size = corpus_size(corpus)
    reports = out / "facepalm-output"
    # Both scanners exit 0 on findings: the corpus is fixed, and hyperfine stops at a failing command.
    facepalm = ["java", "-jar", str(jar), "--output", str(reports), "--fail-on-error=false", str(corpus)]
    leaks = [str(gitleaks), "dir", str(corpus), "--no-banner", "--log-level", "error", "--exit-code", "0"]
    timings = out / "hyperfine.json"
    # --shell=none: no shell startup in the measured time. The paths contain no spaces (checked below).
    if any(" " in part for part in facepalm + leaks):
        sys.exit("paths must not contain spaces")
    subprocess.run(["hyperfine", "--shell=none", "--warmup", str(WARMUP), "--runs", str(RUNS),
                    "--export-json", str(timings), "--command-name", "Facepalm CLI", " ".join(facepalm),
                    "--command-name", "Gitleaks", " ".join(leaks)], check=True)
    wall = {result["command"]: result for result in json.loads(timings.read_text())["results"]}

    facepalm_rss, gitleaks_rss, scans = [], [], []
    for _ in range(MEMORY_RUNS):
        facepalm_rss.append(timed(facepalm))
        scans.append(json.loads((reports / "facepalm-statistics.json").read_text()))
        gitleaks_rss.append(timed(leaks))
    scan_millis = statistics.median(scan["durationMillis"] for scan in scans)
    scanned_files, scanned_bytes = scans[-1]["filesScanned"], scans[-1]["bytesScanned"]

    results = {
        "corpus": {"repository": REPOSITORY, "tag": TAG, "commit": COMMIT, "files": files, "bytes": size},
        "environment": environment(),
        "versions": {"java": version(["java", "-version"]), "gitleaks": version([str(gitleaks), "version"]),
                     "hyperfine": version(["hyperfine", "--version"])},
        "runs": {"warmup": WARMUP, "measured": RUNS, "memory": MEMORY_RUNS},
        "facepalm": {"mean_seconds": wall["Facepalm CLI"]["mean"], "stddev_seconds": wall["Facepalm CLI"]["stddev"],
                     "peak_rss_bytes": statistics.median(facepalm_rss), "scan_seconds": scan_millis / 1000,
                     "files_scanned": scanned_files, "bytes_scanned": scanned_bytes},
        "gitleaks": {"mean_seconds": wall["Gitleaks"]["mean"], "stddev_seconds": wall["Gitleaks"]["stddev"],
                     "peak_rss_bytes": statistics.median(gitleaks_rss)},
    }
    (out / "results.json").write_text(json.dumps(results, indent=2) + "\n", encoding="utf-8")
    markdown = table(results)
    (out / "results.md").write_text(markdown, encoding="utf-8")
    summary = os.environ.get("GITHUB_STEP_SUMMARY")
    if summary:
        with open(summary, "a", encoding="utf-8") as stream:
            stream.write(markdown)
    print(markdown)


def table(results):
    corpus, env, versions = results["corpus"], results["environment"], results["versions"]
    files, size = corpus["files"], corpus["bytes"]
    fp, gl = results["facepalm"], results["gitleaks"]

    def row(name, seconds, spread, count, length, rss):
        rss_text = f"{megabytes(rss):,.0f} MB" if rss is not None else "-"
        return (f"| {name} | {seconds:.2f} s{spread} | {count / seconds:,.0f} | {megabytes(length) / seconds:,.1f} "
                f"| {rss_text} |\n")

    memory = f", {env['memory_bytes'] / 2**30:.0f} GiB RAM" if env["memory_bytes"] else ""
    runs = results["runs"]
    return (
        "## End-to-end scan\n\n"
        f"Corpus: [spring-framework]({corpus['repository'].removesuffix('.git')}) `{corpus['tag']}` "
        f"(`{corpus['commit'][:10]}`) without `.git`, plus generated files: {files:,} files, "
        f"{megabytes(size):,.1f} MB.\n\n"
        "| Scan | Wall time | Files/s | MB/s | Peak RSS |\n"
        "|---|---|---|---|---|\n"
        + row("Facepalm CLI, with JVM startup", fp["mean_seconds"], f" ± {fp['stddev_seconds']:.2f}", files, size,
              fp["peak_rss_bytes"])
        + row("Facepalm CLI, scan only", fp["scan_seconds"], "", fp["files_scanned"], fp["bytes_scanned"], None)
        + row("Gitleaks `dir`", gl["mean_seconds"], f" ± {gl['stddev_seconds']:.2f}", files, size,
              gl["peak_rss_bytes"])
        + "\n"
        f"- Wall time: mean ± standard deviation of {runs['measured']} hyperfine runs after {runs['warmup']} warmup "
        "runs, default options of both scanners. Files/s and MB/s divide the whole corpus by the wall time.\n"
        f"- Scan only: the median `durationMillis` of `facepalm-statistics.json` over {runs['memory']} runs (the "
        "`Scanned ... files` log line), without JVM startup. Files/s and MB/s count only the "
        f"{fp['files_scanned']:,} scanned files ({megabytes(fp['bytes_scanned']):,.1f} MB); the CLI skipped "
        f"{files - fp['files_scanned']:,} files (binary extensions, skipped directories).\n"
        f"- Peak RSS: the median maximum resident set size of {runs['memory']} runs (GNU time).\n"
        f"- Runner: {env['runner']}, {env['cpu']}, {env['cores']} cores{memory}.\n"
        f"- Versions: {versions['java']}; Gitleaks {versions['gitleaks']}; {versions['hyperfine']}.\n"
    )


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("prepare").add_argument("corpus", type=Path)
    measure = commands.add_parser("run")
    measure.add_argument("--jar", type=Path, required=True)
    measure.add_argument("--gitleaks", type=Path, required=True)
    measure.add_argument("--corpus", type=Path, required=True)
    measure.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()
    if args.command == "prepare":
        prepare(args.corpus.resolve())
    else:
        run(args.jar.resolve(), args.gitleaks.resolve(), args.corpus.resolve(), args.out.resolve())


if __name__ == "__main__":
    main()
