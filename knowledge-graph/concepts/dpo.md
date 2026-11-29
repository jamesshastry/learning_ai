---
aliases: ["Direct Preference Optimization"]
tags: [post-training, alignment, preference, training]
type: concept
first_seen: cme295/03
sources:
  - course: cme295
    lecture: "03"
    timestamps: ["01:06:14", "01:08:02", "01:10:49"]
  - course: cs336
    lecture: "15"
    timestamps: ["15:00"]
---
# DPO

A supervised reformulation of preference tuning obtained by substituting r = beta * log(pi_theta / pi_ref) into the Bradley-Terry loss. It increases the probability of winning answers and decreases that of losing answers relative to the reference (SFT) model, needing no reward model or RL, but is off-policy since it trains on fixed outputs.

## Key Points from Sources

- **cme295 Lecture 03**
- **cs336 Lecture 15**

## Related Concepts

- [[Reinforcement Learning from Human Feedback]] (contrasts with) — Simpler and supervised, but off-policy
- [[Bradley-Terry / Elo Rating]] (uses) — Same pairwise sigmoid loss structure
- [[Transformer]] (related to) — Foundational concept in modern LLM development
