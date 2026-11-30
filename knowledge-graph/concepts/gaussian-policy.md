---
aliases: ["Gaussian policy class", "Continuous Action Policy", "Diagonal Gaussian Policy"]
tags: [policy-class, continuous-actions, policy-gradient, continuous-control]
type: concept
first_seen: cs234/05
sources:
  - course: cs234
    lecture: "05"
    timestamps: ["30:46", "52:16"]
  - course: cs4756
    lecture: "09"
    timestamps: []
---
# Gaussian Policy

A policy for continuous action spaces parameterized as a Gaussian distribution: pi_theta(a|s) = N(a | mu_theta(s), sigma_theta(s)), where sigma is typically a diagonal covariance matrix. A neural network encodes s, then outputs mu_theta(s) and sigma_theta(s) via a fully connected head. Sampling uses the reparameterization trick: a = mu_theta(s) + sigma_theta(s) * epsilon, epsilon ~ N(0, I).

## Key Points from Sources

- **cs234 Lecture 05**
- **cs4756 Lecture 09**

## Related Concepts

- [[Score Function]] (uses) — Closed-form score function
- [[Stochastic Policy]] (example of) — A stochastic policy class for continuous actions
- [[Reparameterization Trick]] (related to) — The reparameterization trick enables differentiable sampling from the Gaussian policy
- [[REINFORCE]] (related to) — Gaussian policy is a common parameterization for continuous-action REINFORCE
