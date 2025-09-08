window.BENCHMARK_DATA = {
  "lastUpdate": 1757348283583,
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
      },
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
          "id": "9e79b53465fc9c5ea368a316e14e52161b45e529",
          "message": "Merge pull request #178 from amauryconstant/feature/add-readonly-isArchived-property\n\nAdd isArchived field to workflow responses and types",
          "timestamp": "2025-09-04T15:42:20+02:00",
          "tree_id": "f25f250fb33a322faeed9f0fc4abf58cbb6f6f5b",
          "url": "https://github.com/Sysbaia/n8n-mcp/commit/9e79b53465fc9c5ea368a316e14e52161b45e529"
        },
        "date": 1757348282886,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "sample - array sorting - small",
            "value": 0.0189,
            "range": "0.3665",
            "unit": "ms",
            "extra": "52946 ops/sec"
          },
          {
            "name": "sample - array sorting - large",
            "value": 3.2692,
            "range": "2.9949000000000003",
            "unit": "ms",
            "extra": "306 ops/sec"
          },
          {
            "name": "sample - string concatenation",
            "value": 0.0047,
            "range": "0.2896",
            "unit": "ms",
            "extra": "210929 ops/sec"
          },
          {
            "name": "sample - object creation",
            "value": 0.0672,
            "range": "0.3797",
            "unit": "ms",
            "extra": "14884 ops/sec"
          }
        ]
      }
    ]
  }
}