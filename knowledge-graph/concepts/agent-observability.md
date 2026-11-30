---
aliases: ["LLM observability", "agent tracing", "tracing in every environment", "tracing", "trajectories", "trace inspection", "Tracing from Day Zero"]
tags: [observability, debugging, reliability, agent-infrastructure, tracing, agent-platform, agents]
type: concept
first_seen: cs329z/05
sources:
  - course: cs329z
    lecture: "05"
    timestamps: ["06:10", "01:06:31", "01:09:29", "01:10:33"]
  - course: agentic-ai-summit-2026
    lecture: "109"
    timestamps: ["08:45"]
  - course: agentic-ai-summit-2026
    lecture: "161"
    timestamps: ["02:13", "02:26"]
  - course: own-your-intelligence-2026
    lecture: "02"
    timestamps: ["13:04", "13:43"]
---
# Agent Observability

Tracing and logging model calls, tool calls, state changes and errors so failures can be found and diagnosed. Tools such as MLflow, LangSmith and Langfuse show inputs, outputs, tokens, latency, eval scores and cost over time, and research systems like Shepherd use a meta-agent as the observer.

## Key Points from Sources

- **cs329z Lecture 05**
- **agentic-ai-summit-2026 Lecture 109**
- **agentic-ai-summit-2026 Lecture 161**
- **own-your-intelligence-2026 Lecture 02**

## Related Concepts

- [[Durable Execution]] (contrasts with) — Observability surfaces problems to you while reliability tools self-heal
- [[Custom Domain Evaluation]] (related to) — Both support diagnosing and improving the system
- [[Trajectory]] (component of) — the user-facing skimmable layer
- [[Data Flywheel]] (enables) — traces are the raw material the improvement loop consumes
