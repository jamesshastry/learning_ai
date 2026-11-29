---
aliases: ["QT-Opt Algorithm"]
tags: [reinforcement-learning, robotics, landmark]
type: concept
first_seen: cs4756/07
sources:
  - course: cs4756
    lecture: "07"
    timestamps: []
---
# QT-Opt

A scalable deep Q-learning system for vision-based robotic manipulation (Kalashnikov et al., Google, 2018). Uses: (1) image observations (472×472), (2) self-supervised binary grasp reward, (3) cross-entropy method (CEM) for continuous action maximization, (4) mixed off-policy (580K historical grasps) and on-policy (7 live robots) replay buffers, (5) a separate Bellman Updater computing target Q-values Q_T. Demonstrated robust failure recovery and long-horizon manipulation.

## Key Points from Sources

- **cs4756 Lecture 07**

## Related Concepts

- [[Deep Q-Network]] (is a) — QT-Opt is Q-learning scaled to robot manipulation with continuous actions
- [[Cross-Entropy Method]] (uses) — CEM is used for policy extraction in the continuous action space
- [[On-Policy Learning]] (uses) — QT-Opt mixes off-policy historical data with on-policy robot data
