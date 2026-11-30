---
aliases: ["von Neumann's minimax theorem"]
tags: [game-theory, theorem]
type: concept
first_seen: cs221/11
sources:
  - course: cs221
    lecture: "11"
    timestamps: ["1:02:28", "1:03:59"]
---
# Minimax Theorem

Von Neumann (1928) showed that for finite two-player zero-sum simultaneous games, max over pi_A of min over pi_B of V equals min over pi_B of max over pi_A of V when strategies are mixed. Hence going first or second does not matter and revealing the optimal mixed strategy costs nothing.

## Key Points from Sources

- **cs221 Lecture 11**

## Related Concepts

- [[Linear Programming]] (uses) — Proved by LP duality and solved by LP
- [[Mixed Strategy]] (uses) — Holds only over mixed strategies
- [[Nash Equilibrium]] (contrasts with) — Nash equilibria are the weaker guarantee for non-zero-sum games
