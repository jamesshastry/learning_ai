---
aliases: ["S", "state", "state space", "Environment"]
tags: [mdp, state, sufficient-statistic, agent-environment, reinforcement-learning]
type: concept
first_seen: cs4756/03
sources:
  - course: cs4756
    lecture: "03"
    timestamps: []
  - course: scientific-computing
    lecture: "98"
    timestamps: ["01:42", "11:45"]
---
# State Space

The set S of all possible states s_t of the environment. A state is a sufficient statistic of the system to predict the future, disregarding the past. States can be discrete (e.g., board positions, slot machine faces) or continuous (e.g., robot joint angles, GPS coordinates).

## Key Points from Sources

- **cs4756 Lecture 03**
- **scientific-computing Lecture 98**

## Related Concepts

- [[Markov Decision Process]] (part of) — S is one of the four components of an MDP tuple.
- [[Markov Assumption]] (related to) — The state must satisfy the Markov assumption to be a valid MDP state.
- [[Action Space]] (related to) — Together S and A define the space over which policies and value functions are defined.
- [[Agent]] (related to) — Supplies observations to and is influenced by the agent's actions.
- [[Observation]] (composes) — The agent perceives the environment's state through observations.
