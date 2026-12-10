---
aliases: []
tags: [loss-landscape, weight-averaging]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: ["07:27", "08:16", "24:05"]
---
# Mode Connectivity

Two solutions are mode-connected (in one basin) when the straight path between them does not rise in loss, so their weight average is at least as good as the endpoints. Fine-tunes of one model and runs forked from a shared early start are connected. Two independent d8 pre-training runs (seeds 42 and 43) are not: their midpoint is near random guessing.

## Key Points from Sources

- **cs312 Lecture 08**

## Related Concepts

- [[Weight Averaging]] (enables) — Averaging only helps inside a shared basin
- [[Permutation Symmetry]] (related to) — May explain why separate runs look disconnected
- [[Forked Training Runs]] (related to) — A way to make pre-training runs connected
- [[Linear Mode Connectivity]] (related to) — Quiz-review name for the linear-path test
