# flowscope

Offline data flow and pipeline analyzer: profile data pipelines, detect bottlenecks, compute information flow, validate invariants.

## Quick Start

```bash
npm install
npm test
npm start
```

## Why It Exists

Data pipelines are complex. When they break, finding the bottleneck is hard. flowscope analyzes your data flow offline — no cloud, no database, no external service. It profiles data, detects bottlenecks, computes information-theoretic measures, and validates invariants.

## Key Features

- **Information Theory**: Shannon, Rényi, Tsallis entropy; KL/JS divergence; mutual information; transfer entropy
- **Queueing Theory**: M/M/1, M/M/c, M/G/1 models; bottleneck detection; backpressure modeling
- **Graph Theory**: Pipeline DAG analysis; topological sort; cycle detection; critical path; betweenness centrality
- **Statistical Methods**: Percentiles (p50-p999); Z-score anomaly detection; IQR outliers; distribution fitting; correlation
- **Formal Methods**: Invariant checking; SLA compliance; data contract validation
- **Predictive Analytics**: Performance prediction; throughput forecasting; capacity planning
- **Data Profiling**: Schema drift detection; data quality scoring; field profiling
- **Zero Dependencies**: Pure Node.js, no npm packages required

## Architecture

```
flowscope/
├── src/
│   ├── advanced.js    # 50+ advanced theoretical functions
│   ├── index.js       # Module exports
│   ├── server.js      # HTTP server
│   └── cli.js         # Command-line interface
├── tests/
│   └── run.js         # 57 tests
├── ui/
│   └── dashboard.html # Interactive dashboard
└── package.json
```

## License

MIT
