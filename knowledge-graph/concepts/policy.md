---
aliases: ["policies", "policy function", "pi", "decision rule", "behavior policy", "optimal policy", "policy of action given state"]
tags: [policy, reinforcement-learning, mdp, solution, policy-optimization]
type: concept
first_seen: cs221/05
sources:
  - course: cs221
    lecture: "05"
    timestamps: ["52:01", "52:36"]
  - course: cs221
    lecture: "07"
    timestamps: ["18:44", "19:09"]
  - course: cs224r
    lecture: "01"
    timestamps: ["33:44", "47:17", "48:10"]
  - course: cs234
    lecture: "01"
    timestamps: ["01:11:11", "01:11:29", "01:13:06"]
  - course: cs4756
    lecture: "03"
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

A function pi_theta(a | s) mapping states, observations or observation histories to actions, usually a neural network (CNN, transformer, MLP or linear) with parameters theta. It is stochastic, which supports exploration and modeling multimodal human data, so it can be viewed as a generative model over actions.

## Key Points from Sources

- **cs221 Lecture 05**
- **cs221 Lecture 07**
- **cs224r Lecture 01**
- **cs234 Lecture 01**
- **cs4756 Lecture 03**
- **scientific-computing Lecture 100**
- **scientific-computing Lecture 98**
- **scientific-computing Lecture 99**

## Related Concepts

- [[Rollout]] (enables) — A rollout applies a policy until an end state
- [[Horizontal Scaling (Best-of-N)]] (enables) — Best-of-n samples rollouts from a policy used as a prior
- [[Rollout]] (prerequisite for) — A rollout simulates a policy in an MDP
- [[Value Function]] (related to) — The value of a policy is its expected utility
- [[Reward Function]] (related to) — Optimized to maximize expected reward
- [[Expected Return]] (component of) — Enters through the trajectory distribution
- [[Markov Decision Process]] (component of) — the agent's decision rule
- [[Mars Rover MDP]] (example of) — always TryRight
- [[Markov Decision Process]] (related to) — A policy is the agent's response to the MDP; it is not part of the MDP tuple itself.
- [[Optimal Policy]] (related to) — The optimal policy pi* maximizes expected return J(pi).
- [[Trajectory]] (enables) — A policy together with an MDP generates a distribution over trajectories.
- [[Policy Improvement]] (part of) — The object being optimized to maximize expected return.
- [[Agent]] (related to) — The policy is embedded into the agent to govern its actions.
- [[Cumulative Reward]] (related to) — The optimal policy is the one maximizing cumulative reward.
- [[Markov Decision Process]] (part of) — Adding a policy over actions turns the Markov model into a full MDP.
- [[Probability Transition Matrix]] (related to) — Multiplies the transition probabilities to form the action-dependent matrix P(A).
