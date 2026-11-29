---
aliases: ["parallelized time stepping", "distributed time marching"]
tags: [parallel-computing, distributed-memory, time-stepping, efficiency]
type: concept
first_seen: scientific-computing/110
sources:
  - course: scientific-computing
    lecture: "110"
    timestamps: ["20:15", "20:45", "21:25", "22:05"]
---
# Parallel-in-Time Stepping

Because the coarse network jumps directly to far-future states, the time axis is split into independent subintervals whose refinement by the next finer network can be dispatched to different computers on a distributed-memory system. Results from all levels are gathered and rearranged into chronological order.

## Key Points from Sources

- **scientific-computing Lecture 110**

## Related Concepts

- [[Hybrid Time Stepper]] (enables) — the same interval decomposition parallelizes classical integrators
