---
aliases: ["held-out benchmarks", "in-house evals", "uncontaminated benchmark", "held-out benchmark", "your own eval", "domain benchmark", "Contamination-Free Benchmark"]
tags: [benchmarks, evaluation, evals, data-contamination, regression-testing]
type: concept
first_seen: cme295/07
sources:
  - course: cme295
    lecture: "07"
    timestamps: ["01:29:53", "01:30:30", "01:31:52"]
  - course: agentic-ai-summit-2026
    lecture: "35"
    timestamps: ["12:01", "14:43"]
  - course: own-your-intelligence-2026
    lecture: "02"
    timestamps: ["09:29", "10:11"]
---
# Private Benchmarks

Benchmarks whose tests are kept private and run on behalf of model providers rather than self-served, usually under zero data retention (ZDR) agreements so providers cannot log the tasks. Companies also keep internal task suites secret to avoid having them benchmaxxed. The reverse strategy also exists: publishing tasks in under-benchmarked fields (e.g., Harvey for legal work).

## Key Points from Sources

- **cme295 Lecture 07**
- **agentic-ai-summit-2026 Lecture 35**
- **own-your-intelligence-2026 Lecture 02**

## Related Concepts

- [[Benchmark Overfitting]] (contrasts with) — Mitigation for benchmaxxing
- [[K Prize]] (benchmark for) — the K Prize was the contamination-free SWE-bench competition
- [[Benchmark-Driven Behavior Transfer]] (enables) — a shared benchmark lets you see what other harnesses do better and copy it
- [[Multi-Dimensional Benchmarking]] (related to) — a useful benchmark scores more than accuracy
