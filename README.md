# flowscope

> **Most pipeline tools show you the shape. flowscope shows you the flow.**

Offline data flow and pipeline analyzer: profile pipelines, detect bottlenecks, compute information flow, and validate invariants. Zero dependencies. Runs entirely offline.

**Who it's for:** data engineers profiling pipeline stages, platform teams validating SLAs and data contracts, and analysts who need offline pipeline diagnostics.

<p align="center">
  <a href="https://github.com/nikhilgiri047/flowscope/actions/workflows/ci.yml"><img src="https://github.com/nikhilgiri047/flowscope/actions/workflows/ci.yml/badge.svg" alt="CI status" /></a>
  <a href="https://github.com/nikhilgiri047/flowscope/releases"><img src="https://img.shields.io/github/v/release/nikhilgiri047/flowscope?color=7c3aed&label=release" alt="Latest release" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-22c55e.svg" alt="MIT license" /></a>
  <img src="https://img.shields.io/badge/runtime-Node.js%2018%2B-339933?logo=node.js&logoColor=white" alt="Node.js 18+" />
  <img src="https://img.shields.io/badge/dependencies-zero-0ea5e9" alt="Zero dependencies" />
</p>

<p align="center">
  <img src="docs/screenshots/overview.png" alt="flowscope dashboard: pipeline profile with bottlenecks, information flow, and invariant checks" width="100%" />
</p>

### The 6 theory domains

Analyze your pipeline and receive:

- **Queueing theory** — M/M/1, M/M/c, M/G/1 models with bottleneck detection and backpressure modeling
- **Information theory** — Shannon, Rényi, Tsallis entropy; KL/JS divergence; mutual information; transfer entropy
- **Graph theory** — pipeline DAG analysis, topological sort, cycle detection, critical path, betweenness centrality
- **Statistics** — percentiles p50-p999, z-score anomalies, IQR outliers, distribution fitting
- **Formal methods** — invariant checking, SLA compliance, data contract validation
- **Predictive analytics** — performance prediction, throughput forecasting, capacity planning

### What you'll get

Profile your pipeline and receive:

- **Bottleneck detection** — identify the slowest stage with queueing theory
- **Information flow** — Shannon and Rényi entropy of data flow between stages
- **Critical path** — the longest path through the pipeline DAG
- **SLA validation** — check if your pipeline meets its SLA commitments
- **Data profiling** — schema drift detection and quality scores
- **Throughput forecasting** — predict future throughput from historical data
- **CLI** for terminals and scripts
- **Local dashboard** with pipeline profiles and information-flow charts

## Contents

