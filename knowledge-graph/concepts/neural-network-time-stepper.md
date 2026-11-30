---
aliases: ["delta-t lag flow map", "neural time stepper", "NN time stepper", "learned stepper", "Neural Network Flow Map"]
tags: [flow-map, data-driven-dynamics, neural-network, time-stepping, neural-network-time-stepper, data-driven-modeling]
type: concept
first_seen: scientific-computing/110
sources:
  - course: scientific-computing
    lecture: "110"
    timestamps: ["05:08", "06:05", "06:58"]
  - course: scientific-computing
    lecture: "43"
    timestamps: ["00:34", "02:39", "10:58"]
---
# Neural Network Time-Stepper

A neural network trained to approximate the Δt-lag flow map of an autonomous initial-value problem, mapping the state x(t) to a prediction x̂(t+Δt). Applied recursively to its own output, it plays the role of a numerical time-stepping scheme learned directly from measurement data without computing numerical time derivatives.

## Key Points from Sources

- **scientific-computing Lecture 110**
- **scientific-computing Lecture 43**

## Related Concepts

- [[Error Accumulation]] (enabled by) — recursive self-feeding of predictions is what compounds per-step error
- [[Hierarchical Multiscale Time Stepper]] (component of) — several such networks at different Δt are the building blocks of the hierarchy
- [[Feed-Forward Neural Network Architecture]] (composes) — The stepper is implemented as a feed-forward neural network.
- [[Numerical Time Stepper]] (contrasts with) — Learns the update from data instead of from the governing equations.
- [[Time-Stepping as Curve Fitting]] (example of) — The stepper is a concrete instance of regression on time-shifted data.
