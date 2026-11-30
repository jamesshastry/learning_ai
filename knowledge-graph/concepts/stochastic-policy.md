---
aliases: ["randomized policy", "generative policy", "distributional policy", "stochastic_policy"]
tags: [reinforcement-learning, policy, robot-learning, generative-models, multimodal]
type: concept
first_seen: cs234/05
sources:
  - course: cs234
    lecture: "05"
    timestamps: ["10:56", "12:39", "16:14"]
  - course: cs4756
    lecture: "24"
    timestamps: []
---
# Stochastic Policy

A policy that gives a probability distribution over actions in each state. The lecture argues it can be strictly better than any deterministic policy: in repeated rock-paper-scissors the uniform random policy is the Nash equilibrium, and in an aliased gridworld a 50/50 policy reaches the goal while deterministic ones get stuck. Stochastic policies also give information about many actions.

## Key Points from Sources

- **cs234 Lecture 05**
- **cs4756 Lecture 24**

## Related Concepts

- [[Policy]] (related to) — Generalizes the deterministic and epsilon-greedy policies used so far
- [[State Aliasing]] (related to) — Aliasing is a case where randomization is optimal
- [[Minimax Equilibrium]] (example of) — Uniform random play in rock-paper-scissors is the Nash equilibrium
- [[Diffusion Policy]] (instantiated by)
- [[VAE]] (instantiated by)
- [[Generative Adversarial Network]] (instantiated by)
- [[Multimodal Action Distribution]] (solves)
