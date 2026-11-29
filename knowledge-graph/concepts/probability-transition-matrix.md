---
aliases: ["transition matrix", "P", "P of A"]
tags: [transition-matrix, linear-algebra]
type: concept
first_seen: scientific-computing/99
sources:
  - course: scientific-computing
    lecture: "99"
    timestamps: ["01:53", "09:34"]
---
# Probability Transition Matrix

An N-by-N matrix P whose entries give the probability of moving from each state to every other state, acting as a road map of state transitions; it becomes action- dependent as P(A) in a full MDP.

## Key Points from Sources

- **scientific-computing Lecture 99**

## Related Concepts

- [[Markov Assumption]] (part of) — Encodes all pairwise transition probabilities of the Markov model.
- [[Value Function]] (prerequisite for) — The value function is computed by weighting future state values with these transition probabilities.
