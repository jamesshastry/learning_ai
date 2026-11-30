---
aliases: ["SGD", "Mini-batch Gradient Descent", "mini-batch gradient descent", "minibatch SGD", "Minibatch Gradient Descent", "Stochastic Gradient Descent", "Mini-Batch Gradient Descent", "batch size", "epoch", "Mini-Batch SGD"]
tags: [optimization, training, function-approximation, optimizer, sgd, stochastic-gradient-descent]
type: concept
first_seen: MIT15.773/02
sources:
  - course: MIT15.773
    lecture: "02"
    timestamps: ["01:05:11", "01:06:33"]
  - course: cs221
    lecture: "04"
    timestamps: ["1:06:35", "1:06:58", "1:08:25", "1:09:40"]
  - course: cs234
    lecture: "04"
    timestamps: ["55:24", "56:25"]
  - course: cs312
    lecture: "02"
    timestamps: []
  - course: cs312
    lecture: "05"
    timestamps: ["02:40", "03:36", "14:59", "43:34"]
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

Descent along a noisy minibatch gradient. The speaker calls it a poor algorithm by convergence-rate theory yet well suited to deep learning, since it reaches loose, statistically adequate solutions quickly. Batch size one SGD is surprisingly competitive with AdamW on GPT-style training, which shows how much optimizers mainly push out the usable batch size.

## Key Points from Sources

- **MIT15.773 Lecture 02**
- **cs221 Lecture 04**
- **cs234 Lecture 04**
- **cs312 Lecture 02**
- **cs312 Lecture 05**
- **cs4756 Lecture 04**
- **mit-6s191 Lecture 01**
- **scientific-computing Lecture 29**

## Related Concepts

- [[Gradient Descent]] (related to) — SGD approximates full gradient descent using mini-batches
- [[Adam Optimizer]] (related to) — Adam is a popular variant of SGD with adaptive learning rates
- [[Gradient Descent]] (contrasts with) — GD uses all examples per step
- [[Value Function Approximation]] (component of) — Learning rule for the approximator
- [[Adam Optimizer]] (contrasts with) — No second-moment normalization
- [[Noisy Quadratic Model]] (uses) — The algorithm analyzed in the NQM
- [[Learning Rate]] (related to) — Learning rate tuning is especially critical for SGD due to gradient noise
- [[Gradient Descent]] (variant of) — Mini-batch SGD is the practical variant of full-batch gradient descent.
- [[Gradient Descent]] (example of) — A subsampled form of gradient descent; one full pass over data is an epoch.
