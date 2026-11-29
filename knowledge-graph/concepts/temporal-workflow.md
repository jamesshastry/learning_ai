---
aliases: ["workflow", "LLM workflow"]
tags: [agentic-ai, workflows, large-language-models, orchestration, temporal, observability]
type: concept
first_seen: scientific-computing/117
sources:
  - course: scientific-computing
    lecture: "117"
    timestamps: ["03:41", "04:29", "09:11"]
  - course: agentic-ai-summit-2026
    lecture: "110"
    timestamps: ["05:04", "16:43"]
---
# Temporal Workflow

The deterministic container for an agent's business logic — the sequence of steps to execute. Its event history is persisted, giving both replayability and a UI timeline of every model invocation and tool call with exact inputs and outputs.

## Key Points from Sources

- **scientific-computing Lecture 117**
- **agentic-ai-summit-2026 Lecture 110**

## Related Concepts

- [[Augmented LLM]] (composes) — The augmented LLM is the simplest workflow building block.
- [[Prompt Chaining]] (composes) — Prompt chaining is one of the standard workflow patterns.
- [[Temporal Activity]] (contrasts with) — deterministic logic stays in the workflow, non-deterministic work moves to activities
