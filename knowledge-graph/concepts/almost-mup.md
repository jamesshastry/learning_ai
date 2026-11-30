---
aliases: ["almost-muP"]
tags: [mup, readout, width-scaling]
type: concept
first_seen: cs312/07
sources:
  - course: cs312
    lecture: "07"
    timestamps: ["11:12", "12:21", "13:51"]
---
# Almost muP

muP with a non-muP readout layer. Since the readout contributes little relative to the rest of the network, its optimal LR scales much more like muP than baseline. The width 1024 to 512 LR ratio is near 1 rather than 1/2, with a small transfer penalty.

## Key Points from Sources

- **cs312 Lecture 07**

## Related Concepts

- [[Maximal Update Parametrization]] (related to) — Behaves almost like it
- [[Learning Rate Transfer]] (enables) — Direct transfer costs little
