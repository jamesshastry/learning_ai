---
aliases: ["Adaptive Moment Estimation", "Adam", "AdamW"]
tags: [optimization, training, optimizer, adam, optimizers]
type: concept
first_seen: MIT15.773/02
sources:
  - course: MIT15.773
    lecture: "02"
    timestamps: ["01:08:42"]
  - course: cs221
    lecture: "04"
    timestamps: ["19:28", "1:05:58", "1:10:08"]
  - course: cs312
    lecture: "02"
    timestamps: []
  - course: cs312
    lecture: "05"
    timestamps: ["11:29", "12:12", "16:38"]
  - course: cs312
    lecture: "10"
    timestamps: ["21:31", "22:15", "22:37"]
---
# Adam Optimizer

SGD with momentum from an exponential moving average of gradients and a diagonal preconditioner from an average of squared gradients, with decoupled weight decay in the AdamW form. For roughly constant gradients it acts like sign SGD. Its original convergence proof was wrong, but that does not matter in practice because LLMs are never trained to stationarity.

## Key Points from Sources

- **MIT15.773 Lecture 02**
- **cs221 Lecture 04**
- **cs312 Lecture 02**
- **cs312 Lecture 05**
- **cs312 Lecture 10**

## Related Concepts

- [[Stochastic Gradient Descent]] (part of) — Adam is a specific flavor of SGD with momentum and adaptive learning rates
- [[Stochastic Gradient Descent]] (related to) — Drop-in replacement
- [[Stochastic Gradient Descent]] (contrasts with) — Adds coordinatewise normalization
- [[Weight Decay]] (composes) — AdamW decouples decay from the moments
- [[Momentum]] (uses) — First-moment term
- [[Preconditioning]] (uses) — Second-moment term
- [[Decoupled Weight Decay]] (uses) — The W in AdamW
- [[Top Hessian Subspace Gradient Projection]] (related to) — Q7 blowup example
