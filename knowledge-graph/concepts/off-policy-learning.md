---
aliases: ["Off-Policy RL", "Off-Policy Learner"]
tags: [reinforcement-learning, theory]
type: concept
first_seen: cs4756/07
sources:
  - course: cs4756
    lecture: "07"
    timestamps: []
---
# Off-Policy Learning

A reinforcement learning paradigm where the agent learns the optimal policy independently of the data-collection (behavior) policy. Contrast with on-policy learning, which estimates the value of the policy currently being executed. Q-learning and FQI are off-policy because the Bellman target max_{a'} Q(s', a') evaluates the greedy optimal action regardless of how s' was reached.

## Key Points from Sources

- **cs4756 Lecture 07**

## Related Concepts

- [[Q-Learning]] (related to) — Q-learning is the canonical off-policy RL algorithm
- [[Replay Buffer]] (enables) — Off-policy learning allows storing and reusing transitions from any policy
- [[On-Policy Learning]] (contrasts with) — On-policy methods (e.g., SARSA) can only use data from the current policy
