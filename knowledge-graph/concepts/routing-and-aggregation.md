---
aliases: ["router", "aggregator", "LLM ensemble"]
tags: [workflows, ensembling, large-language-models]
type: concept
first_seen: scientific-computing/117
sources:
  - course: scientific-computing
    lecture: "117"
    timestamps: ["07:00", "07:20", "07:39"]
---
# Routing and Aggregation

Ensemble workflows over multiple LLM calls. A router inspects the calls and selects the single best output; an aggregator instead weights and combines all of them. Both exploit the fact that LLM outputs are probabilistic and differ call to call.

## Key Points from Sources

- **scientific-computing Lecture 117**

## Related Concepts

- [[Workflow Orchestration]] (component of) — Routing and aggregation are workflow patterns, not agents.
