---
aliases: ["greedy policy improvement", "Policy Greedy Improvement", "policy improvement", "optimal policy search", "Policy Optimization"]
tags: [mdp, reinforcement-learning, games, algorithm, dynamic-programming, policy-optimization]
type: concept
first_seen: cs221/08
sources:
  - course: cs221
    lecture: "08"
    timestamps: ["01:05:04", "01:05:25"]
  - course: cs221
    lecture: "11"
    timestamps: ["07:19", "11:50"]
  - course: cs224r
    lecture: "06"
    timestamps: ["12:21", "13:02", "17:44"]
  - course: cs4756
    lecture: "06"
    timestamps: []
  - course: scientific-computing
    lecture: "100"
    timestamps: ["00:09", "03:02"]
---
# Policy Improvement

The second phase of Policy Iteration: given the current value function V^pi, update the policy greedily by pi(s) = argmax_a[R(s,a) + gamma * E_{s'~P(·|s,a)}[V^pi(s')]]. This monotonically improves (or maintains) the policy at every state, and the process converges when no state can be improved.

## Key Points from Sources

- **cs221 Lecture 08**
- **cs221 Lecture 11**
- **cs224r Lecture 06**
- **cs4756 Lecture 06**
- **scientific-computing Lecture 100**

## Related Concepts

- [[Model-Free Monte Carlo]] (related to) — Q_pi estimates enable the improvement step
- [[Self-Play]] (related to) — Agent uses argmax and opponent uses argmin of the same V
- [[Temporal Difference Learning]] (related to) — Policy is read out from the learned V
- [[Policy Iteration]] (component of) — Second step of policy iteration
- [[Policy Iteration]] (part of) — Policy improvement is the second phase of each Policy Iteration outer loop
- [[Policy Evaluation]] (related to) — Improvement requires V^pi computed by policy evaluation in the prior phase
- [[Value Iteration]] (related to) — VI implicitly performs improvement at every update via the max operator
- [[Policy]] (related to) — Takes a policy and searches for a better-performing policy.
- [[Expected Return]] (related to) — The quantity that policy optimization seeks to maximize.
