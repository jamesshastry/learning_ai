---
aliases: ["evaluation as engine", "evals as daily improvement loop", "eval engine", "improvement feedback loop"]
tags: [evaluation, continual-learning, methodology, evals, continuous-improvement, agent-platform]
type: concept
first_seen: agentic-ai-summit-2026/11
sources:
  - course: agentic-ai-summit-2026
    lecture: "11"
    timestamps: ["07:02"]
  - course: agentic-ai-summit-2026
    lecture: "161"
    timestamps: ["05:09", "05:20", "05:41"]
---
# Evals as an Engine

Uber's target state in which traces flow into failures, failures are automatically categorized, and categorizations are proposed as updates to the agent and its evaluators for teams to accept or reject. Contrasted with an eval metric that merely scores something you already know.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 11**
- **agentic-ai-summit-2026 Lecture 161**

## Related Concepts

- [[Fixed-Size Evaluation Sets]] (extends) — Keeps benchmarks but repositions them inside a continuous improvement loop.
- [[Evals as Default]] (extends) — the engine is the stage after evals became the default posture
- [[Tracing from Day Zero]] (enabled by) — traces are the raw input the engine consumes
