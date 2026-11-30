---
aliases: ["GLIE"]
tags: [reinforcement-learning, exploration, theory]
type: concept
first_seen: cs234/04
sources:
  - course: cs234
    lecture: "04"
    timestamps: ["33:25", "34:49"]
---
# Greedy in the Limit of Infinite Exploration

A condition on exploration: every state-action pair is visited infinitely often, and the behavior policy converges to the greedy policy with probability one. Epsilon-greedy with epsilon_i = 1/i satisfies it. GLIE Monte Carlo control and SARSA converge to Q star under it.

## Key Points from Sources

- **cs234 Lecture 04**

## Related Concepts

- [[Behavior Policy]] (related to) — GLIE constrains the behavior policy
- [[SARSA]] (prerequisite for) — SARSA convergence requires GLIE
- [[Q-Learning]] (contrasts with) — Q-learning learns Q star without GLIE, but needs it to act optimally
