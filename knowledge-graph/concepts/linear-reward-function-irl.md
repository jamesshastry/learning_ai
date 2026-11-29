---
aliases: ["linear IRL", "apprenticeship learning reward"]
tags: [irl, linear-model, feature-expectation]
type: concept
first_seen: cs4756/13
sources:
  - course: cs4756
    lecture: "13"
    timestamps: []
---
# Linear Reward Function IRL

Parameterizing the reward as R_w(s) = w^T phi(s), where phi: S -> R^d is a fixed feature extractor and w is learned. Expected cumulative reward becomes w^T mu(pi), where mu(pi) is the feature expectation under pi. IRL reduces to finding w such that w^T mu(pi*) >= w^T mu(pi) for all pi.

## Key Points from Sources

- **cs4756 Lecture 13**

## Related Concepts

- [[Inverse Reinforcement Learning]] (part of) — Linear parameterization is the standard starting point for IRL
- [[Feature Expectation Matching]] (enables) — Linear reward reduces IRL to matching feature expectations
- [[Max Margin IRL]] (prerequisite for) — Max margin IRL is formulated in terms of linear reward and feature expectations
