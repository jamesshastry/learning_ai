---
aliases: ["dynamics function", "environment dynamics"]
tags: [reinforcement-learning, formalism]
type: concept
first_seen: cs224r/01
sources:
  - course: cs224r
    lecture: "01"
    timestamps: ["21:19", "41:20", "50:32"]
---
# Transition Dynamics

The distribution p(s_{t+1} | s_t, a_t) describing how the world changes in response to the agent's action. It is stochastic and unknown to the agent. It is one of two sources of randomness in the sum of rewards, and model-based methods later learn it.

## Key Points from Sources

- **cs224r Lecture 01**

## Related Concepts

- [[Markov Assumption]] (related to) — Depends only on the current state and action
- [[Model-Based Reinforcement Learning]] (prerequisite for) — Model-based methods learn it
