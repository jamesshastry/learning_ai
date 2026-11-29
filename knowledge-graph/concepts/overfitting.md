---
aliases: ["Overtraining", "High Variance", "Memorization"]
tags: [training, theory, generalization]
type: concept
first_seen: MIT15.773/03
sources:
  - course: MIT15.773
    lecture: "03"
    timestamps: ["12:03", "12:07"]
  - course: cs336
    lecture: "11"
    timestamps: ["15:00"]
  - course: cs4756
    lecture: "04"
    timestamps: []
  - course: mit-6s191
    lecture: "01"
    timestamps: ["48:42", "49:02"]
---
# Overfitting

When a model learns noise and training-specific patterns rather than generalizable structure, resulting in low training loss but high test/validation loss. Caused by model capacity exceeding what the data can constrain. Exhibits high variance in predictions. Remedies include regularization, data augmentation, dropout, and early stopping.

## Key Points from Sources

- **MIT15.773 Lecture 03**
- **cs336 Lecture 11**
- **cs4756 Lecture 04**
- **mit-6s191 Lecture 01**

## Related Concepts

- [[Regularization]] (contrasts with) — Regularization techniques like early stopping and dropout combat overfitting
- [[Early Stopping]] (related to) — Early stopping is a key method for detecting and preventing overfitting
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
- [[Distribution Shift]] (related to) — Overfitting worsens the impact of distribution shift at test time
- [[Regularization]] (addressed by) — Regularization techniques are used to combat overfitting.
- [[Early Stopping]] (addressed by) — Early stopping prevents overfitting by halting training at the right time.
