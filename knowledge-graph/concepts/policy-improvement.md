---
aliases: ["Policy Greedy Improvement"]
tags: [algorithm, dynamic-programming, reinforcement-learning]
type: concept
first_seen: cs4756/06
sources:
  - course: cs4756
    lecture: "06"
    timestamps: []
---
# Policy Improvement

The second phase of Policy Iteration: given the current value function V^pi, update the policy greedily by pi(s) = argmax_a[R(s,a) + gamma * E_{s'~P(·|s,a)}[V^pi(s')]]. This monotonically improves (or maintains) the policy at every state, and the process converges when no state can be improved.

## Key Points from Sources

- **cs4756 Lecture 06**

## Related Concepts

- [[Policy Iteration]] (part of) — Policy improvement is the second phase of each Policy Iteration outer loop
- [[Policy Evaluation]] (related to) — Improvement requires V^pi computed by policy evaluation in the prior phase
- [[Value Iteration and Policy Iteration]] (related to) — VI implicitly performs improvement at every update via the max operator
