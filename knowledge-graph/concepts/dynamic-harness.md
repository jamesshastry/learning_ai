---
aliases: ["harness randomization", "harness data augmentation"]
tags: [agent-training, generalization, data-augmentation]
type: concept
first_seen: agentic-ai-summit-2026/62
sources:
  - course: agentic-ai-summit-2026
    lecture: "62"
    timestamps: ["32:00"]
---
# Dynamic Harness

Kimi K3's technique of driving agent training from a config that toggles harness features (system prompts, sub-agents, memories, skills) on and off, using the permutations as a data-augmentation axis so the model is robust to any harness it later runs inside.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 62**

## Related Concepts

- [[Agent Sandbox]] (enabled by) — Harness permutations are exercised across large numbers of sandboxed rollouts.
