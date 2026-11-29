---
aliases: ["Shift Invariance", "translation invariance", "scale invariance", "spatial invariance", "invariance", "equivariance", "symmetry priors", "symmetry", "translational invariance", "rotational invariance"]
tags: [theory, architecture, invariance, pooling, spatial-invariance, transformation, equivariance, priors, representation, perception, vision, translational-invariance, rotational-invariance, symmetry]
type: concept
first_seen: MIT15.773/04
sources:
  - course: MIT15.773
    lecture: "04"
    timestamps: ["05:36"]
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
    lecture: "105"
    timestamps: ["01:33", "02:03", "13:31"]
---
# Invariance and Equivariance

A property of a function f where the output remains unchanged when the input undergoes a specified transformation T: f(T(x)) = f(x). For image recognition, desirable invariances include translation (object location in frame should not change classification), scale (object size should not change classification), and rotation. In CNNs, spatial invariance is achieved through pooling operations, particularly max pooling and global average pooling, which discard precise spatial position information while retaining what features are present.

## Key Points from Sources

- **MIT15.773 Lecture 04**
- **cs4756 Lecture 16**
- **cs4756 Lecture 19**
- **cs4756 Lecture 20**
- **scientific-computing Lecture 105**

## Related Concepts

- [[Convolution]] (enables) — Shared filter weights across positions provide translation invariance
- [[Equivariance]] (contrasts with) — Invariance collapses spatial information; equivariance tracks it
- [[Max Pooling]] (enables) — Pooling operations implement approximate translation invariance in CNNs
- [[Data Augmentation]] (related to) — Data augmentation is a way to encourage desired invariances in the learned model
- [[End-to-End Visuomotor Policy]] (related to) — Symmetry priors are good-practice considerations when designing policy architectures
- [[3D Representations]] (related to) — Point cloud models require permutation invariance and transformation robustness
- [[Artificial Rank Inflation]] (enables) — Unhandled invariances inflate the apparent dimensionality of the data.
- [[Co-Moving Coordinate Frame]] (enabled by) — Removed by transforming into a frame that follows the symmetry.
