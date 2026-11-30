---
aliases: ["contextual multi-armed bandit", "Contextual Multi-Armed Bandit"]
tags: [bandits, applications, generalization]
type: concept
first_seen: cs234/12
sources:
  - course: cs234
    lecture: "12"
    timestamps: ["19:02", "01:05:46", "01:06:27"]
  - course: cs234
    lecture: "13"
    timestamps: ["55:43", "56:10"]
---
# Contextual Bandit

A bandit where an i.i.d. context (features of a person and/or arms) affects each arm's reward, with no sequential dependence between steps. Examples are COVID border testing and news article recommendation with click as reward, often modeled with logistic regression. Thompson sampling is empirically effective here.

## Key Points from Sources

- **cs234 Lecture 12**
- **cs234 Lecture 13**

## Related Concepts

- [[Multi-Armed Bandit]] (related to) — Adds context
- [[Posterior Sampling]] (related to) — Used in Chapelle and Li
- [[Linear UCB]] (prerequisite for) — Linear model gives structured optimism
- [[Multi-Armed Bandit]] (contrasts with) — Adds context and generalization
