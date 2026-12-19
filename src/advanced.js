'use strict';

// ============================================================================
// FLOWSCOPE - Advanced Theoretical Features
// Offline Data Flow & Pipeline Analyzer
// ============================================================================

// ============================================================================
// INFORMATION THEORY
// ============================================================================

function shannonEntropy(values) {
  if (!values || values.length === 0) return 0;
  const counts = {};
  values.forEach(v => { counts[v] = (counts[v] || 0) + 1; });
  const total = values.length;
  let entropy = 0;
  Object.values(counts).forEach(c => {
    const p = c / total;
    if (p > 0) entropy -= p * Math.log2(p);
  });
  return Math.round(entropy * 10000) / 10000;
}

function renyiEntropy(values, alpha = 2) {
  if (!values || values.length === 0) return 0;
  const counts = {};
  values.forEach(v => { counts[v] = (counts[v] || 0) + 1; });
  const total = values.length;
  if (alpha === 1) return shannonEntropy(values);
  let sum = 0;
  Object.values(counts).forEach(c => {
    const p = c / total;
    sum += Math.pow(p, alpha);
  });
  const entropy = Math.log2(sum) / (1 - alpha);
  return Math.round(entropy * 10000) / 10000;
}

function tsallisEntropy(values, q = 2) {
  if (!values || values.length === 0) return 0;
  const counts = {};
  values.forEach(v => { counts[v] = (counts[v] || 0) + 1; });
  const total = values.length;
  if (q === 1) return shannonEntropy(values);
  let sum = 0;
  Object.values(counts).forEach(c => {
    const p = c / total;
    sum += Math.pow(p, q);
  });
  const entropy = (1 - sum) / (q - 1);
  return Math.round(entropy * 10000) / 10000;
}

function klDivergence(pValues, qValues) {
  if (!pValues || !qValues || pValues.length === 0 || qValues.length === 0) return 0;
  const pCounts = {};
  const qCounts = {};
  pValues.forEach(v => { pCounts[v] = (pCounts[v] || 0) + 1; });
  qValues.forEach(v => { qCounts[v] = (qCounts[v] || 0) + 1; });
  const pTotal = pValues.length;
  const qTotal = qValues.length;
  let kl = 0;
  Object.keys(pCounts).forEach(k => {
    const p = pCounts[k] / pTotal;
    const q = (qCounts[k] || 0.5) / qTotal;
    if (p > 0 && q > 0) kl += p * Math.log2(p / q);
  });
  return Math.round(kl * 10000) / 10000;
}

function jsDivergence(pValues, qValues) {
  if (!pValues || !qValues || pValues.length === 0 || qValues.length === 0) return 0;
  const pCounts = {};
  const qCounts = {};
  pValues.forEach(v => { pCounts[v] = (pCounts[v] || 0) + 1; });
  qValues.forEach(v => { qCounts[v] = (qCounts[v] || 0) + 1; });
  const pTotal = pValues.length;
  const qTotal = qValues.length;
  const allKeys = new Set([...Object.keys(pCounts), ...Object.keys(qCounts)]);
  let js = 0;
  allKeys.forEach(k => {
    const p = (pCounts[k] || 0) / pTotal;
    const q = (qCounts[k] || 0) / qTotal;
    const m = (p + q) / 2;
    if (p > 0 && m > 0) js += p * Math.log2(p / m);
    if (q > 0 && m > 0) js += q * Math.log2(q / m);
  });
  return Math.round(js * 10000) / 10000;
}

function mutualInformation(xValues, yValues) {
  if (!xValues || !yValues || xValues.length !== yValues.length || xValues.length === 0) return 0;
  const n = xValues.length;
  const xCounts = {};
  const yCounts = {};
  const xyCounts = {};
  for (let i = 0; i < n; i++) {
    xCounts[xValues[i]] = (xCounts[xValues[i]] || 0) + 1;
    yCounts[yValues[i]] = (yCounts[yValues[i]] || 0) + 1;
    const key = `${xValues[i]}|${yValues[i]}`;
    xyCounts[key] = (xyCounts[key] || 0) + 1;
  }
  let mi = 0;
  Object.keys(xyCounts).forEach(key => {
    const [x, y] = key.split('|');
    const pxy = xyCounts[key] / n;
    const px = xCounts[x] / n;
    const py = yCounts[y] / n;
    if (pxy > 0 && px > 0 && py > 0) {
      mi += pxy * Math.log2(pxy / (px * py));
    }
  });
  return Math.round(mi * 10000) / 10000;
}

