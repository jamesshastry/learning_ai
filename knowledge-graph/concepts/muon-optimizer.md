---
aliases: ["Muon"]
tags: [optimization, spectral, optimizers]
type: concept
first_seen: cs312/06
sources:
  - course: cs312
    lecture: "06"
    timestamps: ["52:49", "54:31", "01:00:00"]
  - course: cs312
    lecture: "18"
    timestamps: []
---
# Muon Optimizer

An optimizer that orthogonalizes the momentum of each matrix parameter, dropping its singular values, and steps along the result. It replaces the SVD with Newton-Schulz iteration and uses AdamW for scalar parameters. It was shown fast on the nanoGPT speedrun and at scale in Kimi's work, and Kimi K2 uses it.

## Key Points from Sources

- **cs312 Lecture 06**
- **cs312 Lecture 18**

## Related Concepts

- [[Newton-Schulz Iteration]] (uses) — Approximates the polar factor with matmuls
- [[Momentum]] (uses) — Applied to the gradient before orthogonalization
- [[Weight Decay]] (uses) — Kimi adds it to control weight norms
- [[Adam Optimizer]] (uses) — AdamW handles scalar parameters
- [[Operator Norm Steepest Descent]] (example of) — Idealized version solves this exactly
- [[Data-Constrained Training]] (related to) — Compute-efficient gains transfer
