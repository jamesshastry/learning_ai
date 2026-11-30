---
aliases: ["LinUCB", "Disjoint Linear Contextual Bandit"]
tags: [bandits, optimism, generalization]
type: concept
first_seen: cs234/13
sources:
  - course: cs234
    lecture: "13"
    timestamps: ["56:50", "01:00:07"]
---
# Linear UCB

Optimism for a contextual bandit with reward theta transpose phi(s,a) plus Gaussian noise. Uncertainty is kept as a confidence set over theta, giving a tractable upper bound on reward. Regret scales with the feature dimension rather than the number of arms, and the disjoint variant uses one theta per arm.

## Key Points from Sources

- **cs234 Lecture 13**

## Related Concepts

- [[Upper Confidence Bound]] (example of) — UCB with a parametric reward model
- [[Contextual Bandit]] (uses) — Setting it is designed for
