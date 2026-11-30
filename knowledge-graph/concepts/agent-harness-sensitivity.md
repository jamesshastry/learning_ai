---
aliases: ["Scaffold Sensitivity", "harness swap sensitivity"]
tags: [evaluation, harness, agent-harness, open-weight-models, robustness]
type: concept
first_seen: cs329z/13
sources:
  - course: cs329z
    lecture: "13"
    timestamps: ["45:38", "46:33", "47:33"]
  - course: agentic-ai-summit-2026
    lecture: "132"
    timestamps: ["11:52", "12:38"]
---
# Agent Harness Sensitivity

The same model can score differently under different harnesses (Claude Code, Codex, Open Code, mini-SWE-agent with a single bash tool). Whether a benchmark ties itself to one harness or lets the leaderboard report several is a designer decision, and reporting the harness used is essential.

## Key Points from Sources

- **cs329z Lecture 13**
- **agentic-ai-summit-2026 Lecture 132**

## Related Concepts

- [[Evaluation Protocol]] (component of) — Harness and tools are protocol parameters
- [[Agent Harness]] (related to) — The scaffold being varied
- [[Xagentic]] (enabled by) — measuring it requires running the same model across many harnesses
