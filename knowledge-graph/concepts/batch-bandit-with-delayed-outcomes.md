---
aliases: ["delayed feedback bandit", "Batched Bandit"]
tags: [bandits, applications]
type: concept
first_seen: cs234/12
sources:
  - course: cs234
    lecture: "12"
    timestamps: ["20:05", "01:07:45", "01:12:02"]
  - course: cs234
    lecture: "16"
    timestamps: ["48:21", "48:56", "49:15"]
---
# Batch Bandit with Delayed Outcomes

Decisions for a whole batch must be made before any outcomes arrive, as when tests take 24-48 hours or users arrive before earlier clicks are observed. Deterministic UCB repeats the same action until feedback, while Thompson sampling keeps exploring. Standard bandit regret bounds assume per-step updating and do not cover this case.

## Key Points from Sources

- **cs234 Lecture 12**
- **cs234 Lecture 16**

## Related Concepts

- [[Posterior Sampling]] (related to) — Handles it naturally
- [[Upper Confidence Bound]] (contrasts with) — Degrades with delay
- [[Multi-Armed Bandit]] (example of) — Next state independent of past
- [[Posterior Sampling]] (uses) — Thompson sampling suits delayed feedback
