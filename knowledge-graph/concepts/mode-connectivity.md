---
aliases: []
tags: [loss-landscape, weight-averaging]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: []
---
# Mode Connectivity

Two solutions are mode-connected when the path between them (here the linear interpolation) does not climb in loss. Fine-tunes of one initialization and runs forked from a shared prefix are connected, as is a pre-training endpoint to its own initialization. Independently pre-trained models are not, since their midpoint is nonsensical.

## Key Points from Sources

- **cs312 Lecture 08**

## Related Concepts

- [[Weight Averaging]] (enables) — Averaging only helps within a basin
- [[Permutation Symmetry]] (related to) — May explain apparent disconnection of separate runs
