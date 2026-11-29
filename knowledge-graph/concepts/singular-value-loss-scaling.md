---
aliases: ["s_scale", "mode-weighted loss"]
tags: [loss-function, pod, shred, training]
type: concept
first_seen: scientific-computing/108
sources:
  - course: scientific-computing
    lecture: "108"
    timestamps: ["09:54", "10:10", "10:24"]
---
# Singular Value Loss Scaling

A per-mode weight equal to the percentage of the total singular value that each POD mode carries, applied to the SHRED loss so that the leading, energetically dominant modes are fitted more accurately than the low-rank tail.

## Key Points from Sources

- **scientific-computing Lecture 108**

## Related Concepts

- [[SHRED at Scale Workflow]] (component of) — applied during the serial SHRED fit stage
