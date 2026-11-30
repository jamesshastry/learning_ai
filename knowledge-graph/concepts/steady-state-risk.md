---
aliases: ["irreducible error floor"]
tags: [optimization, theory, noise]
type: concept
first_seen: cs312/05
sources:
  - course: cs312
    lecture: "05"
    timestamps: ["28:00", "29:01", "47:19", "49:09"]
---
# Steady-State Risk

The loss level that SGD settles at on a noisy quadratic, equal to $\alpha c_i / (2B(2-\alpha h_i))$ per coordinate. It grows with learning rate and shrinks with batch size. Learning rate, momentum and preconditioning all trade this floor against convergence speed, which is why they pay off mainly when the batch is large.

## Key Points from Sources

- **cs312 Lecture 05**

## Related Concepts

- [[Noisy Quadratic Model]] (component of) — Second term of the expected-risk formula
- [[Learning Rate Schedule]] (enables) — Annealing the LR late in training lowers the floor
