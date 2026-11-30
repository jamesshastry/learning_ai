---
aliases: ["Multi-tenant Hill Climbing Service"]
tags: [architecture, application, optimization, training, data]
type: concept
first_seen: cs153/12
sources:
  - course: cs153
    lecture: "12"
    timestamps: ["07:29", "08:59", "09:56", "10:12"]
---
# Hill Climbing Machine

The practice of turning a company's software or multi-tenant SaaS into a system where a licensed or open-weight model iteratively improves ('climbs the hill') on that company's own tasks using its RL environment, private evals, data, and traces, while the company retains ownership of data, environment, models, traces, and outcomes.

## Key Points from Sources

- **cs153 Lecture 12**

## Related Concepts

- [[Reinforcement Learning Environment]] (composes) — RL environments and private evals are the core constructs a hill climbing machine operates on.
- [[Token Capital]] (related to) — Hill climbing on a company's own traces is how token capital compounds.
- [[Frontier Ecosystem]] (part of) — The hill climbing machine is the mechanism that lets each company participate in the frontier ecosystem.
