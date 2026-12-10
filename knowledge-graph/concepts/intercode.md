---
aliases: []
tags: [benchmarks, interactive-coding, environments]
type: concept
first_seen: cs329z/18
sources:
  - course: cs329z
    lecture: "18"
    timestamps: ["29:11", "30:01", "34:10", "36:32"]
---
# InterCode

A framework (Yang et al., 2023) that wraps static coding benchmarks (MBPP, HumanEval, NL2Bash, BIRD-SQL) in a Docker terminal with a ReAct loop, with code as actions and execution output as observations. Multi-turn interaction beat single-turn generation for every model (roughly 40% to 60% on InterCode-Bash), but gains were limited because models were still chat-tuned.

## Key Points from Sources

- **cs329z Lecture 18**

## Related Concepts

- [[SWE-agent]] (prerequisite for) — SWE-agent applied the InterCode loop to SWE-bench
- [[Terminal-Bench]] (prerequisite for) — Early version of the terminal task setting
- [[Inference-Time Compute Scaling]] (related to) — Its turns-vs-score curve is an early test-time compute chart
