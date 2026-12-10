---
aliases: []
tags: [architecture, residual, stability]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: ["01:12:58", "01:13:52", "01:14:21", "01:14:42", "01:15:14"]
---
# Hyper-Connections

Several residual streams that mix at each layer through learned weights, with each block reading a linear combination of the streams. At init the stream mixing is the identity, each block reads from one random stream (to break symmetry), and the output writes to all streams, so the forward pass is exactly the identity. The learned matrices are kept near init during training. More streams give better results with fewer FLOPs.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Residual Stream]] (contrasts with) — Replaces the single stream with several
- [[Manifold-Constrained Hyper-Connections]] (prerequisite for) — mHC adds a constraint on the mixing matrices
