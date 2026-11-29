---
aliases: ["Continuous Action Policy", "Diagonal Gaussian Policy"]
tags: [policy-gradient, continuous-control]
type: concept
first_seen: cs4756/09
sources:
  - course: cs4756
    lecture: "09"
    timestamps: []
---
# Gaussian Policy

A policy for continuous action spaces parameterized as a Gaussian distribution: pi_theta(a|s) = N(a | mu_theta(s), sigma_theta(s)), where sigma is typically a diagonal covariance matrix. A neural network encodes s, then outputs mu_theta(s) and sigma_theta(s) via a fully connected head. Sampling uses the reparameterization trick: a = mu_theta(s) + sigma_theta(s) * epsilon, epsilon ~ N(0, I).

## Key Points from Sources

- **cs4756 Lecture 09**

## Related Concepts

- [[Reparameterization Trick]] (related to) — The reparameterization trick enables differentiable sampling from the Gaussian policy
- [[REINFORCE]] (related to) — Gaussian policy is a common parameterization for continuous-action REINFORCE
