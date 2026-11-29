---
aliases: ["SGD", "Mini-batch Gradient Descent", "Minibatch Gradient Descent", "Stochastic Gradient Descent", "Mini-Batch Gradient Descent", "batch size", "epoch"]
tags: [optimization, training, stochastic-gradient-descent]
type: concept
first_seen: MIT15.773/02
sources:
  - course: MIT15.773
    lecture: "02"
    timestamps: ["01:05:11", "01:06:33"]
  - course: cs4756
    lecture: "04"
    timestamps: []
  - course: mit-6s191
    lecture: "01"
    timestamps: ["46:54", "47:31"]
  - course: scientific-computing
    lecture: "29"
    timestamps: ["09:33", "11:26"]
---
# Stochastic Gradient Descent

A variant of gradient descent that approximates the true gradient using a single sample or a small minibatch of samples per update. Reduces compute per update at the cost of noisy gradient estimates. In practice, minibatch SGD (e.g., 32-256 samples) balances noise and efficiency. The noise can help escape local minima and saddle points.

## Key Points from Sources

- **MIT15.773 Lecture 02**
- **cs4756 Lecture 04**
- **mit-6s191 Lecture 01**
- **scientific-computing Lecture 29**

## Related Concepts

- [[Gradient Descent]] (related to) — SGD approximates full gradient descent using mini-batches
- [[Adam Optimizer]] (related to) — Adam is a popular variant of SGD with adaptive learning rates
- [[Learning Rate]] (related to) — Learning rate tuning is especially critical for SGD due to gradient noise
- [[Gradient Descent]] (variant of) — Mini-batch SGD is the practical variant of full-batch gradient descent.
- [[Gradient Descent]] (example of) — A subsampled form of gradient descent; one full pass over data is an epoch.
