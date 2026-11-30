---
aliases: ["supervised", "supervised learning algorithms", "supervised learning task"]
tags: [machine-learning, foundations, supervised-learning, classification]
type: concept
first_seen: cs221/02
sources:
  - course: cs221
    lecture: "02"
    timestamps: ["56:39", "57:53", "58:39"]
  - course: scientific-computing
    lecture: "28"
    timestamps: ["06:48", "09:04"]
  - course: scientific-computing
    lecture: "93"
    timestamps: ["00:45", "16:11", "18:42"]
  - course: scientific-computing
    lecture: "95"
    timestamps: ["00:16", "05:38"]
  - course: scientific-computing
    lecture: "96"
    timestamps: ["00:07", "01:26", "01:53"]
---
# Supervised Learning

Learning from training data made of (input, output) pairs that demonstrate the task, such as hours studied and exam score. A learning algorithm maps the training data to a predictor, a function from inputs to outputs. Three design choices define it: hypothesis class, loss function and optimization algorithm.

## Key Points from Sources

- **cs221 Lecture 02**
- **scientific-computing Lecture 28**
- **scientific-computing Lecture 93**
- **scientific-computing Lecture 95**
- **scientific-computing Lecture 96**

## Related Concepts

- [[Hypothesis Class]] (composes) — First design choice
- [[Loss Function]] (composes) — Second design choice
- [[Gradient Descent]] (uses) — Typical optimization algorithm
- [[Unsupervised Learning]] (contrasts with) — Supervised uses labeled data whereas unsupervised must discover labels.
- [[Training Labels]] (prerequisite for) — Requires a labeled training set to learn from.
- [[Classification]] (related to) — Trains a classifier that assigns labels to new inputs.
- [[Linear Discriminant Analysis]] (composes) — LDA is one supervised learning algorithm presented as an example.
- [[Classification Tree]] (related to) — Classification trees are one supervised learning technique.
