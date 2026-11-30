---
aliases: ["Mars Rover", "Mars Rover Example"]
tags: [example, mdp, tabular]
type: concept
first_seen: cs234/01
sources:
  - course: cs234
    lecture: "01"
    timestamps: ["01:07:34", "01:10:00", "01:11:55"]
  - course: cs234
    lecture: "02"
    timestamps: ["05:52", "14:53", "19:42"]
  - course: cs234
    lecture: "03"
    timestamps: ["20:30", "42:19", "1:03:35"]
---
# Mars Rover MDP

The running toy example: seven states in a line, two actions (try left, try right), reward +1 in s1 and +10 in s7. It is used for counting policies (2^7), iterating policy evaluation, and sampling returns. A stochastic version has 0.4 move and 0.2 stay probabilities.

## Key Points from Sources

- **cs234 Lecture 01**
- **cs234 Lecture 02**
- **cs234 Lecture 03**

## Related Concepts

- [[Markov Decision Process]] (example of) — concrete 7-state MDP
- [[Markov Process]] (example of) — chain with 0.6/0.4/0.2 transitions
- [[Policy Evaluation]] (related to) — Used for the one-iteration exercise giving V(s6)=2.5
- [[Temporal Difference Learning]] (example of) — Worked update
- [[First-Visit Monte Carlo]] (example of) — Worked estimate
