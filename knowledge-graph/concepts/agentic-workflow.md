---
aliases: ["LLM workflow", "workflow", "Workflow AI"]
tags: [agents, workflows, agentic-ai, large-language-models, agentic-workflow, process]
type: concept
first_seen: cs329a/01
sources:
  - course: cs329a
    lecture: "01"
    timestamps: ["43:41", "44:49", "45:44"]
  - course: scientific-computing
    lecture: "117"
    timestamps: ["03:41", "04:29", "09:11"]
  - course: config-2026
    lecture: "13"
    timestamps: ["09:09", "13:41"]
---
# Agentic Workflow

A hand-designed orchestration of LLM calls, verifiers, judges, and tool calls (for example, one model proposes and another judges, or deep research fans out calls and aggregates). Patterns include prompt chaining, routing, parallelization, orchestrator and evaluator roles.

## Key Points from Sources

- **cs329a Lecture 01**
- **scientific-computing Lecture 117**
- **config-2026 Lecture 13**

## Related Concepts

- [[Prompt Chaining]] (composes) — Simplest workflow pattern
- [[Verifier]] (uses) — Gives feedback inside workflows
- [[Agent]] (contrasts with) — More static than open-ended agent loops
- [[Augmented LLM]] (composes) — The augmented LLM is the simplest workflow building block.
- [[Local Agent Orchestra]] (related to) — the team form these workflows take locally
