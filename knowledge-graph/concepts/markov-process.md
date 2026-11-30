---
aliases: ["Markov Chain", "Markov chain", "Markov property", "Markov Model"]
tags: [mdp, markov-chain, foundations, markov-decision-process, probability]
type: concept
first_seen: cs234/01
sources:
  - course: cs234
    lecture: "01"
    timestamps: ["01:15:07", "01:15:53"]
  - course: cs234
    lecture: "02"
    timestamps: ["09:01"]
  - course: scientific-computing
    lecture: "99"
    timestamps: ["00:41", "01:11"]
---
# Markov Process

A memoryless random process over a finite state set $S$ with transition model $P(s_{t+1}=s'\mid s_t=s)$, written as an $N\times N$ matrix whose rows sum to one. It has no rewards and no actions. Episodes are sampled from the chain.

## Key Points from Sources

- **cs234 Lecture 01**
- **cs234 Lecture 02**
- **scientific-computing Lecture 99**

## Related Concepts

- [[Markov Reward Process]] (prerequisite for) — MRP adds rewards and a discount
- [[Mars Rover MDP]] (example of) — chain with 0.4/0.2/0.6 transitions
- [[Markov Assumption]] (uses) — The future is independent of the past given the present
- [[Probability Transition Matrix]] (composes) — Its transition probabilities are collected into the transition matrix.
