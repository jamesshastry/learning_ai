---
aliases: ["bandit index policy"]
tags: [bandits, theory]
type: concept
first_seen: cs234/12
sources:
  - course: cs234
    lecture: "12"
    timestamps: ["01:15:17", "01:15:46"]
---
# Index Policy

A decision policy that computes a real-valued index for each arm using only that arm's statistics and the horizon, then plays the arm with the largest index. It avoids a policy defined over exponentially large histories. Greedy and UCB are index policies.

## Key Points from Sources

- **cs234 Lecture 12**

## Related Concepts

- [[Gittins Index]] (prerequisite for) — Gittins is an optimal index policy
