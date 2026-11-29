---
aliases: ["Shift Invariance", "translation invariance", "scale invariance", "spatial invariance"]
tags: [theory, architecture, invariance, pooling, spatial-invariance, transformation]
type: concept
first_seen: MIT15.773/04
sources:
  - course: MIT15.773
    lecture: "04"
    timestamps: ["05:36"]
  - course: cs4756
    lecture: "16"
    timestamps: []
---
# Translation Invariance

A property of a function f where the output remains unchanged when the input undergoes a specified transformation T: f(T(x)) = f(x). For image recognition, desirable invariances include translation (object location in frame should not change classification), scale (object size should not change classification), and rotation. In CNNs, spatial invariance is achieved through pooling operations, particularly max pooling and global average pooling, which discard precise spatial position information while retaining what features are present.

## Key Points from Sources

- **MIT15.773 Lecture 04**
- **cs4756 Lecture 16**

## Related Concepts

- [[Convolutional Filter]] (enables) — Shared filter weights across positions provide translation invariance
- [[Equivariance]] (contrasts with) — Invariance collapses spatial information; equivariance tracks it
- [[Pooling]] (enables) — Pooling operations implement approximate translation invariance in CNNs
