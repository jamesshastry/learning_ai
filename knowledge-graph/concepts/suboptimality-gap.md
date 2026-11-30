---
aliases: []
tags: [bandits, theory]
type: concept
first_seen: cs234/11
sources:
  - course: cs234
    lecture: "11"
    timestamps: ["22:01", "22:20", "22:35"]
---
# Suboptimality Gap

The difference $\Delta_a=V^*-Q(a)$ between the optimal arm's mean reward and arm a's mean, the bandit counterpart of the advantage function. Large gaps are learned quickly and small gaps need many samples. Instance-dependent regret bounds are expressed in terms of gaps.

## Key Points from Sources

- **cs234 Lecture 11**

## Related Concepts

- [[Advantage Function]] (related to) — Gap is the negative advantage
- [[Cumulative Regret]] (component of) — Regret is counts times gaps
