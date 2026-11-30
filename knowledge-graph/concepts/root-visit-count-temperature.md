---
aliases: ["Visit-Count Temperature"]
tags: [mcts, exploration]
type: concept
first_seen: cs234/14
sources:
  - course: cs234
    lecture: "14"
    timestamps: ["1:01:18", "1:01:43", "1:02:30"]
  - course: cs234
    lecture: "15"
    timestamps: ["12:46", "13:18", "14:25"]
---
# Root Visit-Count Temperature

AlphaZero picks the final move with probability proportional to $N(s_{root},a)^{1/\tau}$. At $\tau=1$ it is proportional to visit counts, smaller $\tau$ sharpens toward the most-visited action (winner-take-all as $\tau\to0$), and larger values are more exploratory. It depends only on visit counts, not on the root value.

## Key Points from Sources

- **cs234 Lecture 14**
- **cs234 Lecture 15**

## Related Concepts

- [[AlphaZero]] (component of) — Final move selection and training target
- [[Monte Carlo Tree Search]] (part of) — Final-move selection
