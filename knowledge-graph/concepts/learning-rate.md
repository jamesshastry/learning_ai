---
aliases: ["Alpha", "Step Size", "step size", "eta", "Eta", "tau", "learning rate", "hyperparameter", "Step Size (tau)"]
tags: [optimization, training, hyperparameter, hyperparameters, step-size, learning-rate]
type: concept
first_seen: MIT15.773/02
sources:
  - course: MIT15.773
    lecture: "02"
    timestamps: ["41:56", "42:20"]
  - course: cs221
    lecture: "02"
    timestamps: ["01:08:42", "01:10:23"]
  - course: cs312
    lecture: "01"
    timestamps: ["47:17", "47:26", "48:41"]
  - course: cs312
    lecture: "04"
    timestamps: ["15:43", "16:29"]
  - course: cs312
    lecture: "09"
    timestamps: ["07:00", "27:46", "48:35"]
  - course: cs4756
    lecture: "04"
    timestamps: []
  - course: mit-6s191
    lecture: "01"
    timestamps: ["43:17", "44:26"]
  - course: scientific-computing
    lecture: "11"
    timestamps: ["10:24", "11:14", "11:47"]
  - course: scientific-computing
    lecture: "24"
    timestamps: ["06:14", "06:43", "10:07"]
---
# Learning Rate

A hyperparameter (eta) that controls the size of each gradient descent step: W := W - eta * grad L. Too high: loss oscillates or diverges. Too low: convergence is very slow. A good learning rate produces smooth, fast convergence. Common practice is to use learning rate decay — reduce eta by a fixed factor (e.g., 10x) at scheduled epochs to fine-tune after initial convergence.

## Key Points from Sources

- **MIT15.773 Lecture 02**
- **cs221 Lecture 02**
- **cs312 Lecture 01**
- **cs312 Lecture 04**
- **cs312 Lecture 09**
- **cs4756 Lecture 04**
- **mit-6s191 Lecture 01**
- **scientific-computing Lecture 11**
- **scientific-computing Lecture 24**

## Related Concepts

- [[Gradient Descent]] (part of) — Learning rate is a key parameter in the gradient descent update rule
- [[Gradient Descent]] (component of) — The step-size factor in the update
- [[Learning Rate Sweep]] (prerequisite for) — Tuned by sweeping
- [[Learning Rate Warmup]] (related to) — Warmup shifts the optimal LR upward
- [[Edge of Stability]] (related to) — Different learning rates give different sharpness plateaus
- [[Self-Stabilization]] (related to) — Larger learning rate gives more oscillation and more sharpness reduction
- [[Gradient Descent]] (related to) — Learning rate is the primary hyperparameter of gradient descent
- [[Stochastic Gradient Descent]] (related to) — Learning rate selection is especially sensitive in SGD due to gradient variance
- [[Gradient Descent Update Rule]] (part of) — Determines the magnitude of each downhill step in the update rule.
- [[Convergence]] (related to) — Optimal step sizes converge in a few iterations; fixed ones converge slower.
