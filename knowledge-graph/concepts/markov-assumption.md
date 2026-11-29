---
aliases: ["Markov Property", "Markov Condition", "Markovian state", "sufficient statistic", "Markov chain", "Markov property"]
tags: [mdp, probability, sufficient-statistic, markov, state-estimation, sequential-decision-making, markov-decision-process]
type: concept
first_seen: cs4756/03
sources:
  - course: cs4756
    lecture: "03"
    timestamps: []
  - course: cs4756
    lecture: "18"
    timestamps: []
  - course: scientific-computing
    lecture: "99"
    timestamps: ["00:41", "01:11"]
---
# Markov Assumption

A state s_t satisfies the Markov property if it is a sufficient statistic of the history: the future is conditionally independent of the past given s_t. Formally, p(s_{t+1} | s_t, o_{0:t}) = p(s_{t+1} | s_t). Ideal robot states should be Markovian, structured, and low-dimensional. Raw sensor observations are typically not Markovian because partial observability means the history carries additional information.

## Key Points from Sources

- **cs4756 Lecture 03**
- **cs4756 Lecture 18**
- **scientific-computing Lecture 99**

## Related Concepts

- [[Markov Decision Process]] (part of) — The Markov assumption is what defines an MDP; without it the process is non-Markovian.
- [[State Space]] (prerequisite for) — The state must be designed to satisfy the Markov assumption (sufficient statistic).
- [[Partially Observable Markov Decision Process]] (related to) — In a POMDP the observation does not satisfy the Markov assumption; only the hidden state does.
- [[Probabilistic State Estimation]] (prerequisite for) — The HMM factorization requires the Markov assumption on the state.
- [[Filtering]] (enables) — The Markov property makes the recursive predict-update filter exact rather than approximate.
- [[Probability Transition Matrix]] (composes) — Its transition probabilities are collected into the transition matrix.
