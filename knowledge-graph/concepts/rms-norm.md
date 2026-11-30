---
aliases: ["Root Mean Square normalization", "RMSNorm", "root mean square normalization"]
tags: [architecture, normalization, optimization]
type: concept
first_seen: cme295/02
sources:
  - course: cme295
    lecture: "02"
    timestamps: ["01:20:08", "01:20:22"]
  - course: cs312
    lecture: "02"
    timestamps: []
  - course: cs336
    lecture: "03"
    timestamps: ["14:17", "14:40"]
---
# RMS Norm

Divides each token's hidden vector by its root mean square (plus a small constant) and multiplies by a learned per-coordinate scale gamma. It has no mean subtraction, offset or batch statistics. RMS is also the diagnostic statistic tracked for parameters, activations and gradients.

## Key Points from Sources

- **cme295 Lecture 02**
- **cs312 Lecture 02**
- **cs336 Lecture 03**

## Related Concepts

- [[Layer Normalization]] (contrasts with) — drops re-centering and the beta bias
- [[Pre-Norm]] (component of) — Applied before attention and MLP
- [[QK Norm]] (prerequisite for) — Same operation on queries and keys
