---
aliases: ["rho", "probability ratio", "IS ratio"]
tags: [reinforcement-learning, efficiency]
type: concept
first_seen: cme295/04
sources:
  - course: cme295
    lecture: "04"
    timestamps: ["25:53", "29:46", "52:06"]
---
# Importance Sampling Ratio

The ratio rho = pi_theta(tau) / pi_old(tau) used to rewrite an expectation under the current policy as an expectation under a fixed sampling policy. Because generation is sequential and expensive while scoring a known completion is a cheap parallel pass, completions can be generated once and reused across several updates. Papers often call it r; the course writes rho to avoid confusion with reward.

## Key Points from Sources

- **cme295 Lecture 04**

## Related Concepts

- [[PPO]] (component of) — PPO optimizes E[rho * A] over a batch from pi_old
- [[Clipped Surrogate Objective]] (related to) — Clipping bounds rho to [1-eps, 1+eps]
