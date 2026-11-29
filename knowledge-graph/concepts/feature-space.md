---
aliases: ["S", "state", "outcome space", "feature vector", "state space"]
tags: [mdp, state, sufficient-statistic, probability, sample-space, feature-space, machine-learning, agent-environment, reinforcement-learning]
type: concept
first_seen: cs4756/03
sources:
  - course: cs4756
    lecture: "03"
    timestamps: []
  - course: scientific-computing
    lecture: "64"
    timestamps: ["00:51", "02:38"]
  - course: scientific-computing
    lecture: "93"
    timestamps: ["09:09", "19:43", "25:32"]
  - course: scientific-computing
    lecture: "98"
    timestamps: ["01:42", "11:45"]
---
# Feature Space

The set S of all possible states s_t of the environment. A state is a sufficient statistic of the system to predict the future, disregarding the past. States can be discrete (e.g., board positions, slot machine faces) or continuous (e.g., robot joint angles, GPS coordinates).

## Key Points from Sources

- **cs4756 Lecture 03**
- **scientific-computing Lecture 64**
- **scientific-computing Lecture 93**
- **scientific-computing Lecture 98**

## Related Concepts

- [[Markov Decision Process]] (part of) — S is one of the four components of an MDP tuple.
- [[Markov Assumption]] (related to) — The state must satisfy the Markov assumption to be a valid MDP state.
- [[Action Space]] (related to) — Together S and A define the space over which policies and value functions are defined.
- [[Event]] (composes) — Events are subsets that live inside the sample space.
- [[Classification]] (prerequisite for) — Similarity and separability in feature space determine classification difficulty.
- [[Agent]] (related to) — Supplies observations to and is influenced by the agent's actions.
- [[Observation]] (composes) — The agent perceives the environment's state through observations.
