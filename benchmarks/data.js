window.BENCHMARK_DATA = {
  "lastUpdate": 1754140167322,
  "repoUrl": "https://github.com/Sysbaia/n8n-mcp",
  "entries": {
    "n8n-mcp Benchmarks": [
      {
        "commit": {
          "author": {
            "email": "56956555+czlonkowski@users.noreply.github.com",
            "name": "Romuald Członkowski",
            "username": "czlonkowski"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3bfad51519a502d969cc9d0cfb9da5c51ef01ff4",
          "message": "Merge pull request #119 from czlonkowski/ci-cd\n\nfeat: Add automated release system with CI/CD pipeline",
          "timestamp": "2025-08-02T13:03:38+02:00",
          "tree_id": "93edeb3937cf9e36022161f4005c3ed34fe2e2db",
          "url": "https://github.com/Sysbaia/n8n-mcp/commit/3bfad51519a502d969cc9d0cfb9da5c51ef01ff4"
        },
        "date": 1754140166952,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "sample - array sorting - small",
            "value": 0.0189,
            "unit": "ms",
            "range": 0.25360000000000005,
            "extra": "52943 ops/sec"
          },
          {
            "name": "sample - array sorting - large",
            "value": 3.1397,
            "unit": "ms",
            "range": 0.5146999999999999,
            "extra": "319 ops/sec"
          },
          {
            "name": "sample - string concatenation",
            "value": 0.0047,
            "unit": "ms",
            "range": 0.2529,
            "extra": "214042 ops/sec"
          },
          {
            "name": "sample - object creation",
            "value": 0.0662,
            "unit": "ms",
            "range": 0.3111,
            "extra": "15116 ops/sec"
          }
        ]
      }
    ]
  }
}