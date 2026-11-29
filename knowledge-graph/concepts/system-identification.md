---
aliases: ["sysid"]
tags: [dynamics, classical-robotics, linear-model]
type: concept
first_seen: cs4756/12
sources:
  - course: cs4756
    lecture: "12"
    timestamps: []
---
# System Identification

The classical robotics approach to fitting a dynamics model (typically linear: s' = As + Ba) from trajectory data. Closed-form solution via least squares. Works well for quasi-static or slow motions but has low expressivity for nonlinear dynamics.

## Key Points from Sources

- **cs4756 Lecture 12**

## Related Concepts

- [[Dynamics Model]] (part of) — Linear system identification is the simplest dynamics model family
- [[Gaussian Process Dynamics]] (contrasts with) — GP provides uncertainty and handles nonlinearity; sysid is linear but faster
