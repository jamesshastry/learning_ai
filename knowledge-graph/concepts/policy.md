---
aliases: ["pi", "decision rule", "behavior policy", "Behavior Policy", "Exploration Strategy", "policy function", "optimal policy", "policy of action given state"]
tags: [policy, mdp, reinforcement-learning, exploration, policy-optimization]
type: concept
first_seen: cs4756/03
sources:
  - course: cs4756
    lecture: "03"
    timestamps: []
  - course: cs4756
    lecture: "07"
    timestamps: []
  - course: scientific-computing
    lecture: "100"
    timestamps: ["00:53", "01:06"]
  - course: scientific-computing
    lecture: "98"
    timestamps: ["13:04", "14:34"]
  - course: scientific-computing
    lecture: "99"
    timestamps: ["09:04", "09:34"]
---
# Policy

A policy π_e used during data collection that differs from the greedy target policy, designed to cover more of the state-action space. Common strategies: (1) ε-greedy: takes the greedy action with probability 1-ε, a random action with probability ε; (2) Softmax/Boltzmann: π_e(a|s) = exp(Q_θ(s,a)/λ) / Σ exp(Q_θ(s,a')/λ), where λ is temperature. Higher λ → more exploration; lower λ → more exploitation.

## Key Points from Sources

- **cs4756 Lecture 03**
- **cs4756 Lecture 07**
- **scientific-computing Lecture 100**
- **scientific-computing Lecture 98**
- **scientific-computing Lecture 99**

## Related Concepts

- [[Markov Decision Process]] (related to) — A policy is the agent's response to the MDP; it is not part of the MDP tuple itself.
- [[Optimal Policy]] (related to) — The optimal policy pi* maximizes expected return J(pi).
- [[Trajectory]] (enables) — A policy together with an MDP generates a distribution over trajectories.
- [[Exploration in Deep RL]] (is a) — Epsilon-greedy is the simplest and most common exploration policy
- [[Softmax Exploration]] (is a) — Softmax exploration is a differentiable alternative to epsilon-greedy
- [[Deep Q-Network]] (used in) — Q-learning collects data using an exploration policy separate from the target policy
- [[Reinforcement Learning]] (part of) — The object being optimized to maximize expected return.
- [[Value Function]] (related to) — The optimal policy is found by evaluating the value function.
- [[Agent]] (related to) — The policy is embedded into the agent to govern its actions.
- [[Cumulative Reward]] (related to) — The optimal policy is the one maximizing cumulative reward.
- [[Markov Decision Process]] (part of) — Adding a policy over actions turns the Markov model into a full MDP.
- [[Probability Transition Matrix]] (related to) — Multiplies the transition probabilities to form the action-dependent matrix P(A).
