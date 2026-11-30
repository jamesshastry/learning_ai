---
aliases: ["Boltzmann Optimal Policy"]
tags: [derivation, rlhf]
type: concept
first_seen: cs234/09
sources:
  - course: cs234
    lecture: "09"
    timestamps: ["28:01", "29:49", "30:00"]
---
# Closed-Form KL-Regularized Optimal Policy

For $\max_\pi \mathbb{E}[r]-\beta\,\mathrm{KL}(\pi\|\pi_{ref})$ the optimum is $\pi^*(y|x)=\pi_{ref}(y|x)\exp(r(x,y)/\beta)/Z(x)$, the reference reweighted by exponentiated reward. Inverting it writes the reward as $\beta\log(\pi^*/\pi_{ref})+\beta\log Z(x)$. This is a known result and the bridge between reward functions and policies.

## Key Points from Sources

- **cs234 Lecture 09**

## Related Concepts

- [[DPO]] (enables) — Gives the reward-policy transformation
- [[Partition Function]] (uses) — Contains the normalizer Z(x)
