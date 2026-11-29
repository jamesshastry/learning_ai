---
aliases: ["translation equivariance", "covariance", "invariance", "equivariance", "symmetry priors", "symmetry", "coariance", "covariance score"]
tags: [equivariance, convolution, spatial-structure, weight-sharing, invariance, priors, representation, perception, vision, theory, covariance, multi-dimensional, statistics]
type: concept
first_seen: cs4756/16
sources:
  - course: cs4756
    lecture: "16"
    timestamps: []
  - course: cs4756
    lecture: "19"
    timestamps: []
  - course: cs4756
    lecture: "20"
    timestamps: []
  - course: scientific-computing
    lecture: "65"
    timestamps: ["21:52", "22:42"]
  - course: scientific-computing
    lecture: "79"
    timestamps: ["20:36", "21:09"]
---
# Invariance and Equivariance

A property of a function f where, when the input undergoes a transformation T, the output transforms in a corresponding way: f(T(x)) = T(f(x)). For image representations, translation equivariance means that if the input image is shifted, the output feature map shifts by the same amount. Convolution is translation-equivariant by construction due to weight sharing — the same filter is applied at every spatial location. Equivariance preserves spatial structure and is essential for tasks like object detection and grasp detection where location matters.

## Key Points from Sources

- **cs4756 Lecture 16**
- **cs4756 Lecture 19**
- **cs4756 Lecture 20**
- **scientific-computing Lecture 65**
- **scientific-computing Lecture 79**

## Related Concepts

- [[Invariance]] (contrasts with) — Equivariance preserves transformation information; invariance discards it
- [[Convolution]] (enables) — The weight-sharing in convolution is what makes it translation-equivariant
- [[Data Augmentation]] (related to) — Data augmentation is a way to encourage desired invariances in the learned model
- [[End-to-End Visuomotor Policy]] (related to) — Symmetry priors are good-practice considerations when designing policy architectures
- [[3D Representations]] (related to) — Point cloud models require permutation invariance and transformation robustness
- [[Visuomotor Learning]] (related to) — Choosing invariant/equivariant encoders shapes visuomotor policy generalization
- [[Variance]] (related to) — Structurally resembles the variance but for a pair of variables.
- [[Independence]] (contrasts with) — A covariance of zero indicates the variables are independent.
- [[Redundancy]] (related to) — Large covariance between measurements indicates redundant data.
