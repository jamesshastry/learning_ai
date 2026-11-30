---
aliases: ["top Hessian eigenvalue", "Flat Minima", "Loss Sharpness"]
tags: [optimization, loss-landscape, curvature, generalization]
type: concept
first_seen: cs312/09
sources:
  - course: cs312
    lecture: "09"
    timestamps: []
  - course: cs312
    lecture: "17"
    timestamps: []
  - course: cs312
    lecture: "18"
    timestamps: []
---
# Sharpness

Sensitivity of the loss to weight perturbation. Flatter minima are argued to generalize better, partly because they need fewer bits to specify at any error tolerance, a counterpart to quantization. Lower batch size and higher learning rates tend to find flatter solutions, though the link is not universal.

## Key Points from Sources

- **cs312 Lecture 09**
- **cs312 Lecture 17**
- **cs312 Lecture 18**

## Related Concepts

- [[Eigenvalue]] (example of) — The maximum Hessian eigenvalue
- [[Edge of Stability]] (related to) — Sharpness saturates at 2/eta
- [[Sharpness-Aware Minimization]] (enables) — SAM directly targets flat regions
- [[Minimum Description Length]] (example of) — Hochreiter and Schmidhuber compressibility argument
- [[Sharpness-Aware Minimization]] (prerequisite for) — SAM explicitly targets it
- [[Quantization]] (related to) — Flat solutions tolerate low precision
- [[Overfitting]] (related to) — Sharper solutions overfit more
