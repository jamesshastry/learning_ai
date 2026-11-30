---
aliases: ["shaped reward", "potential-based shaping", "distance reward", "auxiliary reward", "shaped reward function", "potential-based reward shaping", "sparse vs dense rewards", "Dense Reward"]
tags: [reward, reward-design, robot-learning, dense, rl, shaping, technique, model-based, theory]
type: concept
first_seen: cs4756/03
sources:
  - course: cs4756
    lecture: "03"
    timestamps: []
  - course: cs4756
    lecture: "13"
    timestamps: []
  - course: cs4756
    lecture: "13"
    timestamps: []
  - course: cs4756
    lecture: "20"
    timestamps: []
---
# Reward Shaping

Modifying the reward to speed learning: R'(s,a,s') = R(s,a,s') + F(s,a,s'), trading off sparse (informative but hard) vs dense (easier but risky) rewards. Potential-based reward shaping (Ng, Harada, Russell 1999) is the only shaping form guaranteed to preserve the optimal policy π*: F(s,a,s') = γ Φ(s') − Φ(s), where Φ(s) is a potential function (e.g., a gravity-style potential Φ(s) = 1/‖g − s‖²).

## Key Points from Sources

- **cs4756 Lecture 03**
- **cs4756 Lecture 13**
- **cs4756 Lecture 13**
- **cs4756 Lecture 20**

## Related Concepts

- [[Reward Function]] (related to) — Reward shaping produces the R component of an MDP.
- [[Sparse Reward]] (contrasts with) — Shaping is used to create dense rewards that supplement or replace sparse rewards.
- [[Potential-Based Reward Shaping]] (related to) — Distance improvement d(s,g)-d(s',g) is a potential-based shaping function
- [[Sparse Reward]] (related to) — Shaping is often used to densify sparse rewards
- [[Multi-Stage Reward]] (related to) — Multi-stage rewards are a form of reward shaping for sequential tasks
- [[Model Predictive Control]] (related to) — Both belong to the model-based decision making module
- [[Markov Decision Process]] (related to) — Shaping augments the reward function R of the MDP without changing the optimal policy