- [Why flowscope?](#why-flowscope)
- [Key features](#key-features)
- [Quick start](#quick-start)
- [Example output](#example-output)
- [The 6 theory domains](#the-6-theory-domains)
- [How it works](#how-it-works)
- [API](#api)
- [Dashboard](#dashboard)
- [Limitations](#limitations)
- [Documentation](#documentation)
- [FAQ](#faq)
- [Getting help](#getting-help)
- [Contributing](#contributing)
- [License](#license)
- [Roadmap](#roadmap)

## Why flowscope?

Data pipelines are complex, and finding the bottleneck is hard. flowscope analyzes your pipeline offline — no cloud, no database, no external service. It profiles data, detects bottlenecks, computes information-theoretic measures, and validates invariants.

| | flowscope | Typical alternative |
| --- | :---: | :---: |
| Queueing and information-theory metrics | Yes | No |
| Runs fully offline with zero dependencies | Yes | Cloud pipeline service |
| Formal invariant and SLA checks | Yes | Rarely |
| Bottleneck detection with critical path | Yes | Manual inspection |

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

1. Install:

   ```bash
   npm install flowscope
   ```

2. Analyze your pipeline:

   ```bash
   npx flowscope analyze pipeline.json
   ```

3. Profile data:

   ```bash
   npx flowscope profile data.json
   ```

4. Start the dashboard:

   ```bash
   npm start
   ```

   A local dashboard opens on port 3000 with pipeline profiles, bottlenecks, and information-flow charts.

## Example output

```
flowscope v1.0.0
Pipeline: ETL pipeline (4 stages)
Throughput: 1200 records/min
Bottleneck: transform stage (capacity: 800 records/min)

Stage analysis:
  ingest:    2000 records/min, 0.5ms avg latency, 0.01 entropy
  transform:  800 records/min, 12.3ms avg latency, 1.2 entropy  ← BOTTLENECK
  validate:  1500 records/min, 1.2ms avg latency, 0.3 entropy
  load:      1800 records/min, 0.8ms avg latency, 0.1 entropy

Information flow:
  Mutual info (ingest→transform): 0.85 bits
  KL divergence (transform→validate): 0.12 bits

SLA check:
  ✅ Latency p99 < 50ms (actual: 34ms)
  ❌ Throughput > 1000 records/min (actual: 800 records/min)
```

## The 6 theory domains

**Information theory** — Shannon, Rényi, Tsallis entropy, KL/JS divergence, mutual information, transfer entropy. Measures uncertainty and flow between pipeline stages.

**Queueing theory** — M/M/1, M/M/c, M/G/1 models. Detects bottlenecks and models backpressure.

**Graph theory** — Pipeline DAG analysis, topological sort, cycle detection, critical path, betweenness centrality. Finds the longest path and single points of failure.

**Statistics** — Percentiles p50-p999, z-score anomalies, IQR outliers, distribution fitting. Detects anomalous stages.

**Formal methods** — Invariant checking, SLA compliance, data contract validation. Validates your pipeline against its contracts.

**Predictive analytics** — Performance prediction, throughput forecasting, capacity planning. Predicts future throughput from historical data.

## How it works

The analysis is deterministic and explainable. Core building blocks:

- Shannon, Rényi, and Tsallis entropy
- M/M/1, M/M/c, M/G/1 queue models
- DAG critical path and betweenness centrality
- Statistical methods: percentiles, anomalies, distribution fitting

Every result is computed locally. No cloud calls, no telemetry, no hidden heuristics.

## API

```js
import { analyzePipeline, profileStage, detectBottleneck, checkSLA } from 'flowscope';

const pipeline = analyzePipeline('pipeline.json');
console.log(pipeline.bottleneck, 'is the bottleneck');
console.log(pipeline.throughput, 'records/min');

const profile = profileStage('transform');
console.log(profile.latency, 'ms avg', profile.entropy, 'bits');

const sla = checkSLA(pipeline);
console.log(sla.passed, 'SLAs passed,', sla.failed, 'failed');
```

Advanced helpers are available on the same instance: `getEntropy, getQueueMetrics, getCriticalPath, getAnomalies, getForecast`.

## Dashboard

The local dashboard (`ui/dashboard.html`) shows pipeline profiles, bottlenecks, and information-flow charts. It supports light and dark themes. It runs fully offline: no CDNs, no network calls.

## Limitations

- Input must be a pipeline description in JSON format.
- Queueing models assume steady-state; transient behavior is not modeled.
- The dashboard shows sample data; load your own pipeline to see real numbers.
- Graph metrics require a valid pipeline DAG; cycles are detected but not analyzed.

## Documentation

- [PRIOR_ART.md](PRIOR_ART.md) — prior art and where this project adds value
- [SECURITY.md](SECURITY.md) — how to report a vulnerability
- [CONTRIBUTING.md](CONTRIBUTING.md) — development setup and pull request rules
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) — community standards

## FAQ

**Does it run in a browser?** The dashboard is plain HTML/CSS/JS and works offline. The flowscope engine runs on Node.js.

**Can I use it in CI?** Yes. Call the API functions in a Node script and fail the build on SLA violations or detected bottlenecks.

**Does it send data anywhere?** No. All computation runs on your machine.

**Why not just use a pipeline profiler?** Pipeline profilers show you stage times. flowscope shows you the information flow, queueing behavior, and formal invariants behind the numbers.

## Getting help

- Open an [issue](https://github.com/nikhilgiri047/flowscope/issues) for bugs or feature requests.
- Start a [discussion](https://github.com/nikhilgiri047/flowscope/discussions) for questions.
- See [SECURITY.md](SECURITY.md) to report a vulnerability privately.

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first, run the test suite, and keep changes focused.

```bash
npm install
npm test
```

## License

MIT &copy; [nikhilgiri047](https://github.com/nikhilgiri047/flowscope). See [LICENSE](LICENSE). This project is free to use, modify, and distribute.

## Roadmap

- [ ] Source code parser to auto-extract pipeline stages
- [ ] GitHub Action for CI pipeline validation
- [ ] VS Code extension with inline profiling
- [ ] More queueing models (M/M/c/K, M/G/1/N)

## Star this repo

If flowscope helps you understand your pipeline better, please star the repo. It helps others discover the project.

## Star history

<p align="center">
  <a href="https://star-history.com/#nikhilgiri047/flowscope&Date"><img src="https://api.star-history.com/svg?repos=nikhilgiri047/flowscope&type=Date" alt="Star history chart" width="600" /></a>
</p>
