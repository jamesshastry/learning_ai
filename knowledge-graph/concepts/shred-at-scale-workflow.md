---
aliases: ["four-step SHRED workflow", "SHRED at scale"]
tags: [shred, workflow, parallel-computing, reduced-order-modeling]
type: concept
first_seen: scientific-computing/108
sources:
  - course: scientific-computing
    lecture: "108"
    timestamps: ["01:19", "02:36", "03:53"]
---
# SHRED at Scale Workflow

The four-step pipeline for fitting SHRED to very large data: parallel POD plus sensor extraction, serial SHRED fit on POD coefficients, serial inference, then parallel reconstruction of the full field. Only the first and last steps require MPI.

## Key Points from Sources

- **scientific-computing Lecture 108**

## Related Concepts

- [[pyLOM]] (enabled by) — steps one and four are implemented with pyLOM
- [[Partition-Independent HDF5 Handoff]] (enabled by) — HDF5 files let the parallel and serial stages exchange data
