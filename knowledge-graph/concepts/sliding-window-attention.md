---
aliases: ["local attention", "banded attention"]
tags: [attention, efficiency, architecture, optimization]
type: concept
first_seen: cme295/02
sources:
  - course: cme295
    lecture: "02"
    timestamps: ["01:10:09", "01:12:24"]
  - course: cs336
    lecture: "03"
    timestamps: ["01:25:08", "01:26:46"]
---
# Sliding Window Attention

An attention pattern where tokens can only attend to a fixed-size local window of neighboring positions, reducing quadratic cost to linear. Modern architectures alternate sliding window layers with full attention layers to balance long-range and local information processing.

## Key Points from Sources

- **cme295 Lecture 02**
- **cs336 Lecture 03**

## Related Concepts

- [[Receptive Field]] (related to) — stacked local windows expand reach like CNN receptive fields
- [[Flash Attention]] (related to) — Flash Attention provides constant-factor speedups for both full and windowed attention
