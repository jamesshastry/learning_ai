---
aliases: ["pyLOM library", "Python Low Order Modeling"]
tags: [hpc, reduced-order-modeling, software, parallel-computing]
type: concept
first_seen: scientific-computing/108
sources:
  - course: scientific-computing
    lecture: "108"
    timestamps: ["00:35", "02:17", "03:02"]
---
# pyLOM

The high-performance-computing reduced-order-modeling code developed at the Barcelona Supercomputing Center with the Universitat Politecnica de Catalunya. It supplies the parallel POD, parallel sensor extraction, HDF5 I/O and reconstruction/plotting used to run SHRED on data too large for one core.

## Key Points from Sources

- **scientific-computing Lecture 108**

## Related Concepts

- [[Parallel Proper Orthogonal Decomposition]] (enables) — provides the distributed POD implementation used in step one
- [[pyLOM Dataset]] (composes) — the Dataset class is pyLOM's container for snapshots and metadata
