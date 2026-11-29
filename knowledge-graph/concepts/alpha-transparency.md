---
aliases: ["Alpha", "Step Size", "eta", "Eta", "tau", "learning rate", "hyperparameter", "epochs", "hyperparameter tuning", "alpha", "transparency", "batch size", "optimizer"]
tags: [optimization, training, hyperparameter, step-size, learning-rate, hyperparameters, visualization, matplotlib]
type: concept
first_seen: MIT15.773/02
sources:
  - course: MIT15.773
    lecture: "02"
    timestamps: ["41:56", "42:20"]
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
    lecture: "30"
    timestamps: ["12:00", "12:36"]
  - course: scientific-computing
    lecture: "32"
    timestamps: ["05:11", "05:25"]
  - course: scientific-computing
    lecture: "86"
    timestamps: ["08:02", "12:28"]
---
# Alpha Transparency

A hyperparameter (eta) that controls the size of each gradient descent step: W := W - eta * grad L. Too high: loss oscillates or diverges. Too low: convergence is very slow. A good learning rate produces smooth, fast convergence. Common practice is to use learning rate decay — reduce eta by a fixed factor (e.g., 10x) at scheduled epochs to fine-tune after initial convergence.

## Key Points from Sources

- **MIT15.773 Lecture 02**
- **cs4756 Lecture 04**
- **mit-6s191 Lecture 01**
- **scientific-computing Lecture 11**
- **scientific-computing Lecture 30**
- **scientific-computing Lecture 32**
- **scientific-computing Lecture 86**

## Related Concepts

- [[Gradient Descent]] (part of) — Learning rate is a key parameter in the gradient descent update rule
- [[Gradient Descent]] (related to) — Learning rate is the primary hyperparameter of gradient descent
- [[Stochastic Gradient Descent]] (related to) — Learning rate selection is especially sensitive in SGD due to gradient variance
- [[Gradient Descent Update Rule]] (part of) — Determines the magnitude of each downhill step in the update rule.
- [[Convergence]] (related to) — Optimal step sizes converge in a few iterations; fixed ones converge slower.
- [[Feed-Forward Neural Network Architecture]] (related to) — Layer count and size are architectural hyperparameters.
- [[Surface Plot]] (related to) — Applied to a surface to reveal data beneath or inside it.
- [[Autoencoder]] (related to) — These parameters govern how the autoencoder is trained and sized.
