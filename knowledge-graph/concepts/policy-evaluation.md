---
aliases: ["Iterative Policy Evaluation", "policy check", "customer policy"]
tags: [algorithm, dynamic-programming, reinforcement-learning, policy-enforcement, governance, agent-security]
type: concept
first_seen: cs4756/06
sources:
  - course: cs4756
    lecture: "06"
    timestamps: []
  - course: agentic-ai-summit-2026
    lecture: "49"
    timestamps: ["02:55", "03:09", "03:51"]
---
# Policy Evaluation

A dynamic programming subroutine that computes V^pi for a fixed policy pi by iterating the Bellman consistency operator: V_{i+1}(s) = E_{a~pi}[R(s,a) + gamma * E_{s'~P(·|s,a)}[V_i(s')]]. It is the inner loop of Policy Iteration and the key contrast with Value Iteration, which uses max instead of expectation.

## Key Points from Sources

- **cs4756 Lecture 06**
- **agentic-ai-summit-2026 Lecture 49**

## Related Concepts

- [[Bellman Equation]] (related to) — Policy evaluation iterates the Bellman consistency equation to fixed point
- [[Policy Iteration]] (part of) — Policy evaluation is the first phase of each Policy Iteration outer loop
- [[Value Iteration and Policy Iteration]] (related to) — Policy evaluation uses E_{a~pi} where value iteration uses max_a
- [[Just-for-Task Runtime Access]] (component of) — Second narrowing stage in the access funnel.
