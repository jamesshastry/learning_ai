---
aliases: ["partial reward", "reward shaping", "shaped reward", "potential-based shaping", "auxiliary reward", "shaped reward function", "potential-based reward shaping", "sparse vs dense rewards"]
tags: [reinforcement-learning, training, rewards, variance-reduction, reward, reward-design, robot-learning, shaping, rl, technique, model-based, theory]
type: concept
first_seen: cmu-agents-f26/11
sources:
  - course: cmu-agents-f26
    lecture: "11"
    timestamps: ["56:08", "56:55", "57:50"]
  - course: cs312
    lecture: "19"
    timestamps: []
  - course: cs4756
    lecture: "03"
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

- **cmu-agents-f26 Lecture 11**
- **cs312 Lecture 19**
- **cs4756 Lecture 03**
- **cs4756 Lecture 13**
- **cs4756 Lecture 20**

## Related Concepts

- [[Reward Hacking]] (related to) — The model may chase the bonus at the cost of the main goal.
- [[Proxy Reward]] (enables) — Shaped terms become the proxy
- [[Reward Function]] (related to) — Reward shaping produces the R component of an MDP.
- [[Sparse Reward]] (contrasts with) — Shaping is used to create dense rewards that supplement or replace sparse rewards.
- [[Potential-Based Reward Shaping]] (related to) — Potential-based form guarantees optimal policy is preserved
- [[Sparse Reward]] (related to) — Shaping is often used to densify sparse rewards
- [[Multi-Stage Reward]] (related to) — Multi-stage rewards are a form of reward shaping for sequential tasks
- [[Model Predictive Control]] (related to) — Both belong to the model-based decision making module
- [[Markov Decision Process]] (related to) — Shaping augments the reward function R of the MDP without changing the optimal policy
