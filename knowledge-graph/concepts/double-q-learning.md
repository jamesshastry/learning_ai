---
aliases: ["Double DQN", "double DQN", "double Q-network"]
tags: [reinforcement-learning, stability, deep-rl, bias, q-learning, off-policy]
type: concept
first_seen: cs224r/06
sources:
  - course: cs224r
    lecture: "06"
    timestamps: ["49:53", "52:11"]
  - course: cs224r
    lecture: "T1"
    timestamps: ["48:30", "49:07", "49:26"]
  - course: cs234
    lecture: "04"
    timestamps: ["01:17:04"]
  - course: cs4756
    lecture: "10"
    timestamps: []
---
# Double Q-Learning

A technique to reduce overestimation bias in Q-learning by maintaining two separate Q-networks and decoupling action selection from action evaluation. One network selects the greedy action (argmax) and the other evaluates its value. This prevents the same network's noise from being amplified by the max operator. In the deep version (Hasselt et al., 2015), a primary network selects the action and a target network evaluates it: Q*(s,a) ≈ r + γ Q_θ'(s', argmax_a' Q_θ(s',a')).

## Key Points from Sources

- **cs224r Lecture 06**
- **cs224r Lecture T1**
- **cs234 Lecture 04**
- **cs4756 Lecture 10**

## Related Concepts

- [[Overestimation Bias]] (contrasts with) — Mitigates the bias caused by the shared max
- [[Deep Q-Network]] (related to) — Improvement on DQN
- [[Target Network]] (used with) — Double Q-learning is typically combined with a target network for stability
- [[Overestimation Bias]] (addresses) — Decoupling selection and evaluation reduces positive bias from the max operator
