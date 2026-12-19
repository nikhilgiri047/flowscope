# Prior Art Analysis

## Existing Tools

| Tool | Focus | Gap |
|------|-------|-----|
| Apache Airflow | Pipeline orchestration | No offline analysis, no information theory |
| dbt | Data transformation | No queueing theory, no bottleneck detection |
| Great Expectations | Data validation | No predictive analytics, no graph analysis |
| Pandas Profiling | Data profiling | No formal methods, no SLA compliance |
| Deequ | Data quality | No transfer entropy, no causal inference |

## flowscope's Unique Value

1. **Zero Dependencies**: Pure Node.js, no npm packages
2. **Offline-First**: No cloud, no database, no external service
3. **Information Theory**: Shannon, Rényi, Tsallis entropy; KL/JS divergence; mutual information; transfer entropy
4. **Queueing Theory**: M/M/1, M/M/c, M/G/1 models; bottleneck detection; backpressure
5. **Graph Theory**: Pipeline DAG; topological sort; cycle detection; critical path; betweenness centrality
6. **Formal Methods**: Invariant checking; SLA compliance; data contract validation
7. **Predictive Analytics**: Performance prediction; throughput forecasting; capacity planning
8. **Data Profiling**: Schema drift; quality scoring; field profiling

## Gap Summary

flowscope fills the gap between data pipeline orchestration (Airflow) and data validation (Great Expectations) by providing offline, theory-backed analysis of data flow characteristics.
