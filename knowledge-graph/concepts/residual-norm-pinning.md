---
aliases: ["pinning residual stream norms"]
tags: [stability, training, residual-stream]
type: concept
first_seen: cs312/13
sources:
  - course: cs312
    lecture: "13"
    timestamps: ["15:15", "15:48", "17:23", "18:17"]
---
# Residual Norm Pinning

After half of training, record each layer's activation norm $s_j$ and rescale every later activation to that norm. It has no real impact (within the plus or minus 0.02 band; 0.0043 on the slides), after a small spike at the switch, because the weights can still do useful work at a fixed scale and the natural norms stay in the same range. Pinning to the norms at initialization stops training.

## Key Points from Sources

- **cs312 Lecture 13**

## Related Concepts

- [[Residual Stream Norm Growth]] (related to) — Pinning freezes the stream norms
