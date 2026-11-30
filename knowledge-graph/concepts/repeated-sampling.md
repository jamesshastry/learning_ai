---
aliases: ["Large Language Monkeys", "parallel sampling"]
tags: [inference-scaling, sampling, inference]
type: concept
first_seen: cs329a/01
sources:
  - course: cs329a
    lecture: "01"
    timestamps: ["20:04", "22:27", "23:11"]
  - course: cs329a
    lecture: "02"
    timestamps: ["01:08", "03:10", "03:53"]
---
# Repeated Sampling

Sampling the same problem many times (10, 100, 1,000 or more) and using a verifier to choose the correct response. It lets weaker models such as Llama 70B or DeepSeek beat stronger single-attempt models, because the model often already contains the correct answer. It generalizes to coding, math, and agentic benchmarks such as SWE-bench.

## Key Points from Sources

- **cs329a Lecture 01**
- **cs329a Lecture 02**

## Related Concepts

- [[Test-Time Compute]] (example of) — The simplest way to scale inference
- [[Verifier]] (uses) — Selects a correct sample from many
- [[Pass@k]] (related to) — Coverage is the pass@k metric
- [[Coverage]] (uses) — Performance is measured as coverage versus number of samples
- [[Coverage Scaling Law]] (enables) — Gives a predictable power-law behavior
