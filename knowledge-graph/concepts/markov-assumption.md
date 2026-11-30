---
aliases: ["Markov property", "Markov Property", "Markov Condition", "Markovian state", "sufficient statistic"]
tags: [reinforcement-learning, formalism, mdp, state-representation, probability, sufficient-statistic, markov, state-estimation, sequential-decision-making]
type: concept
first_seen: cs224r/01
sources:
  - course: cs224r
    lecture: "01"
    timestamps: ["21:38", "22:14", "23:36"]
  - course: cs234
    lecture: "01"
    timestamps: ["01:00:30", "01:01:06", "01:02:25"]
  - course: cs4756
    lecture: "03"
    timestamps: []
  - course: cs4756
    lecture: "18"
    timestamps: []
---
# Markov Assumption

A state s_t satisfies the Markov property if it is a sufficient statistic of the history: the future is conditionally independent of the past given s_t. Formally, p(s_{t+1} | s_t, o_{0:t}) = p(s_{t+1} | s_t). Ideal robot states should be Markovian, structured, and low-dimensional. Raw sensor observations are typically not Markovian because partial observability means the history carries additional information.

## Key Points from Sources

- **cs224r Lecture 01**
- **cs234 Lecture 01**
- **cs4756 Lecture 03**
- **cs4756 Lecture 18**

## Related Concepts

- [[Transition Dynamics]] (related to) — Describes the structure of the dynamics
- [[Markov Decision Process]] (prerequisite for) — MDPs assume it
- [[Partially Observable Markov Decision Process]] (contrasts with) — relaxes Markov observability
- [[Markov Decision Process]] (part of) — The Markov assumption is what defines an MDP; without it the process is non-Markovian.
- [[State Space]] (prerequisite for) — The state must be designed to satisfy the Markov assumption (sufficient statistic).
- [[Partially Observable Markov Decision Process]] (related to) — In a POMDP the observation does not satisfy the Markov assumption; only the hidden state does.
- [[Probabilistic State Estimation]] (prerequisite for) — The HMM factorization requires the Markov assumption on the state.
- [[Filtering]] (enables) — The Markov property makes the recursive predict-update filter exact rather than approximate.
