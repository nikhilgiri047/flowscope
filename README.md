<div align="center">
  <img src="docs/banner.svg" alt="flowscope banner" width="100%" />
</div>

<p align="center">
  <a href="https://github.com/nikhilgiri047/flowscope/actions/workflows/ci.yml"><img src="https://github.com/nikhilgiri047/flowscope/actions/workflows/ci.yml/badge.svg" alt="CI status" /></a>
  <a href="https://github.com/nikhilgiri047/flowscope/releases"><img src="https://img.shields.io/github/v/release/nikhilgiri047/flowscope?color=7c3aed&label=release" alt="Latest release" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-22c55e.svg" alt="MIT license" /></a>
  <img src="https://img.shields.io/badge/runtime-Node.js%2018%2B-339933?logo=node.js&logoColor=white" alt="Node.js 18+" />
  <a href="https://github.com/nikhilgiri047/flowscope/stargazers"><img src="https://img.shields.io/github/stars/nikhilgiri047/flowscope?style=social" alt="GitHub stars" /></a>
</p>

<h3 align="center">Profile data pipelines offline: bottlenecks, information flow, and invariant checks.</h3>

<p align="center">Offline data flow and pipeline analyzer: profile pipelines, detect bottlenecks, compute information flow, and validate invariants.</p>

<p align="center">
  <a href="#quick-start"><strong>Quick start</strong></a> &middot;
  <a href="#key-features"><strong>Features</strong></a> &middot;
  <a href="#how-it-works"><strong>How it works</strong></a> &middot;
  <a href="https://github.com/nikhilgiri047/flowscope/discussions"><strong>Discussions</strong></a>
</p>

<p align="center">
  <img src="docs/screenshots/overview.png" alt="flowscope dashboard" width="100%" />
</p>

## Why flowscope?

Data pipelines are complex, and finding the bottleneck is hard. flowscope analyzes your pipeline offline — no cloud, no database, no external service. It profiles data, detects bottlenecks, computes information-theoretic measures, and validates invariants.

| | flowscope | Typical alternative |
| --- | :---: | :---: |
| Queueing and information-theory metrics | Yes | No |
| Runs fully offline with zero dependencies | Yes | Cloud pipeline service |
| Formal invariant and SLA checks | Yes | Rarely |

## Who it's for

- Data engineers profiling pipeline stages
- Platform teams validating SLAs and data contracts
- Analysts who need offline pipeline diagnostics

## Key features

- Information theory: Shannon, Rényi, and Tsallis entropy; KL/JS divergence; mutual information; transfer entropy
- Queueing theory: M/M/1, M/M/c, and M/G/1 models with bottleneck detection and backpressure modeling
- Graph theory: pipeline DAG analysis, topological sort, cycle detection, critical path, betweenness centrality
- Statistics: percentiles p50-p999, z-score anomalies, IQR outliers, distribution fitting
- Formal methods: invariant checking, SLA compliance, data contract validation
- Predictive analytics: performance prediction, throughput forecasting, capacity planning
- Data profiling: schema drift detection and quality scores
- CLI and local dashboard; zero runtime dependencies

## Quick start

**Requirements:** Node.js 18+. Zero runtime dependencies.

```bash
npm install
npm test
npm start
```

A local dashboard opens on port 3000 with pipeline profiles, bottlenecks, and information-flow charts.

## Usage

```bash
node src/cli.js analyze pipeline.json
node src/cli.js profile data.json
```

## How it works

The analysis is deterministic and explainable. Core building blocks:

- Shannon, Rényi, and Tsallis entropy
- M/M/1, M/M/c, M/G/1 queue models
- DAG critical path and betweenness centrality

Every result is computed locally. No cloud calls, no telemetry, no hidden heuristics.

## Documentation

- [PRIOR_ART.md](PRIOR_ART.md) — prior art and where this project adds value
- [SECURITY.md](SECURITY.md) — how to report a vulnerability
- [CONTRIBUTING.md](CONTRIBUTING.md) — development setup and pull request rules
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) — community standards

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first, run the test suite, and keep changes focused.

## License

MIT &copy; [nikhilgiri047](https://github.com/nikhilgiri047/flowscope). See [LICENSE](LICENSE).
