---
aliases: ["per-step DPO", "DPO with rollout preference pairs"]
tags: [offline-rl, preference-optimization, llm-reasoning]
type: concept
first_seen: cs224r/10
sources:
  - course: cs224r
    lecture: "10"
    timestamps: ["51:35", "52:18", "59:41"]
---
# Step-Level DPO

Offline RL variant where, from a shared prefix, a successful continuation is paired against a failing one to form preference data, then the standard DPO loss is minimized. It retains whole rollouts rather than only using them to score steps and gave about 8x data efficiency over SFT on human solutions.

## Key Points from Sources

- **cs224r Lecture 10**

## Related Concepts

- [[DPO]] (uses) — Same loss on step-level preference pairs
- [[Rollout-Based Q-Value Estimation]] (uses) — Rollouts from prefixes decide which continuation is preferred
