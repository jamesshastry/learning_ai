---
aliases: ["sensor generation", "sensor interpolation"]
tags: [sensors, parallel-computing, shred, mesh]
type: concept
first_seen: scientific-computing/108
sources:
  - course: scientific-computing
    lecture: "108"
    timestamps: ["05:12", "05:49", "06:01"]
---
# Parallel Random Sensor Placement

Choosing sensor locations by specifying a variable, a sensor count and spatial bounds, and letting pyLOM pick random mesh points inside them. Each MPI rank tests whether the bounded region overlaps its partition and whether it therefore owns a sensor; results are gathered into sensors.h5.

## Key Points from Sources

- **scientific-computing Lecture 108**

## Related Concepts

- [[Partition-Independent HDF5 Handoff]] (instance of) — sensors.h5 is the canonical example of a partition-agnostic output
