---
aliases: ["MPC", "receding horizon control", "Receding Horizon Control", "cross-entropy method", "CEM"]
tags: [algorithm, model-based, control, model-predictive-control, planning, model-based-rl, decision-making]
type: concept
first_seen: cs4756/01
sources:
  - course: cs4756
    lecture: "01"
    timestamps: []
  - course: cs4756
    lecture: "11"
    timestamps: []
  - course: cs4756
    lecture: "20"
    timestamps: []
---
# Model Predictive Control

A model-based control strategy that repeatedly plans over a planning horizon H_p using a dynamics model and executes over a control horizon H_c, with H_c ≤ H_p ≤ T. It maximizes expected reward over the horizon, replanning at each step. Closed-loop control replans using environment feedback (N times); open-loop plans once at t=0. Cross-Entropy Optimization solves the inner action-sequence optimization: sample N sequences from a distribution, evaluate returns via the model, keep the top M elites, and refit the sampling distribution (usually K ≤ 3 iterations suffice).

## Key Points from Sources

- **cs4756 Lecture 01**
- **cs4756 Lecture 11**
- **cs4756 Lecture 20**

## Related Concepts

- [[Reinforcement Learning]] (related to) — MPC is a model-based approach to the same sequential decision making problem as RL
- [[Dynamics Learning]] (prerequisite for) — MPC requires a dynamics model, which dynamics learning provides
- [[Trajectory Optimization]] (part of) — MPC applies trajectory optimization repeatedly in a receding-horizon loop, solving a new optimization at each step.
- [[Planning Horizon]] (has component) — H_p is the key design parameter of MPC — it governs the lookahead window and the greediness-uncertainty tradeoff.
- [[Control Horizon]] (has component) — H_c determines how many planned actions are executed before the next re-planning cycle.
- [[Cross-Entropy Method]] (enables) — CEM is the standard efficient optimizer used inside MPC's planning step to search the action space.
- [[Markov Decision Process]] (related to) — MPC plans over the transition model of an MDP
- [[Reward Shaping]] (related to) — Both are model-based-module techniques for shaping robot behavior
