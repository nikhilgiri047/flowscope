# Prior Art and Gap Analysis: flowscope

flowscope sits next to established tools in this space. This page describes what common
alternatives cover and where flowscope adds value.

## Capability comparison

| Capability | flowscope | Typical alternative |
| --- | :---: | :---: |
| Queueing and information-theory metrics | Yes | No |
| Runs fully offline with zero dependencies | Yes | Cloud pipeline service |
| Formal invariant and SLA checks | Yes | Rarely |

## The gap this project closes

Data pipelines are complex, and finding the bottleneck is hard. flowscope analyzes your pipeline offline — no cloud, no database, no external service. It profiles data, detects bottlenecks, computes information-theoretic measures, and validates invariants.

## What is intentionally out of scope

- No hosted service, user accounts, or cloud sync.
- No telemetry: all analysis runs locally on your machine.
- Input formats and languages are limited to those listed in the README.

## Status

This gap analysis is reviewed with each release. Comments and corrections are welcome in
[Discussions](https://github.com/nikhilgiri047/flowscope/discussions).