function transferEntropy(source, target, lag = 1) {
  if (!source || !target || source.length !== target.length) return 0;
  const n = source.length;
  if (n < lag + 2) return 0;
  let te = 0;
  const counts = {};
  for (let i = lag; i < n; i++) {
    const key = `${source[i - lag]}|${target[i - lag]}|${target[i]}`;
    counts[key] = (counts[key] || 0) + 1;
  }
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  if (total === 0) return 0;
  const sourceCounts = {};
  const targetPrevCounts = {};
  const targetPrevTargetCounts = {};
  Object.keys(counts).forEach(key => {
    const [s, tp, t] = key.split('|');
    sourceCounts[s] = (sourceCounts[s] || 0) + counts[key];
    targetPrevCounts[tp] = (targetPrevCounts[tp] || 0) + counts[key];
    const tpKey = `${tp}|${t}`;
    targetPrevTargetCounts[tpKey] = (targetPrevTargetCounts[tpKey] || 0) + counts[key];
  });
  Object.keys(counts).forEach(key => {
    const [s, tp, t] = key.split('|');
    const p = counts[key] / total;
    const pS = sourceCounts[s] / total;
    const pTP = targetPrevCounts[tp] / total;
    const pTPT = (targetPrevTargetCounts[`${tp}|${t}`] || 0) / total;
    if (p > 0 && pS > 0 && pTP > 0 && pTPT > 0) {
      te += p * Math.log2((p * pTP) / (pS * pTPT));
    }
  });
  return Math.round(te * 10000) / 10000;
}

function normalizedEntropy(values) {
  const h = shannonEntropy(values);
  if (values.length === 0) return 0;
  const unique = new Set(values).size;
  const maxEntropy = Math.log2(unique);
  if (maxEntropy === 0) return 0;
  return Math.round((h / maxEntropy) * 10000) / 10000;
}

// ============================================================================
// QUEUEING THEORY
// ============================================================================

function mm1Queue(arrivalRate, serviceRate) {
  const rho = arrivalRate / serviceRate;
  const stable = rho < 1;
  if (!stable) return { stable: false, utilization: rho * 100, avgInSystem: Infinity, avgInQueue: Infinity, avgWaitTime: Infinity, avgResponseTime: Infinity };
  return {
    stable: true,
    utilization: Math.round(rho * 10000) / 100,
    avgInSystem: Math.round((rho / (1 - rho)) * 10000) / 10000,
    avgInQueue: Math.round((rho * rho / (1 - rho)) * 10000) / 10000,
    avgWaitTime: Math.round((rho / (serviceRate * (1 - rho))) * 10000) / 10000,
    avgResponseTime: Math.round((1 / (serviceRate * (1 - rho))) * 10000) / 10000
  };
}

function mmcQueue(arrivalRate, serviceRate, servers) {
  const rho = arrivalRate / (servers * serviceRate);
  const stable = rho < 1;
  if (!stable) return { stable: false, utilization: rho * 100, avgInQueue: Infinity, avgInSystem: Infinity };
  const a = arrivalRate / serviceRate;
  let p0sum = 0;
  for (let k = 0; k < servers; k++) {
    p0sum += Math.pow(a, k) / factorial(k);
  }
  p0sum += Math.pow(a, servers) / (factorial(servers) * (1 - rho));
  const p0 = 1 / p0sum;
  const pq = (Math.pow(a, servers) * p0) / (factorial(servers) * Math.pow(1 - rho, 2));
  const lq = pq;
  const ls = lq + a;
  return {
    stable: true,
    servers,
    utilization: Math.round(rho * 10000) / 100,
    avgInQueue: Math.round(lq * 10000) / 10000,
    avgInSystem: Math.round(ls * 10000) / 10000,
    avgWaitTime: Math.round((lq / arrivalRate) * 10000) / 10000,
    avgResponseTime: Math.round((ls / arrivalRate) * 10000) / 10000
  };
}

