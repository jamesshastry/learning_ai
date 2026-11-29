---
aliases: ["deployment-model gap"]
tags: [benchmarking, deployment, distribution-shift]
type: concept
first_seen: agentic-ai-summit-2026/71
sources:
  - course: agentic-ai-summit-2026
    lecture: "71"
    timestamps: ["08:03", "10:30", "12:08"]
---
# Model Gap

The delta between the real deployment world and the abstracted model or benchmark used during development: predictable benchmark workloads vs. arbitrary real values, fail-stop vs. Byzantine failures, stable mocks vs. changing APIs, and adversarial drift after release.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 71**

## Related Concepts

- [[Reward Hacking]] (enables) — YCSB's predictable values let the agent recompute rather than store
- [[Requirement Gap]] (contrasts with) — intent-side vs. world-side abstraction failure; the talk's two gaps
