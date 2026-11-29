---
aliases: ["trace distillation", "open traces dataset"]
tags: [distillation, open-source-models, agent-traces, small-models]
type: concept
first_seen: agentic-ai-summit-2026/81
sources:
  - course: agentic-ai-summit-2026
    lecture: "81"
    timestamps: ["32:30", "39:16", "40:30"]
---
# Agent Trace Distillation

Recording the reasoning, actions, and results of large frontier models running in a harness, then training small open models on those traces. Lambda ran ~7,000 Kimi-generated scenarios through Hermes Agent on Kimi and GLM across 184 H100s, releasing verified success and failure traces that seeded models like Qwopus and Harmonic Hermes.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 81**

## Related Concepts

- [[Agent Harness]] (enabled by) — Hermes Agent was the harness used to generate the entire corpus
