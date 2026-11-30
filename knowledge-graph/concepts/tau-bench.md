---
aliases: ["τ-bench", "tool-agent-user benchmark"]
tags: [evaluation, benchmark, tools, agents]
type: concept
first_seen: cs329z/04
sources:
  - course: cs329z
    lecture: "04"
    timestamps: ["01:17:13", "01:17:36", "01:18:51"]
---
# tau-bench

A benchmark (Yao et al., 2024) where an agent interacts with a simulated customer (cancel or change a flight, retail orders) and must choose the right tool calls to carry out the action. It introduced the pass^k reliability metric. It has evolved into tau-squared-bench, tau-knowledge and tau-voice.

## Key Points from Sources

- **cs329z Lecture 04**

## Related Concepts

- [[Pass^k Reliability]] (uses) — Reports reliability across repeated trials
- [[Berkeley Function Calling Leaderboard]] (contrasts with) — Adds a user in the loop and policy constraints
