'use strict';

const advanced = require('../src/advanced.js');

let passed = 0;
let failed = 0;

function assert(condition, name) {
  if (condition) { passed++; console.log(`  ✓ ${name}`); }
  else { failed++; console.log(`  ✗ ${name}`); }
}

console.log('=== Information Theory ===');
{
  const values = ['a', 'a', 'b', 'b', 'c'];
  const h = advanced.shannonEntropy(values);
  assert(h > 0, 'shannon entropy > 0');
  const re = advanced.renyiEntropy(values, 2);
  assert(re >= 0, 'renyi entropy >= 0');
  const te = advanced.tsallisEntropy(values, 2);
  assert(te >= 0, 'tsallis entropy >= 0');
  const kl = advanced.klDivergence(['a', 'a', 'b'], ['a', 'b', 'b']);
  assert(kl >= 0, 'KL divergence >= 0');
  const js = advanced.jsDivergence(['a', 'a', 'b'], ['a', 'b', 'b']);
  assert(js >= 0, 'JS divergence >= 0');
  const mi = advanced.mutualInformation([1, 2, 3, 4], [2, 4, 6, 8]);
  assert(mi >= 0, 'mutual information >= 0');
  const te2 = advanced.transferEntropy([1, 2, 3, 4, 5], [2, 4, 6, 8, 10]);
  assert(te2 >= 0, 'transfer entropy >= 0');
  const ne = advanced.normalizedEntropy(values);
  assert(ne >= 0 && ne <= 1, 'normalized entropy in 0-1');
}

console.log('\n=== Queueing Theory ===');
{
  const mm1 = advanced.mm1Queue(10, 20);
  assert(mm1.stable === true, 'M/M/1 stable');
  assert(mm1.utilization === 50, 'M/M/1 utilization = 50%');
  assert(mm1.avgInSystem > 0, 'M/M/1 avg in system > 0');
  assert(mm1.avgInQueue >= 0, 'M/M/1 avg in queue >= 0');

  const mmc = advanced.mmcQueue(10, 5, 3);
  assert(mmc.stable === true, 'M/M/c stable');
  assert(mmc.servers === 3, 'M/M/c servers = 3');

  const mg1 = advanced.mg1Queue(10, 20, 0.5);
  assert(mg1.stable === true, 'M/G/1 stable');
  assert(mg1.model === 'M/G/1', 'M/G/1 model name');

  const bp = advanced.backpressureModel(10, 20, 100);
  assert(bp.stable === true, 'backpressure stable');
  assert(bp.dropProbability >= 0, 'drop probability >= 0');
}

console.log('\n=== Graph Theory ===');
{
  const graph = new Map([['api', ['db', 'cache']], ['db', ['storage']], ['cache', []], ['storage', []]]);
  const topo = advanced.topologicalSort(graph);
  assert(topo.sorted.length === 4, 'topological sort has 4 nodes');
  assert(topo.hasCycle === false, 'no cycle detected');
  const cycles = advanced.detectCycles(graph);
  assert(cycles.length === 0, 'no cycles');
  const cp = advanced.criticalPath(graph, { api: 1, db: 2, cache: 1, storage: 3 });
  assert(cp.path.length > 0, 'critical path found');
  assert(cp.length > 0, 'critical path length > 0');
  const bc = advanced.betweennessCentrality(graph);
  assert(typeof bc === 'object', 'betweenness centrality is object');
  const impact = advanced.dependencyImpact(graph, 10);
  assert(impact.has('api'), 'impact has api');
  assert(impact.get('api').impact > 0, 'api impact > 0');
  const bg = advanced.buildPipelineGraph([{ name: 'a', dependencies: ['b'] }, { name: 'b', dependencies: [] }]);
  assert(bg instanceof Map, 'build pipeline graph returns Map');
}

