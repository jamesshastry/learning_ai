---
aliases: ["State-Action-Reward-State-Action"]
tags: [reinforcement-learning, on-policy, value-based, td-control]
type: concept
first_seen: cs221/08
sources:
  - course: cs221
    lecture: "08"
    timestamps: ["01:09:14", "01:09:52", "01:10:35"]
  - course: cs221
    lecture: "09"
    timestamps: ["12:40", "14:02"]
  - course: cs221
    lecture: "11"
    timestamps: ["04:11", "05:00"]
  - course: cs234
    lecture: "04"
    timestamps: ["36:44", "38:51"]
---
# SARSA

On-policy TD control named for the tuple (s, a, r, s', a'). It updates Q(s,a) toward r + gamma Q(s',a') using the action actually taken next, then improves the epsilon-greedy policy. For finite MDPs it converges to Q star under GLIE and Robbins-Monro step sizes.

## Key Points from Sources

- **cs221 Lecture 08**
- **cs221 Lecture 09**
- **cs221 Lecture 11**
- **cs234 Lecture 04**

## Related Concepts

- [[Bootstrapping in RL]] (uses) — Target uses the current Q estimate
- [[Q-Learning]] (contrasts with) — Differs only in the next action used in the target
- [[Temporal Difference Learning]] (prerequisite for) — TD learning is the V-function analogue
- [[On-Policy Learning]] (example of) — Estimates the Q-values of the current policy
- [[On-Policy vs Off-Policy]] (example of) — On-policy, estimates the acting policy
- [[Learning Rate Convergence Conditions]] (uses) — Needs Robbins-Monro step sizes
