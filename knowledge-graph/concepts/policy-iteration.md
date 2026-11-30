---
aliases: ["PI"]
tags: [reinforcement-learning, value-based, planning, dynamic-programming, algorithm]
type: concept
first_seen: cs224r/06
sources:
  - course: cs224r
    lecture: "06"
    timestamps: ["13:33", "17:51"]
  - course: cs234
    lecture: "02"
    timestamps: ["23:56", "44:21"]
  - course: cs4756
    lecture: "06"
    timestamps: []
---
# Policy Iteration

A dynamic programming algorithm that alternates between Policy Evaluation (compute V^pi for the current policy) and Policy Improvement (greedify the policy with respect to V^pi) until the policy stabilizes. PI tracks both the policy and the value function and typically converges in fewer outer iterations than Value Iteration, though each outer iteration is more expensive (requires solving policy evaluation to convergence).

## Key Points from Sources

- **cs224r Lecture 06**
- **cs234 Lecture 02**
- **cs4756 Lecture 06**

## Related Concepts

- [[Policy Evaluation]] (composes) — First step of the loop
- [[Policy Improvement]] (composes) — Second step of the loop
- [[Monotonic Policy Improvement]] (uses) — The guarantee that makes it converge
- [[Value Iteration]] (contrasts with) — Policy iteration holds a full-horizon value of a policy; value iteration holds optimal short-horizon value
- [[Policy Evaluation]] (uses) — Evaluate then improve
- [[Policy Evaluation]] (related to) — Policy evaluation is the first phase of each PI iteration
- [[Policy Improvement]] (related to) — Policy improvement is the second phase of each PI iteration
- [[Value Iteration]] (related to) — VI tracks only values; PI tracks both; PI often needs fewer outer iterations