console.log('\n=== Statistical Methods ===');
{
  const values = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
  const p = advanced.percentile(values, 50);
  assert(p === 55, 'median percentile = 55');
  const all = advanced.allPercentiles(values);
  assert(all.p50 === 55, 'p50 = 55');
  assert(all.p90 > 0, 'p90 > 0');
  assert(all.p99 > 0, 'p99 > 0');
  assert(all.min === 10, 'min = 10');
  assert(all.max === 100, 'max = 100');

  const zsa = advanced.zScoreAnomaly(values, 3);
  assert(zsa.length === values.length, 'z-score anomaly returns correct length');
  const iqr = advanced.iqrOutliers(values);
  assert(iqr.length === values.length, 'iqr outliers returns correct length');
  const fit = advanced.distributionFit(values);
  assert(['normal', 'exponential', 'heavy-tailed'].includes(fit.bestFit), 'valid best fit');
  const corr = advanced.correlation([1, 2, 3, 4, 5], [2, 4, 6, 8, 10]);
  assert(corr === 1, 'perfect correlation = 1');
  const corrected = advanced.coordinatedOmissionCorrection([100, 200], 50);
  assert(corrected.length > 2, 'coordinated omission adds entries');
  const knee = advanced.kneeDetection([1, 2, 3, 10, 11, 12]);
  assert(knee.knee >= 0, 'knee detected');
}

console.log('\n=== Formal Methods ===');
{
  const latencies = [10, 20, 30, 40, 50];
  const sla = advanced.slaCompliance(latencies, 100, 99);
  assert(sla.compliant === true, 'SLA compliant');
  assert(sla.status === 'COMPLIANT', 'SLA status COMPLIANT');
  assert(sla.violations === 0, 'no SLA violations');

  const inv = advanced.checkInvariants({ p99: 50, mean: 30 }, { p99: { max: 100 }, mean: { max: 50 } });
  assert(inv.verified === true, 'invariants verified');

  const contract = advanced.validateDataContract({ name: 'test', age: 25 }, { required: ['name'], types: { name: 'string', age: 'number' }, ranges: { age: { min: 0, max: 150 } } });
  assert(contract.valid === true, 'data contract valid');
}

console.log('\n=== Predictive Analytics ===');
{
  const latencies = [10, 12, 15, 18, 22, 28, 35, 45, 58, 75];
  const pred = advanced.performancePrediction(latencies);
  assert(['degrading', 'improving', 'stable', 'insufficient_data'].includes(pred.prediction), 'valid prediction');
  const tf = advanced.throughputForecast([10, 12, 15], [20, 20, 20]);
  assert(tf.forecast !== undefined, 'throughput forecast valid');
  const cp = advanced.capacityPlanning(100, 10, 1000);
  assert(cp.recommendation !== undefined, 'capacity planning valid');
}

console.log('\n=== Data Profiling ===');
{
  const data = [{ name: 'a', value: 1 }, { name: 'b', value: 2 }, { name: 'a', value: 3 }];
  const profile = advanced.profileData(data);
  assert(profile.count === 3, 'profile count = 3');
  assert(profile.fieldCount === 2, 'profile field count = 2');
  const drift = advanced.detectSchemaDrift({ name: 'string', value: 'number' }, { name: 'string', value: 'number', extra: 'string' });
  assert(drift.added.includes('extra'), 'schema drift detects added field');
  assert(drift.breaking === false, 'no breaking change for added field');
  const quality = advanced.dataQualityScore(data);
  assert(quality.score > 0, 'data quality score > 0');
}

console.log('\n=== Bottleneck Detection ===');
{
  const stages = [
    { name: 'ingest', arrivalRate: 10, serviceRate: 20, servers: 1 },
    { name: 'process', arrivalRate: 10, serviceRate: 5, servers: 1 },
    { name: 'output', arrivalRate: 10, serviceRate: 30, servers: 1 }
  ];
  const bn = advanced.bottleneckDetection(stages);
  assert(bn.bottleneckStage === 'process', 'bottleneck is process stage');
  assert(bn.bottlenecks.length > 0, 'bottlenecks detected');
}

console.log('\n=== Comprehensive Report ===');
{
  const stages = [
    { name: 'ingest', arrivalRate: 10, serviceRate: 20, servers: 1, dependencies: ['process'], processingTime: 2 },
    { name: 'process', arrivalRate: 10, serviceRate: 5, servers: 1, dependencies: ['output'], processingTime: 5 },
    { name: 'output', arrivalRate: 10, serviceRate: 30, servers: 1, dependencies: [], processingTime: 1 }
  ];
  const data = [{ latency: 10 }, { latency: 20 }, { latency: 30 }];
  const report = advanced.generateFlowReport({ stages, data, arrivalRate: 10, serviceRate: 20, slaThreshold: 100 });
  assert(typeof report === 'object', 'report is object');
  assert(report.pipeline.stageCount === 3, 'stage count = 3');
  assert(report.queueing.mm1.stable === true, 'mm1 stable');
}

console.log(`\n=== Results: ${passed} passed, ${failed} failed ===`);
process.exit(failed > 0 ? 1 : 0);
