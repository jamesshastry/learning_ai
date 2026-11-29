---
aliases: ["three validators", "grader design"]
tags: [evaluation, validators, human-in-the-loop]
type: concept
first_seen: agentic-ai-summit-2026/155
sources:
  - course: agentic-ai-summit-2026
    lecture: "155"
    timestamps: ["05:02", "09:03"]
---
# Deterministic vs LLM Validator

The bench grades with two deterministic validators, one on the final environment state and one on the final answer, which together produce the leaderboard pass rate. A third LLM validator is excluded from the score and only flags doubtful passes for human review.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 155**

## Related Concepts

- [[API Flow Bench]] (component of) — the grading layer of the benchmark
