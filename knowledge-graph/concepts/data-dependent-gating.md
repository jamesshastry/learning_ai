---
aliases: ["input-dependent gate"]
tags: [gating, recurrence, expressivity]
type: concept
first_seen: cs312/13
sources:
  - course: cs312
    lecture: "13"
    timestamps: []
---
# Data-Dependent Gating

Computing the write gate from the input rather than fixing it. Fixed gates of 0.25, 0.5, and 0.75 perform similarly and all significantly worse than a learned gate. Learned gates vary by layer and input and are often near 0 or 1 (about 40% outside 0.1-0.9), so on/off switching matters.

## Key Points from Sources

- **cs312 Lecture 13**

## Related Concepts

- [[Gated Recurrent Unit]] (component of) — The write gate in a GRU
