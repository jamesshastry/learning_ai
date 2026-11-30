---
aliases: ["pseudo-loss for policy gradient", "surrogate loss"]
tags: [implementation, reinforcement-learning]
type: concept
first_seen: cs224r/03
sources:
  - course: cs224r
    lecture: "03"
    timestamps: ["52:55", "53:23", "53:58"]
---
# Surrogate Objective for Policy Gradients

A scalar objective whose autodiff gradient equals the policy gradient estimate, built as the sum of log pi(a|s) times fixed reward-to-go (minus baseline) weights. It lets one forward and one backward pass replace N times T separate backward passes. In practice it looks like a weighted cross-entropy loss for discrete policies or weighted squared error for Gaussian policies.

## Key Points from Sources

- **cs224r Lecture 03**

## Related Concepts

- [[REINFORCE]] (component of) — How the algorithm is implemented efficiently
