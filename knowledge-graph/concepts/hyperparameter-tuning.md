---
aliases: ["training and test sets", "cross validation", "layer sizing", "training set", "withheld test set"]
tags: [validation, generalization, neural-networks, hyperparameters, evaluation, train-test-split]
type: concept
first_seen: scientific-computing/28
sources:
  - course: scientific-computing
    lecture: "28"
    timestamps: ["10:37", "10:57"]
  - course: scientific-computing
    lecture: "29"
    timestamps: ["05:31"]
  - course: scientific-computing
    lecture: "30"
    timestamps: ["08:52", "16:54"]
---
# Hyperparameter Tuning

The practice of dividing data into a training set (which includes a withheld cross-validation portion) and a test set that is never used during training and only evaluates the final model on unseen data.

## Key Points from Sources

- **scientific-computing Lecture 28**
- **scientific-computing Lecture 29**
- **scientific-computing Lecture 30**

## Related Concepts

- [[Data Gap (D vs D')]] (related to) — Testing on held-out data probes how the model generalizes beyond D.
- [[Training Procedure]] (part of) — Splitting data is a required step of a sound training procedure.
- [[Neural Network]] (related to) — Determines the architecture of the network before and during training.
- [[Interpolation vs Extrapolation]] (related to) — Placement of train vs. test regions determines whether the model must interpolate or extrapolate.
