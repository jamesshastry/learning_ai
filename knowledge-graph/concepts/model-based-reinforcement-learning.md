---
aliases: ["Model-Based RL", "model-based value iteration", "model-based RL", "MBRL"]
tags: [training, architecture, reinforcement-learning, model-based, model-based-rl, planning, dynamics]
type: concept
first_seen: cs153/15
sources:
  - course: cs153
    lecture: "15"
    timestamps: ["30:53", "31:29", "31:31"]
  - course: cs221
    lecture: "08"
    timestamps: ["25:46", "43:45", "01:02:40"]
  - course: cs224r
    lecture: "11"
    timestamps: ["04:47", "05:51", "08:41"]
  - course: cs224r
    lecture: "12"
    timestamps: ["16:15", "19:02", "21:32"]
  - course: cs4756
    lecture: "11"
    timestamps: []
---
# Model-Based Reinforcement Learning

RL that learns a predictive model of the environment (a "simulator" of s_{t+1} given s_t, a_t, plus a reward model if needed) and uses it to choose actions via planning or to generate data. It can be layered on any family of RL methods. Its appeal is data efficiency and task-agnostic reuse of the model, while its weaknesses are model error and compute.

## Key Points from Sources

- **cs153 Lecture 15**
- **cs221 Lecture 08**
- **cs224r Lecture 11**
- **cs224r Lecture 12**
- **cs4756 Lecture 11**

## Related Concepts

- [[Reinforcement Learning]] (example of) — It is the form of reinforcement learning the team focuses on here.
- [[Sample Efficiency]] (enables) — A model of the system helps the team learn from few experiments.
- [[Estimated MDP]] (uses) — Builds it from counts
- [[Value Iteration]] (uses) — Plans in the estimated MDP
- [[Model-Free Monte Carlo]] (contrasts with) — Model-free skips estimating T and R
- [[Dynamics Model]] (uses) — The learned simulator at the center of the method
- [[Model-Based Planning]] (uses) — First of the two ways to use the model
- [[Model-Based Policy Optimization]] (related to) — One way to use the learned model
- [[Inverse Dynamics Model]] (related to) — Other kinds of models that can be learned
- [[Trajectory Optimization]] (enables) — The dynamics model is the engine that makes trajectory optimization possible — it allows simulating the future without real interaction.
- [[Model Predictive Control]] (enables) — MPC is the dominant algorithmic framework for applying MBRL at each time step online.
