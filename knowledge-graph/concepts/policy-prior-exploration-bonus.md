---
aliases: ["PUCT"]
tags: [mcts, exploration]
type: concept
first_seen: cs234/14
sources:
  - course: cs234
    lecture: "14"
    timestamps: ["52:03", "53:21", "54:44"]
---
# Policy Prior Exploration Bonus

AlphaZero selects the action maximizing Q plus U, where U is proportional to the network prior p(s,a) and decays with the visit count N faster than UCT's 1/sqrt(N) (about 1/(1+N)). The prior prioritizes actions in enormous action spaces and the fast decay explores poor actions less. Q is the average of backed-up leaf values reached through that action.

## Key Points from Sources

- **cs234 Lecture 14**

## Related Concepts

- [[Upper Confidence Trees]] (contrasts with) — Adds a learned prior and decays faster
- [[Policy-Value Network]] (uses) — Prior comes from the policy head and leaf values from the value head
