---
aliases: ["PI"]
tags: [algorithm, dynamic-programming, reinforcement-learning]
type: concept
first_seen: cs4756/06
sources:
  - course: cs4756
    lecture: "06"
    timestamps: []
---
# Policy Iteration

A dynamic programming algorithm that alternates between Policy Evaluation (compute V^pi for the current policy) and Policy Improvement (greedify the policy with respect to V^pi) until the policy stabilizes. PI tracks both the policy and the value function and typically converges in fewer outer iterations than Value Iteration, though each outer iteration is more expensive (requires solving policy evaluation to convergence).

## Key Points from Sources

- **cs4756 Lecture 06**

## Related Concepts

- [[Policy Evaluation]] (related to) — Policy evaluation is the first phase of each PI iteration
- [[Policy Improvement]] (related to) — Policy improvement is the second phase of each PI iteration
- [[Value Iteration and Policy Iteration]] (related to) — VI tracks only values; PI tracks both; PI often needs fewer outer iterations
