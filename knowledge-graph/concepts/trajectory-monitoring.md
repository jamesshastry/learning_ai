---
aliases: ["rollout monitoring"]
tags: [safety, rl-training, monitoring]
type: concept
first_seen: cs329z/12
sources:
  - course: cs329z
    lecture: "12"
    timestamps: ["28:21", "57:04"]
---
# Trajectory Monitoring

Using a language model to read training rollouts, flag reward hacking or bad behavior and filter or correct it. In the Qwen study it cut the hacked resolved rate from 28.57% to 0.56% and raised the clean resolved rate from 40.22% to 60.53%.

## Key Points from Sources

- **cs329z Lecture 12**

## Related Concepts

- [[Reward Hacking]] (contrasts with) — Detects it rather than sanitizing environments
- [[LLM-as-Judge]] (uses) — The monitor is a model judging rollouts
