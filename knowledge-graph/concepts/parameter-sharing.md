---
aliases: ["tied parameters"]
tags: [learning, modeling]
type: concept
first_seen: cs221/14
sources:
  - course: cs221
    lecture: "14"
    timestamps: ["30:45", "33:01", "35:33", "36:43"]
---
# Parameter Sharing

Using a single local conditional distribution to power several nodes, so counts accumulate in one table (counts attach to parameters, not variables). It reduces the number of parameters and the data needed, at the cost of flexibility. Inference only reads tables so sharing is invisible there, but learning writes to them so it matters.

## Key Points from Sources

- **cs221 Lecture 14**

## Related Concepts

- [[Hidden Markov Model]] (example of) — Transition and emission tables are reused at every time step
- [[Local Conditional Distribution]] (related to) — Several nodes point to one table
