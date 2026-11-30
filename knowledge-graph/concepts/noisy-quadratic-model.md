---
aliases: ["NQM"]
tags: [optimization, theory, batch-size]
type: concept
first_seen: cs312/05
sources:
  - course: cs312
    lecture: "05"
    timestamps: ["10:43", "22:04", "25:20", "49:32"]
  - course: cs312
    lecture: "08"
    timestamps: []
---
# Noisy Quadratic Model

A toy model of training in which the loss is a diagonalized quadratic and gradients carry Gaussian noise that is simultaneously diagonalizable with the Hessian, so every coordinate evolves independently. Batching divides the noise covariance by the batch size. It gives closed-form predictions for how batch size, learning rate, momentum and preconditioning interact, and has matched real CIFAR and language-model results surprisingly well.

## Key Points from Sources

- **cs312 Lecture 05**
- **cs312 Lecture 08**

## Related Concepts

- [[Steady-State Risk]] (uses) — Predicts a noise-driven loss floor next to the convergence term
- [[Critical Batch Size]] (enables) — Reproduces the diminishing-returns point from the stability wall
- [[Momentum]] (related to) — Used to analyze when momentum helps
- [[Preconditioning]] (related to) — Used to analyze when preconditioning helps
- [[Polyak Averaging]] (prerequisite for) — Averaging cancels the noise floor
- [[River Valley Loss Landscape]] (prerequisite for) — Geometric picture of the same theory