function mg1Queue(arrivalRate, serviceRate, variance) {
  const rho = arrivalRate / serviceRate;
  const stable = rho < 1;
  if (!stable) return { stable: false, utilization: rho * 100, avgInQueue: Infinity };
  const ca = 1;
  const cs = variance / Math.pow(1 / serviceRate, 2);
  const lq = (rho * rho * (1 + cs)) / (2 * (1 - rho));
  const ls = lq + rho;
  return {
    stable: true,
    model: 'M/G/1',
    utilization: Math.round(rho * 10000) / 100,
    avgInQueue: Math.round(lq * 10000) / 10000,
    avgInSystem: Math.round(ls * 10000) / 10000,
    avgWaitTime: Math.round((lq / arrivalRate) * 10000) / 10000,
    avgResponseTime: Math.round((ls / arrivalRate) * 10000) / 10000
  };
}

function factorial(n) {
  if (n <= 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

function bottleneckDetection(stages) {
  const bottlenecks = [];
  let maxUtil = 0;
  let bottleneckStage = null;
  stages.forEach((stage, i) => {
    const util = stage.arrivalRate / (stage.servers * stage.serviceRate);
    if (util > maxUtil) {
      maxUtil = util;
      bottleneckStage = stage.name || `stage-${i}`;
    }
    if (util > 0.8) {
      bottlenecks.push({ stage: stage.name || `stage-${i}`, utilization: Math.round(util * 10000) / 100, severity: util > 0.95 ? 'critical' : 'high' });
    }
  });
  return { bottlenecks, bottleneckStage, maxUtilization: Math.round(maxUtil * 10000) / 100, total: stages.length };
}

function backpressureModel(arrivalRate, serviceRate, bufferSize) {
  const rho = arrivalRate / serviceRate;
  const dropProb = Math.pow(rho, bufferSize + 1) * (1 - rho) / (1 - Math.pow(rho, bufferSize + 2));
  const effectiveThroughput = arrivalRate * (1 - dropProb);
  return {
    dropProbability: Math.round(dropProb * 10000) / 10000,
    effectiveThroughput: Math.round(effectiveThroughput * 10000) / 10000,
    utilization: Math.round(rho * 10000) / 100,
    stable: rho < 1
  };
}

// ============================================================================
// GRAPH THEORY
// ============================================================================

function buildPipelineGraph(stages) {
  const graph = new Map();
  stages.forEach(stage => {
    graph.set(stage.name, stage.dependencies || []);
  });
  return graph;
}

function topologicalSort(graph) {
  const visited = new Set();
  const result = [];
  const temp = new Set();
  function visit(node) {
    if (temp.has(node)) return false;
    if (visited.has(node)) return true;
    temp.add(node);
    const deps = graph.get(node) || [];
    for (const dep of deps) {
      if (!visit(dep)) return false;
    }
    temp.delete(node);
    visited.add(node);
    result.push(node);
    return true;
  }
  for (const node of graph.keys()) {
    if (!visited.has(node)) {
      if (!visit(node)) return { sorted: [], hasCycle: true };
    }
  }
  return { sorted: result.reverse(), hasCycle: false };
}

function detectCycles(graph) {
  const visited = new Set();
  const recStack = new Set();
  const cycles = [];
  function dfs(node, path) {
    if (recStack.has(node)) {
      const cycleStart = path.indexOf(node);
      cycles.push(path.slice(cycleStart));
      return;
    }
    if (visited.has(node)) return;
    visited.add(node);
    recStack.add(node);
    const deps = graph.get(node) || [];
    for (const dep of deps) {
      dfs(dep, [...path, node]);
    }
    recStack.delete(node);
  }
  for (const node of graph.keys()) {
    if (!visited.has(node)) dfs(node, []);
  }
  return cycles;
}

function criticalPath(graph, weights) {
  const { sorted } = topologicalSort(graph);
  if (sorted.length === 0) return { path: [], length: 0 };
  const dist = new Map();
  const prev = new Map();
  sorted.forEach(node => {
    dist.set(node, weights[node] || 1);
    prev.set(node, null);
  });
  sorted.forEach(node => {
    const deps = graph.get(node) || [];
    for (const dep of deps) {
      if (dist.get(dep) + (weights[node] || 1) > dist.get(node)) {
        dist.set(node, dist.get(dep) + (weights[node] || 1));
        prev.set(node, dep);
      }
    }
  });
  let maxNode = sorted[0];
  sorted.forEach(node => {
    if (dist.get(node) > dist.get(maxNode)) maxNode = node;
  });
  const path = [];
  let current = maxNode;
  while (current !== null) {
    path.unshift(current);
    current = prev.get(current);
  }
  return { path, length: dist.get(maxNode) };
}

function betweennessCentrality(graph) {
  const nodes = [...graph.keys()];
  const centrality = new Map();
  nodes.forEach(n => centrality.set(n, 0));
  nodes.forEach(s => {
    const stack = [];
    const pred = new Map(nodes.map(n => [n, []]));
    const sigma = new Map(nodes.map(n => [n, 0]));
    const dist = new Map(nodes.map(n => [n, -1]));
    sigma.set(s, 1);
    dist.set(s, 0);
    const queue = [s];
    while (queue.length > 0) {
      const v = queue.shift();
      stack.push(v);
      const neighbors = graph.get(v) || [];
      for (const w of neighbors) {
        if (dist.get(w) < 0) {
          queue.push(w);
          dist.set(w, dist.get(v) + 1);
        }
        if (dist.get(w) === dist.get(v) + 1) {
          sigma.set(w, sigma.get(w) + sigma.get(v));
          pred.get(w).push(v);
        }
      }
    }
    const delta = new Map(nodes.map(n => [n, 0]));
    while (stack.length > 0) {
      const w = stack.pop();
      pred.get(w).forEach(v => {
        delta.set(v, delta.get(v) + (sigma.get(v) / sigma.get(w)) * (1 + delta.get(w)));
      });
      if (w !== s) {
        centrality.set(w, centrality.get(w) + delta.get(w));
      }
    }
  });
  const result = {};
  centrality.forEach((v, k) => { result[k] = Math.round(v * 10000) / 10000; });
  return result;
}

function dependencyImpact(graph, baseImpact = 10) {
  const impact = new Map();
  const nodes = [...graph.keys()];
  nodes.forEach(node => {
    const visited = new Set();
    const stack = [node];
    let count = 0;
    while (stack.length > 0) {
      const current = stack.pop();
      if (visited.has(current)) continue;
      visited.add(current);
      count++;
      const deps = graph.get(current) || [];
      for (const dep of deps) {
        if (!visited.has(dep)) stack.push(dep);
      }
    }
    impact.set(node, { impact: count * baseImpact, reachableNodes: count });
  });
  return impact;
}

// ============================================================================
// STATISTICAL METHODS
// ============================================================================

function percentile(values, p) {
  if (!values || values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const idx = (p / 100) * (sorted.length - 1);
  const lower = Math.floor(idx);
  const upper = Math.ceil(idx);
  const weight = idx - lower;
  return sorted[lower] * (1 - weight) + sorted[upper] * weight;
}

function allPercentiles(values) {
  return {
    p50: Math.round(percentile(values, 50) * 100) / 100,
    p90: Math.round(percentile(values, 90) * 100) / 100,
    p95: Math.round(percentile(values, 95) * 100) / 100,
    p99: Math.round(percentile(values, 99) * 100) / 100,
    p999: Math.round(percentile(values, 99.9) * 100) / 100,
    min: Math.min(...values),
    max: Math.max(...values),
    mean: Math.round(values.reduce((a, b) => a + b, 0) / values.length * 100) / 100
  };
}

function zScoreAnomaly(values, threshold = 3) {
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const std = Math.sqrt(values.reduce((s, v) => s + Math.pow(v - mean, 2), 0) / values.length);
  return values.map((v, i) => ({
    index: i,
    value: v,
    zScore: std === 0 ? 0 : Math.round(((v - mean) / std) * 10000) / 10000,
    isAnomaly: std === 0 ? false : Math.abs((v - mean) / std) > threshold
  }));
}

function iqrOutliers(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const q1 = percentile(sorted, 25);
  const q3 = percentile(sorted, 75);
  const iqr = q3 - q1;
  const lower = q1 - 1.5 * iqr;
  const upper = q3 + 1.5 * iqr;
  return values.map((v, i) => ({
    index: i,
    value: v,
    isOutlier: v < lower || v > upper,
    bounds: { lower: Math.round(lower * 100) / 100, upper: Math.round(upper * 100) / 100 }
  }));
}

function distributionFit(values) {
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const variance = values.reduce((s, v) => s + Math.pow(v - mean, 2), 0) / values.length;
  const std = Math.sqrt(variance);
  const skewness = values.reduce((s, v) => s + Math.pow((v - mean) / std, 3), 0) / values.length;
  const kurtosis = values.reduce((s, v) => s + Math.pow((v - mean) / std, 4), 0) / values.length - 3;
  let bestFit = 'normal';
  if (Math.abs(skewness) > 1) bestFit = 'exponential';
  if (Math.abs(kurtosis) > 2) bestFit = 'heavy-tailed';
  return { mean: Math.round(mean * 100) / 100, variance: Math.round(variance * 100) / 100, std: Math.round(std * 100) / 100, skewness: Math.round(skewness * 10000) / 10000, kurtosis: Math.round(kurtosis * 10000) / 10000, bestFit };
}

function correlation(x, y) {
  if (!x || !y || x.length !== y.length || x.length === 0) return 0;
  const n = x.length;
  const meanX = x.reduce((a, b) => a + b, 0) / n;
  const meanY = y.reduce((a, b) => a + b, 0) / n;
  let num = 0, denX = 0, denY = 0;
  for (let i = 0; i < n; i++) {
    const dx = x[i] - meanX;
    const dy = y[i] - meanY;
    num += dx * dy;
    denX += dx * dx;
    denY += dy * dy;
  }
  const denom = Math.sqrt(denX * denY);
  if (denom === 0) return 0;
  return Math.round((num / denom) * 10000) / 10000;
}

function coordinatedOmissionCorrection(latencies, expectedInterval) {
  if (!latencies || latencies.length === 0) return [];
  const corrected = [];
  let expectedTime = 0;
  latencies.forEach(lat => {
    corrected.push(lat);
    expectedTime += expectedInterval;
    if (lat > expectedInterval) {
      const missed = Math.floor(lat / expectedInterval) - 1;
      for (let i = 0; i < missed; i++) {
        corrected.push(expectedInterval);
      }
    }
  });
  return corrected;
}

function kneeDetection(values) {
  if (!values || values.length < 3) return { knee: 0, index: 0 };
  const sorted = [...values].sort((a, b) => a - b);
  let maxDist = 0;
  let kneeIndex = 0;
  const first = { x: 0, y: sorted[0] };
  const last = { x: sorted.length - 1, y: sorted[sorted.length - 1] };
  const lineLen = Math.sqrt(Math.pow(last.x - first.x, 2) + Math.pow(last.y - first.y, 2));
  for (let i = 1; i < sorted.length - 1; i++) {
    const point = { x: i, y: sorted[i] };
    const dist = Math.abs((last.y - first.y) * point.x - (last.x - first.x) * point.y + last.x * first.y - last.y * first.x) / lineLen;
    if (dist > maxDist) {
      maxDist = dist;
      kneeIndex = i;
    }
  }
  return { knee: sorted[kneeIndex], index: kneeIndex, distance: Math.round(maxDist * 10000) / 10000 };
}

// ============================================================================
// FORMAL METHODS
// ============================================================================

function checkInvariants(state, invariants) {
  const violations = [];
  Object.keys(invariants).forEach(key => {
    const rule = invariants[key];
    const value = state[key];
    if (rule.min !== undefined && value < rule.min) violations.push({ key, rule: 'min', value, threshold: rule.min });
    if (rule.max !== undefined && value > rule.max) violations.push({ key, rule: 'max', value, threshold: rule.max });
    if (rule.equals !== undefined && value !== rule.equals) violations.push({ key, rule: 'equals', value, threshold: rule.equals });
    if (rule.type !== undefined && typeof value !== rule.type) violations.push({ key, rule: 'type', value, threshold: rule.type });
  });
  return { verified: violations.length === 0, violations, checkedCount: Object.keys(invariants).length };
}

function slaCompliance(latencies, slaThreshold, pct = 99) {
  const p = pct === 99 ? 99 : pct;
  const pValue = percentile(latencies, p);
  const violations = latencies.filter(l => l > slaThreshold).length;
  const compliant = violations === 0 && pValue <= slaThreshold;
  return {
    compliant,
    status: compliant ? 'COMPLIANT' : 'NON_COMPLIANT',
    percentile: p,
    percentileValue: Math.round(pValue * 100) / 100,
    slaThreshold,
    violations,
    violationRate: Math.round((violations / latencies.length) * 10000) / 100
  };
}

function validateDataContract(data, contract) {
  const errors = [];
  if (contract.required) {
    contract.required.forEach(field => {
      if (data[field] === undefined || data[field] === null) {
        errors.push({ field, error: 'required', message: `Field ${field} is required` });
      }
    });
  }
  if (contract.types) {
    Object.keys(contract.types).forEach(field => {
      if (data[field] !== undefined && typeof data[field] !== contract.types[field]) {
        errors.push({ field, error: 'type', message: `Expected ${contract.types[field]}, got ${typeof data[field]}` });
      }
    });
  }
  if (contract.ranges) {
    Object.keys(contract.ranges).forEach(field => {
      const range = contract.ranges[field];
      if (data[field] !== undefined) {
        if (range.min !== undefined && data[field] < range.min) errors.push({ field, error: 'min', message: `Value ${data[field]} < ${range.min}` });
        if (range.max !== undefined && data[field] > range.max) errors.push({ field, error: 'max', message: `Value ${data[field]} > ${range.max}` });
      }
    });
  }
  return { valid: errors.length === 0, errors, checkedFields: Object.keys(data).length };
}

// ============================================================================
// PREDICTIVE ANALYTICS
// ============================================================================

function performancePrediction(latencies) {
  if (!latencies || latencies.length < 3) return { prediction: 'insufficient_data', trend: 0, confidence: 0 };
  const n = latencies.length;
  const x = latencies.map((_, i) => i);
  const meanX = x.reduce((a, b) => a + b, 0) / n;
  const meanY = latencies.reduce((a, b) => a + b, 0) / n;
  let num = 0, den = 0;
  for (let i = 0; i < n; i++) {
    num += (x[i] - meanX) * (latencies[i] - meanY);
    den += (x[i] - meanX) * (x[i] - meanX);
  }
  const slope = den === 0 ? 0 : num / den;
  const intercept = meanY - slope * meanX;
  const predicted = slope * n + intercept;
  let prediction = 'stable';
  if (slope > 0.5) prediction = 'degrading';
  else if (slope < -0.5) prediction = 'improving';
  const r2 = 1 - latencies.reduce((s, v, i) => s + Math.pow(v - (slope * i + intercept), 2), 0) / latencies.reduce((s, v) => s + Math.pow(v - meanY, 2), 0);
  return { prediction, trend: Math.round(slope * 10000) / 10000, intercept: Math.round(intercept * 100) / 100, predictedNext: Math.round(predicted * 100) / 100, confidence: Math.round(Math.max(0, r2) * 10000) / 10000 };
}

function throughputForecast(arrivalRates, serviceRates) {
  if (!arrivalRates || !serviceRates || arrivalRates.length !== serviceRates.length) return { forecast: 'insufficient_data' };
  const throughputs = arrivalRates.map((a, i) => {
    const rho = a / serviceRates[i];
    return rho < 1 ? a : serviceRates[i] * 0.95;
  });
  const avgThroughput = throughputs.reduce((a, b) => a + b, 0) / throughputs.length;
  const trend = throughputs.length > 1 ? (throughputs[throughputs.length - 1] - throughputs[0]) / throughputs.length : 0;
  return {
    avgThroughput: Math.round(avgThroughput * 100) / 100,
    trend: Math.round(trend * 100) / 100,
    forecast: trend > 0 ? 'increasing' : trend < 0 ? 'decreasing' : 'stable',
    minThroughput: Math.round(Math.min(...throughputs) * 100) / 100,
    maxThroughput: Math.round(Math.max(...throughputs) * 100) / 100
  };
}

function capacityPlanning(currentLoad, growthRate, maxCapacity) {
  const months = [];
  let load = currentLoad;
  let month = 0;
  while (load < maxCapacity && month < 120) {
    month++;
    load *= (1 + growthRate / 100);
    if (load >= maxCapacity * 0.8) {
      months.push({ month, load: Math.round(load * 100) / 100, utilization: Math.round((load / maxCapacity) * 10000) / 100, status: load >= maxCapacity ? 'exceeded' : 'warning' });
    }
  }
  return {
    monthsToWarning: months.length > 0 ? months[0].month : null,
    monthsToCapacity: load >= maxCapacity ? month : null,
    projectedLoad: Math.round(load * 100) / 100,
    recommendation: months.length > 0 && months[0].month < 6 ? 'scale_now' : months.length > 0 ? 'plan_scaling' : 'adequate'
  };
}

// ============================================================================
// DATA PROFILING
// ============================================================================

function profileData(data) {
  if (!data || data.length === 0) return { count: 0, fields: {} };
  const fields = {};
  const keys = Object.keys(data[0]);
  keys.forEach(key => {
    const values = data.map(row => row[key]);
    const nonNull = values.filter(v => v !== null && v !== undefined);
    const unique = new Set(values).size;
    fields[key] = {
      type: typeof values[0],
      nullCount: values.length - nonNull.length,
      nullRate: Math.round(((values.length - nonNull.length) / values.length) * 10000) / 100,
      uniqueCount: unique,
      cardinality: Math.round((unique / values.length) * 10000) / 100,
      entropy: shannonEntropy(values.map(v => String(v)))
    };
  });
  return { count: data.length, fieldCount: keys.length, fields };
}

function detectSchemaDrift(oldSchema, newSchema) {
  const added = [];
  const removed = [];
  const typeChanged = [];
  const oldKeys = Object.keys(oldSchema);
  const newKeys = Object.keys(newSchema);
  newKeys.forEach(k => { if (!oldKeys.includes(k)) added.push(k); });
  oldKeys.forEach(k => { if (!newKeys.includes(k)) removed.push(k); });
  oldKeys.forEach(k => {
    if (newKeys.includes(k) && oldSchema[k] !== newSchema[k]) {
      typeChanged.push({ field: k, from: oldSchema[k], to: newSchema[k] });
    }
  });
  const breaking = removed.length > 0 || typeChanged.length > 0;
  return { added, removed, typeChanged, breaking, driftScore: added.length + removed.length + typeChanged.length };
}

function dataQualityScore(data) {
  if (!data || data.length === 0) return { score: 0, issues: [] };
  const issues = [];
  let score = 100;
  const keys = Object.keys(data[0]);
  keys.forEach(key => {
    const values = data.map(row => row[key]);
    const nullRate = values.filter(v => v === null || v === undefined || v === '').length / values.length;
    if (nullRate > 0.1) {
      issues.push({ field: key, issue: 'high_null_rate', rate: Math.round(nullRate * 10000) / 100 });
      score -= nullRate * 20;
    }
    const unique = new Set(values).size;
    if (unique === 1 && values.length > 1) {
      issues.push({ field: key, issue: 'constant_value' });
      score -= 5;
    }
  });
  return { score: Math.max(0, Math.round(score)), issues, recordCount: data.length };
}

// ============================================================================
// COMPREHENSIVE REPORT
// ============================================================================

function generateFlowReport(config) {
  const { stages, data, arrivalRate, serviceRate, slaThreshold } = config;
  const report = { timestamp: new Date().toISOString() };
  if (stages) {
    const graph = buildPipelineGraph(stages);
    const topo = topologicalSort(graph);
    const cp = criticalPath(graph, Object.fromEntries(stages.map(s => [s.name, s.processingTime || 1])));
    const bn = bottleneckDetection(stages);
    report.pipeline = { stageCount: stages.length, topologicalOrder: topo.sorted, hasCycle: topo.hasCycle, criticalPath: cp, bottlenecks: bn };
  }
  if (data && data.length > 0) {
    report.data = { profile: profileData(data), quality: dataQualityScore(data) };
  }
  if (arrivalRate && serviceRate) {
    report.queueing = { mm1: mm1Queue(arrivalRate, serviceRate), backpressure: backpressureModel(arrivalRate, serviceRate, 100) };
  }
  if (slaThreshold) {
    const latencies = data ? data.map(d => d.latency || 0).filter(l => l > 0) : [];
    if (latencies.length > 0) {
      report.sla = slaCompliance(latencies, slaThreshold);
    }
  }
  return report;
}

// ============================================================================
// EXPORTS
// ============================================================================

module.exports = {
  // Information Theory
  shannonEntropy, renyiEntropy, tsallisEntropy, klDivergence, jsDivergence,
  mutualInformation, transferEntropy, normalizedEntropy,
  // Queueing Theory
  mm1Queue, mmcQueue, mg1Queue, bottleneckDetection, backpressureModel, factorial,
  // Graph Theory
  buildPipelineGraph, topologicalSort, detectCycles, criticalPath, betweennessCentrality, dependencyImpact,
  // Statistical Methods
  percentile, allPercentiles, zScoreAnomaly, iqrOutliers, distributionFit, correlation,
  coordinatedOmissionCorrection, kneeDetection,
  // Formal Methods
  checkInvariants, slaCompliance, validateDataContract,
  // Predictive Analytics
  performancePrediction, throughputForecast, capacityPlanning,
  // Data Profiling
  profileData, detectSchemaDrift, dataQualityScore,
  // Comprehensive Report
  generateFlowReport
};
