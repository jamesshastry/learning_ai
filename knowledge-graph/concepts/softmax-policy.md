---
aliases: ["Gibbs policy"]
tags: [policy-class, differentiable-policy]
type: concept
first_seen: cs234/05
sources:
  - course: cs234
    lecture: "05"
    timestamps: ["48:53", "51:28", "51:46"]
---
# Softmax Policy

A discrete-action policy with probability proportional to exp(phi(s,a)^T theta), normalized over actions, with optional temperature. Its score function is phi(s,a) minus the expectation of phi(s, .) under the policy. The features phi may be hand-designed or the last layer of a neural network.

## Key Points from Sources

- **cs234 Lecture 05**

## Related Concepts

- [[Score Function]] (uses) — Closed-form score function
- [[Softmax Exploration]] (related to) — Same exponentiated-weight form of action selection
