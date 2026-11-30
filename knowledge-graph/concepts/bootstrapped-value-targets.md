---
aliases: ["bootstrapped estimates", "Bootstrapping"]
tags: [reinforcement-learning, value-estimation, bootstrapping]
type: concept
first_seen: cs224r/04
sources:
  - course: cs224r
    lecture: "04"
    timestamps: ["44:12", "50:06"]
  - course: cs234
    lecture: "03"
    timestamps: ["13:53", "14:08", "48:29"]
---
# Bootstrapped Value Targets

Supervision targets for the critic that include the critic's own estimate of a later state's value rather than only observed rewards. Labels change as training proceeds, so they are typically recomputed every gradient update. Bootstrapping aggregates information across trajectories but inherits critic error.

## Key Points from Sources

- **cs224r Lecture 04**
- **cs234 Lecture 03**

## Related Concepts

- [[Temporal Difference Learning]] (component of) — Core mechanism of TD
- [[Monte Carlo Policy Evaluation]] (contrasts with) — MC does not bootstrap
- [[Temporal Difference Learning]] (enables) — Core ingredient of TD
- [[Bellman Backup Operator]] (related to) — The backup is a bootstrapped update
