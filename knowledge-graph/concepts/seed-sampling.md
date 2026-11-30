---
aliases: ["Concurrent PSRL"]
tags: [exploration, concurrent-rl]
type: concept
first_seen: cs234/13
sources:
  - course: cs234
    lecture: "13"
    timestamps: ["45:45", "52:23", "54:42"]
---
# Seed Sampling

An approach for concurrent reinforcement learning with many agents in the same MDP (Dimakopoulou and Van Roy, 2018). Agents commit to different sampled MDPs so they explore different regions, and share data into a common posterior. The lecture contrasts it with single-agent PSRL.

## Key Points from Sources

- **cs234 Lecture 13**

## Related Concepts

- [[Posterior Sampling]] (related to) — Extends PSRL to many agents
