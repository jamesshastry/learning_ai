---
aliases: ["MRP"]
tags: [mdp, reward-process, foundations]
type: concept
first_seen: cs234/01
sources:
  - course: cs234
    lecture: "01"
    timestamps: ["01:15:15", "01:16:27"]
  - course: cs234
    lecture: "02"
    timestamps: ["07:17", "16:01"]
---
# Markov Reward Process

A Markov chain plus a reward function $R(s)=\mathbb{E}[r_t\mid s_t=s]$ (a vector for finite $S$) and a discount factor $\gamma\in[0,1]$, with no actions. Policy evaluation in an MDP reduces to an MRP, and the value function is defined on it.

## Key Points from Sources

- **cs234 Lecture 01**
- **cs234 Lecture 02**

## Related Concepts

- [[Markov Process]] (composes) — chain plus rewards
- [[Discounted Return]] (uses) — value is expected return
- [[Markov Decision Process]] (prerequisite for) — MDP adds actions
- [[Value Function]] (uses) — MRP value is expected discounted return from a state
