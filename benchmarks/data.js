window.BENCHMARK_DATA = {
  "lastUpdate": 1798477745618,
  "repoUrl": "https://github.com/nikolas-charalambidis/facepalm-maven-plugin",
  "entries": {
    "JMH": [
      {
        "commit": {
          "author": {
            "name": "Ashfaq Riyaldeen",
            "username": "Ashfaq-Riyaldeen",
            "email": "136952339+Ashfaq-Riyaldeen@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f089c5af8d626dab02816e812bebe396149c02cf",
          "message": "feat: add selectable HTML and SARIF scan reports (#461)\n\n* feat: add selectable HTML and SARIF scan reports\n\n* fix: address scan reporting review feedback\n\n* fix: resolve Maven SARIF paths from the Git root\n\n* fix: handle report paths outside the source root",
          "timestamp": "2026-12-07T09:51:38Z",
          "url": "https://github.com/nikolas-charalambidis/facepalm-maven-plugin/commit/f089c5af8d626dab02816e812bebe396149c02cf"
        },
        "date": 1796674062768,
        "tool": "jmh",
        "benches": [
          {
            "name": "dev.nichar.facepalm.bench.EvaluatorBenchmark.evaluate ( {\"evaluator\":\"EntropyEvaluator\"} )",
            "value": 16.197503356137744,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.EvaluatorBenchmark.evaluate ( {\"evaluator\":\"FileExtensionEvaluator\"} )",
            "value": 7.404344356323539,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.EvaluatorBenchmark.evaluate ( {\"evaluator\":\"LocationEvaluator\"} )",
            "value": 42.8842751483762,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.EvaluatorBenchmark.evaluate ( {\"evaluator\":\"PlaceholderSuppressorEvaluator\"} )",
            "value": 15.594425397658057,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.EvaluatorBenchmark.evaluate ( {\"evaluator\":\"PublicExposureEvaluator\"} )",
            "value": 0.5302459571773481,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.EvaluatorBenchmark.evaluate ( {\"evaluator\":\"SurroundingContextEvaluator\"} )",
            "value": 32.18075922636799,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.ExtractorBenchmark.extract",
            "value": 11667.206983127437,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.ExtractorBenchmark.extractSparse",
            "value": 11330.064877604698,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.PatternBenchmark.allPatternsOnAllLines",
            "value": 1164.6764132412875,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.ScannerEngineBenchmark.scan",
            "value": 576.7827821,
            "unit": "ms/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ashfaq Riyaldeen",
            "username": "Ashfaq-Riyaldeen",
            "email": "136952339+Ashfaq-Riyaldeen@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "800a5832c86ebe020170a96053c1ff0e60b92dc6",
          "message": "perf: prefilter secret patterns with line keywords (#462)\n\n* perf: prefilter secret patterns with line keywords\n\nCache a shared ASCII keyword automaton with resolved detection patterns and run only candidate built-in regexes on each raw line. Preserve custom patterns, multiline scanning, and finding order.\n\nAdd sample keyword checks, automaton tests, fixture differential tests, and a fuzz equivalence oracle. Clean verification, site generation, and quality checks passed on Java 17; full and staged corpus findings remain identical.\n\nThe measured Windows scan-only improvement is 2.31x. The required threefold performance acceptance and populated fuzz-corpus verification remain pending.\n\n* perf: reduce keyword prefilter and matcher overhead\n\nFlatten automaton transitions, skip keyword-free lines safely, and create\nmatchers lazily while preserving per-file matcher reuse.\n\nCover XML keyword samples and replay a populated differential fuzz corpus.\nPreserve raw seed bytes, wire test resources without filtering, and\ndocument the corpus replay command.\n\nJava 17 clean verification, site generation, quality gates and JMH passed.\nThe suite reported 840 unit/regression cases with six skips and all 28\nintegration tests passed. Full and staged findings remain identical.\nLinux scan-only medians improved from 29.258 s to 9.260 s (3.16x).\n\n* test: use imports in keyword prefilter tests\n\nReplace inline fully qualified names in the four reviewed test classes with imports, following the existing file conventions.\n\nVerified with Java 17: 305 targeted cases and mvn clean verify passed, including 840 unit/regression cases with six skips and all 28 integration tests.\n\n* chore: address keyword prefilter review feedback\n\nDocument built-in keyword registration and the fuzz equivalence check. Use one custom pattern in the differential test, retaining separate overflow coverage, and align comment and paragraph wrapping with the review.\n\nJava 17 clean verification and site generation passed, including 305 targeted cases, 840 unit/regression cases with six skips and all 28 integration tests.",
          "timestamp": "2026-12-09T09:47:56Z",
          "url": "https://github.com/nikolas-charalambidis/facepalm-maven-plugin/commit/800a5832c86ebe020170a96053c1ff0e60b92dc6"
        },
        "date": 1797301782008,
        "tool": "jmh",
        "benches": [
          {
            "name": "dev.nichar.facepalm.bench.EvaluatorBenchmark.evaluate ( {\"evaluator\":\"EntropyEvaluator\"} )",
            "value": 11.777386725597136,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.EvaluatorBenchmark.evaluate ( {\"evaluator\":\"FileExtensionEvaluator\"} )",
            "value": 5.358641436002694,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.EvaluatorBenchmark.evaluate ( {\"evaluator\":\"LocationEvaluator\"} )",
            "value": 31.999020268497816,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.EvaluatorBenchmark.evaluate ( {\"evaluator\":\"PlaceholderSuppressorEvaluator\"} )",
            "value": 9.976312690079453,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.EvaluatorBenchmark.evaluate ( {\"evaluator\":\"PublicExposureEvaluator\"} )",
            "value": 0.4313615156148497,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.EvaluatorBenchmark.evaluate ( {\"evaluator\":\"SurroundingContextEvaluator\"} )",
            "value": 23.917258119140456,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.ExtractorBenchmark.extract",
            "value": 350.3633871518396,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.ExtractorBenchmark.extractSparse",
            "value": 80.47025989403278,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.PatternBenchmark.allPatternsOnAllLines",
            "value": 865.3818183727368,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.ScannerEngineBenchmark.scan",
            "value": 59.740800341176474,
            "unit": "ms/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "facepalm-bot[bot]",
            "username": "facepalm-bot[bot]",
            "email": "355553529+facepalm-bot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "5fe4c6bc06f89c06ebbbf86f4cc0d54a05b3eb2e",
          "message": "ci: bump crate-ci/typos from 1.52.2 to 1.53.0 in the actions group (#468) (#469)\n\nBumps the actions group with 1 update: [crate-ci/typos](https://github.com/crate-ci/typos).\n\nUpdates `crate-ci/typos` from 1.52.2 to 1.53.0\n- [Release notes](https://github.com/crate-ci/typos/releases)\n- [Changelog](https://github.com/crate-ci/typos/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/crate-ci/typos/compare/276087d9a4f06398b3e04825487805e2d7375888...530a344fe896d73d3051f14d9985d10463c95fba)\n\n---\nupdated-dependencies:\n- dependency-name: crate-ci/typos\n  dependency-version: 1.53.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: actions\n...\n\n\n\n(cherry picked from commit 83e0d1a915a3e5fa209f7b68fbf9c3a1bdb6660e)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-18T23:19:03Z",
          "url": "https://github.com/nikolas-charalambidis/facepalm-maven-plugin/commit/5fe4c6bc06f89c06ebbbf86f4cc0d54a05b3eb2e"
        },
        "date": 1797868817816,
        "tool": "jmh",
        "benches": [
          {
            "name": "dev.nichar.facepalm.bench.EvaluatorBenchmark.evaluate ( {\"evaluator\":\"EntropyEvaluator\"} )",
            "value": 11.56411957559813,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.EvaluatorBenchmark.evaluate ( {\"evaluator\":\"FileExtensionEvaluator\"} )",
            "value": 5.896228697181837,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.EvaluatorBenchmark.evaluate ( {\"evaluator\":\"LocationEvaluator\"} )",
            "value": 30.829771778174297,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.EvaluatorBenchmark.evaluate ( {\"evaluator\":\"PlaceholderSuppressorEvaluator\"} )",
            "value": 11.892593080491736,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.EvaluatorBenchmark.evaluate ( {\"evaluator\":\"PublicExposureEvaluator\"} )",
            "value": 0.451852150938295,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.EvaluatorBenchmark.evaluate ( {\"evaluator\":\"SurroundingContextEvaluator\"} )",
            "value": 24.907910537453635,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.ExtractorBenchmark.extract",
            "value": 414.31128376961414,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.ExtractorBenchmark.extractSparse",
            "value": 93.27282744952002,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.PatternBenchmark.allPatternsOnAllLines",
            "value": 1022.2670056391438,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.ScannerEngineBenchmark.scan",
            "value": 71.6872091152381,
            "unit": "ms/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "facepalm-bot[bot]",
            "username": "facepalm-bot[bot]",
            "email": "355553529+facepalm-bot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "5fe4c6bc06f89c06ebbbf86f4cc0d54a05b3eb2e",
          "message": "ci: bump crate-ci/typos from 1.52.2 to 1.53.0 in the actions group (#468) (#469)\n\nBumps the actions group with 1 update: [crate-ci/typos](https://github.com/crate-ci/typos).\n\nUpdates `crate-ci/typos` from 1.52.2 to 1.53.0\n- [Release notes](https://github.com/crate-ci/typos/releases)\n- [Changelog](https://github.com/crate-ci/typos/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/crate-ci/typos/compare/276087d9a4f06398b3e04825487805e2d7375888...530a344fe896d73d3051f14d9985d10463c95fba)\n\n---\nupdated-dependencies:\n- dependency-name: crate-ci/typos\n  dependency-version: 1.53.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: actions\n...\n\n\n\n(cherry picked from commit 83e0d1a915a3e5fa209f7b68fbf9c3a1bdb6660e)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-18T23:19:03Z",
          "url": "https://github.com/nikolas-charalambidis/facepalm-maven-plugin/commit/5fe4c6bc06f89c06ebbbf86f4cc0d54a05b3eb2e"
        },
        "date": 1798477741422,
        "tool": "jmh",
        "benches": [
          {
            "name": "dev.nichar.facepalm.bench.EvaluatorBenchmark.evaluate ( {\"evaluator\":\"EntropyEvaluator\"} )",
            "value": 11.448121394791992,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.EvaluatorBenchmark.evaluate ( {\"evaluator\":\"FileExtensionEvaluator\"} )",
            "value": 6.0077489600325285,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.EvaluatorBenchmark.evaluate ( {\"evaluator\":\"LocationEvaluator\"} )",
            "value": 30.573247073667574,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.EvaluatorBenchmark.evaluate ( {\"evaluator\":\"PlaceholderSuppressorEvaluator\"} )",
            "value": 12.020137722044456,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.EvaluatorBenchmark.evaluate ( {\"evaluator\":\"PublicExposureEvaluator\"} )",
            "value": 0.46447464510985004,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.EvaluatorBenchmark.evaluate ( {\"evaluator\":\"SurroundingContextEvaluator\"} )",
            "value": 26.745713002229138,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.ExtractorBenchmark.extract",
            "value": 413.61335780314823,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.ExtractorBenchmark.extractSparse",
            "value": 96.27025390635094,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.PatternBenchmark.allPatternsOnAllLines",
            "value": 1046.2720265353942,
            "unit": "us/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          },
          {
            "name": "dev.nichar.facepalm.bench.ScannerEngineBenchmark.scan",
            "value": 72.59878272761905,
            "unit": "ms/op",
            "extra": "iterations: 5\nforks: 1\nthreads: 1"
          }
        ]
      }
    ],
    "End-to-end scan": [
      {
        "commit": {
          "author": {
            "name": "Ashfaq Riyaldeen",
            "username": "Ashfaq-Riyaldeen",
            "email": "136952339+Ashfaq-Riyaldeen@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f089c5af8d626dab02816e812bebe396149c02cf",
          "message": "feat: add selectable HTML and SARIF scan reports (#461)\n\n* feat: add selectable HTML and SARIF scan reports\n\n* fix: address scan reporting review feedback\n\n* fix: resolve Maven SARIF paths from the Git root\n\n* fix: handle report paths outside the source root",
          "timestamp": "2026-12-07T09:51:38Z",
          "url": "https://github.com/nikolas-charalambidis/facepalm-maven-plugin/commit/f089c5af8d626dab02816e812bebe396149c02cf"
        },
        "date": 1796674066579,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Hook, 50 staged files: wall time",
            "value": 1.123,
            "range": "± 0.037",
            "unit": "s"
          },
          {
            "name": "Hook, 50 staged files: scan only",
            "value": 0.351,
            "unit": "s"
          },
          {
            "name": "Hook, 50 staged files: peak RSS",
            "value": 172.4,
            "unit": "MB"
          },
          {
            "name": "Full scan: wall time",
            "value": 12.418,
            "range": "± 0.059",
            "unit": "s"
          },
          {
            "name": "Full scan: scan only",
            "value": 11.675,
            "unit": "s"
          },
          {
            "name": "Full scan: peak RSS",
            "value": 393.5,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ashfaq Riyaldeen",
            "username": "Ashfaq-Riyaldeen",
            "email": "136952339+Ashfaq-Riyaldeen@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "800a5832c86ebe020170a96053c1ff0e60b92dc6",
          "message": "perf: prefilter secret patterns with line keywords (#462)\n\n* perf: prefilter secret patterns with line keywords\n\nCache a shared ASCII keyword automaton with resolved detection patterns and run only candidate built-in regexes on each raw line. Preserve custom patterns, multiline scanning, and finding order.\n\nAdd sample keyword checks, automaton tests, fixture differential tests, and a fuzz equivalence oracle. Clean verification, site generation, and quality checks passed on Java 17; full and staged corpus findings remain identical.\n\nThe measured Windows scan-only improvement is 2.31x. The required threefold performance acceptance and populated fuzz-corpus verification remain pending.\n\n* perf: reduce keyword prefilter and matcher overhead\n\nFlatten automaton transitions, skip keyword-free lines safely, and create\nmatchers lazily while preserving per-file matcher reuse.\n\nCover XML keyword samples and replay a populated differential fuzz corpus.\nPreserve raw seed bytes, wire test resources without filtering, and\ndocument the corpus replay command.\n\nJava 17 clean verification, site generation, quality gates and JMH passed.\nThe suite reported 840 unit/regression cases with six skips and all 28\nintegration tests passed. Full and staged findings remain identical.\nLinux scan-only medians improved from 29.258 s to 9.260 s (3.16x).\n\n* test: use imports in keyword prefilter tests\n\nReplace inline fully qualified names in the four reviewed test classes with imports, following the existing file conventions.\n\nVerified with Java 17: 305 targeted cases and mvn clean verify passed, including 840 unit/regression cases with six skips and all 28 integration tests.\n\n* chore: address keyword prefilter review feedback\n\nDocument built-in keyword registration and the fuzz equivalence check. Use one custom pattern in the differential test, retaining separate overflow coverage, and align comment and paragraph wrapping with the review.\n\nJava 17 clean verification and site generation passed, including 305 targeted cases, 840 unit/regression cases with six skips and all 28 integration tests.",
          "timestamp": "2026-12-09T09:47:56Z",
          "url": "https://github.com/nikolas-charalambidis/facepalm-maven-plugin/commit/800a5832c86ebe020170a96053c1ff0e60b92dc6"
        },
        "date": 1797301784566,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Hook, 50 staged files: wall time",
            "value": 0.815,
            "range": "± 0.035",
            "unit": "s"
          },
          {
            "name": "Hook, 50 staged files: scan only",
            "value": 0.221,
            "unit": "s"
          },
          {
            "name": "Hook, 50 staged files: peak RSS",
            "value": 170.3,
            "unit": "MB"
          },
          {
            "name": "Full scan: wall time",
            "value": 2.282,
            "range": "± 0.077",
            "unit": "s"
          },
          {
            "name": "Full scan: scan only",
            "value": 1.71,
            "unit": "s"
          },
          {
            "name": "Full scan: peak RSS",
            "value": 483.9,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "facepalm-bot[bot]",
            "username": "facepalm-bot[bot]",
            "email": "355553529+facepalm-bot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "5fe4c6bc06f89c06ebbbf86f4cc0d54a05b3eb2e",
          "message": "ci: bump crate-ci/typos from 1.52.2 to 1.53.0 in the actions group (#468) (#469)\n\nBumps the actions group with 1 update: [crate-ci/typos](https://github.com/crate-ci/typos).\n\nUpdates `crate-ci/typos` from 1.52.2 to 1.53.0\n- [Release notes](https://github.com/crate-ci/typos/releases)\n- [Changelog](https://github.com/crate-ci/typos/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/crate-ci/typos/compare/276087d9a4f06398b3e04825487805e2d7375888...530a344fe896d73d3051f14d9985d10463c95fba)\n\n---\nupdated-dependencies:\n- dependency-name: crate-ci/typos\n  dependency-version: 1.53.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: actions\n...\n\n\n\n(cherry picked from commit 83e0d1a915a3e5fa209f7b68fbf9c3a1bdb6660e)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-18T23:19:03Z",
          "url": "https://github.com/nikolas-charalambidis/facepalm-maven-plugin/commit/5fe4c6bc06f89c06ebbbf86f4cc0d54a05b3eb2e"
        },
        "date": 1797868821734,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Hook, 50 staged files: wall time",
            "value": 1.289,
            "range": "± 0.054",
            "unit": "s"
          },
          {
            "name": "Hook, 50 staged files: scan only",
            "value": 0.347,
            "unit": "s"
          },
          {
            "name": "Hook, 50 staged files: peak RSS",
            "value": 168.2,
            "unit": "MB"
          },
          {
            "name": "Full scan: wall time",
            "value": 3.514,
            "range": "± 0.192",
            "unit": "s"
          },
          {
            "name": "Full scan: scan only",
            "value": 2.392,
            "unit": "s"
          },
          {
            "name": "Full scan: peak RSS",
            "value": 446.8,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "facepalm-bot[bot]",
            "username": "facepalm-bot[bot]",
            "email": "355553529+facepalm-bot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "5fe4c6bc06f89c06ebbbf86f4cc0d54a05b3eb2e",
          "message": "ci: bump crate-ci/typos from 1.52.2 to 1.53.0 in the actions group (#468) (#469)\n\nBumps the actions group with 1 update: [crate-ci/typos](https://github.com/crate-ci/typos).\n\nUpdates `crate-ci/typos` from 1.52.2 to 1.53.0\n- [Release notes](https://github.com/crate-ci/typos/releases)\n- [Changelog](https://github.com/crate-ci/typos/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/crate-ci/typos/compare/276087d9a4f06398b3e04825487805e2d7375888...530a344fe896d73d3051f14d9985d10463c95fba)\n\n---\nupdated-dependencies:\n- dependency-name: crate-ci/typos\n  dependency-version: 1.53.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: actions\n...\n\n\n\n(cherry picked from commit 83e0d1a915a3e5fa209f7b68fbf9c3a1bdb6660e)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-18T23:19:03Z",
          "url": "https://github.com/nikolas-charalambidis/facepalm-maven-plugin/commit/5fe4c6bc06f89c06ebbbf86f4cc0d54a05b3eb2e"
        },
        "date": 1798477745200,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Hook, 50 staged files: wall time",
            "value": 0.87,
            "range": "± 0.053",
            "unit": "s"
          },
          {
            "name": "Hook, 50 staged files: scan only",
            "value": 0.242,
            "unit": "s"
          },
          {
            "name": "Hook, 50 staged files: peak RSS",
            "value": 170.9,
            "unit": "MB"
          },
          {
            "name": "Full scan: wall time",
            "value": 2.21,
            "range": "± 0.071",
            "unit": "s"
          },
          {
            "name": "Full scan: scan only",
            "value": 1.533,
            "unit": "s"
          },
          {
            "name": "Full scan: peak RSS",
            "value": 466.7,
            "unit": "MB"
          }
        ]
      }
    ]
  }
}