---
aliases: ["Policy Evaluation in MDPs", "Policy Prediction", "Model-Free Policy Evaluation", "Iterative Policy Evaluation", "policy check", "customer policy"]
tags: [mdp, algorithm, reinforcement-learning, value-estimation, policy-evaluation, dynamic-programming, prediction, policy-enforcement, governance, agent-security]
type: concept
first_seen: cs221/07
sources:
  - course: cs221
    lecture: "07"
    timestamps: ["54:50", "1:01:03", "1:08:11"]
  - course: cs221
    lecture: "10"
    timestamps: ["19:51"]
  - course: cs224r
    lecture: "04"
    timestamps: ["04:03", "01:03:13"]
  - course: cs224r
    lecture: "06"
    timestamps: ["17:22"]
  - course: cs234
    lecture: "02"
    timestamps: ["17:20", "17:57", "56:04"]
  - course: cs234
    lecture: "03"
    timestamps: ["10:24", "12:09"]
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

- **cs221 Lecture 07**
- **cs221 Lecture 10**
- **cs224r Lecture 04**
- **cs224r Lecture 06**
- **cs234 Lecture 02**
- **cs234 Lecture 03**
- **cs4756 Lecture 06**
- **agentic-ai-summit-2026 Lecture 49**

## Related Concepts

- [[Bootstrapping in RL]] (uses) — Each iteration builds new values from old ones
- [[Convergence Tolerance]] (uses) — Stops when the max change is below tolerance
- [[Value Iteration]] (prerequisite for) — Value iteration changes only the action choice
- [[Game Evaluation]] (related to) — Game evaluation is the game-language version
- [[Value Function]] (uses) — The quantity being fit is V^pi
- [[Actor-Critic]] (component of) — The critic step of the algorithm
- [[Bellman Equation]] (uses) — The Bellman equation provides the regression targets
- [[Fixed Point]] (uses) — Evaluation is the fixed point of B^pi
- [[Policy Iteration]] (component of) — First step of each policy iteration round
- [[Monte Carlo Policy Evaluation]] (related to) — Simulation is the model-free alternative
- [[Temporal Difference Learning]] (related to) — Another, with bootstrapping
- [[Bellman Backup Operator]] (uses) — DP evaluation applies the backup for a fixed policy
- [[Bellman Equation]] (related to) — Policy evaluation iterates the Bellman consistency equation to fixed point
- [[Policy Iteration]] (part of) — Policy evaluation is the first phase of each Policy Iteration outer loop
- [[Value Iteration]] (related to) — Policy evaluation uses E_{a~pi} where value iteration uses max_a
- [[Just-for-Task Runtime Access]] (component of) — Second narrowing stage in the access funnel.
