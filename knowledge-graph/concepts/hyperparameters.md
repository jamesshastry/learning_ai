---
aliases: ["Training Epoch", "epochs", "hyperparameter tuning", "learning rate", "batch size", "optimizer", "Epoch"]
tags: [training, hyperparameters]
type: concept
first_seen: MIT15.773/03
sources:
  - course: MIT15.773
    lecture: "03"
    timestamps: ["03:14", "05:34"]
  - course: scientific-computing
    lecture: "30"
    timestamps: ["12:00", "12:36"]
  - course: scientific-computing
    lecture: "86"
    timestamps: ["08:02", "12:28"]
---
# Hyperparameters

One complete pass through the entire training dataset. In SGD, each epoch contains multiple mini-batch iterations, each updating weights. Models are typically trained for 10-300 epochs depending on convergence.

## Key Points from Sources

- **MIT15.773 Lecture 03**
- **scientific-computing Lecture 30**
- **scientific-computing Lecture 86**

## Related Concepts

- [[Mini-Batch]] (related to) — Each epoch consists of multiple mini-batch iterations in SGD
- [[Early Stopping]] (related to) — Early stopping monitors validation loss across epochs
- [[Feed-Forward Neural Network Architecture]] (related to) — Layer count and size are architectural hyperparameters.
- [[Autoencoder]] (related to) — These parameters govern how the autoencoder is trained and sized.
