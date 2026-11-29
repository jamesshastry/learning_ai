---
aliases: ["Root Mean Square normalization", "RMSNorm", "root mean square normalization"]
tags: [architecture, normalization, optimization]
type: concept
first_seen: cme295/02
sources:
  - course: cme295
    lecture: "02"
    timestamps: ["01:20:08", "01:20:22"]
  - course: cs336
    lecture: "03"
    timestamps: ["14:17", "14:40"]
---
# RMS Norm

A normalization that rescales activations by their root mean square with a single learned factor. It skips LayerNorm's mean re-centering and bias term, and in practice does the job just as well. It is part of the modern pre-norm + RMS norm recipe.

## Key Points from Sources

- **cme295 Lecture 02**
- **cs336 Lecture 03**

## Related Concepts

- [[Layer Normalization]] (contrasts with) — drops re-centering and the beta bias
- [[Layer Norm]] (contrasts with) — RMS norm drops mean subtraction for efficiency without quality loss
