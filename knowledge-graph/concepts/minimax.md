---
aliases: ["minimax principle", "minimax search"]
tags: [games, recurrence, adversarial]
type: concept
first_seen: cs221/10
sources:
  - course: cs221
    lecture: "10"
    timestamps: ["25:46", "26:16", "45:49"]
---
# Minimax

Assume the opponent plays its best strategy and minimizes the agent's utility. The recurrence takes a max at agent nodes and a min at opponent nodes, yielding the optimal policies pi_max and pi_min. The minimax value is a lower bound on the agent's utility against any opponent.

## Key Points from Sources

- **cs221 Lecture 10**

## Related Concepts

- [[Expectimax]] (contrasts with) — Minimax needs no opponent model; expectimax can do better when the opponent is known
- [[Alpha-Beta Pruning]] (prerequisite for) — Alpha-beta is an exact speedup of minimax
- [[Perfect Play]] (related to) — Minimax values define outcomes under perfect play
- [[Minimax Equilibrium]] (related to) — Minimax value is the guarantee underlying the equilibrium notion
