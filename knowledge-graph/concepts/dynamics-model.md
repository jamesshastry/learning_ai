---
aliases: ["transition model", "transition probability", "transition function", "dynamics model", "P", "forward model", "learned dynamics"]
tags: [model-based, supervised-learning, mdp, dynamics, stochastic, deterministic, model-based-rl, function-approximation]
type: concept
first_seen: cs224r/11
sources:
  - course: cs224r
    lecture: "11"
    timestamps: ["09:25", "13:37", "19:26"]
  - course: cs4756
    lecture: "03"
    timestamps: []
  - course: cs4756
    lecture: "12"
    timestamps: []
---
# Dynamics Model

A conditional probability distribution P(s' | s, a) specifying the probability of transitioning to state s' given current state s and action a. Can be deterministic (s' = P(s, a), one outcome) or stochastic (s' ~ P(s, a), distribution over outcomes). Sources of stochasticity include motor undershoot/overshoot, sensor noise, and physical uncertainty. The initial state distribution rho(s_0) = P(s_0) specifies how episodes begin.

## Key Points from Sources

- **cs224r Lecture 11**
- **cs4756 Lecture 03**
- **cs4756 Lecture 12**

## Related Concepts

- [[Model-Based Reinforcement Learning]] (component of) — Core learned component
- [[Latent Dynamics Model]] (related to) — Variant modeling in an encoded space instead of raw observations
- [[Markov Decision Process]] (part of) — P is one of the four components of an MDP tuple.
- [[Trajectory]] (enables) — The transition model governs how states evolve along a trajectory.
- [[Markov Assumption]] (related to) — The transition model is Markovian — it only conditions on the current (s, a) pair.
- [[Model-Based Reinforcement Learning]] (part of) — The learned dynamics model is the core component of model-based RL
- [[Residual Dynamics Model]] (related to) — Residual formulation improves conditioning of regression targets
- [[Compounding Error]] (enables) — Imperfect dynamics models lead to compounding error in rollouts
