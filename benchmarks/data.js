window.BENCHMARK_DATA = {
  "lastUpdate": 1796674067141,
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
      }
    ]
  }
}