---
aliases: ["Critic", "Value Network"]
tags: [actor-critic, neural-networks]
type: concept
first_seen: cs4756/09
sources:
  - course: cs4756
    lecture: "09"
    timestamps: []
---
# Critic Network

A neural network with parameters phi that approximates the value function V^pi_phi(s) (or Q^pi_phi(s, a) in off-policy settings). The critic provides the return estimates used to compute advantages for the actor's policy gradient update. It is trained via supervised regression on either MC or bootstrapped targets.

## Key Points from Sources

- **cs4756 Lecture 09**

## Related Concepts

- [[Value Function]] (related to) — The critic is a function approximator for V^pi or Q^pi
- [[Actor Network]] (related to) — The critic provides low-variance advantage estimates to train the actor
- [[Bootstrapped Estimation]] (related to) — Bootstrapped targets use the critic itself to form next-step estimates
