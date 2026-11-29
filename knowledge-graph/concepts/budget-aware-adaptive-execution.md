---
aliases: ["adaptive execution policy", "learned execution policy"]
tags: [adaptive-agents, agent-execution, resource-allocation]
type: concept
first_seen: agentic-ai-summit-2026/105
sources:
  - course: agentic-ai-summit-2026
    lecture: "105"
    timestamps: ["01:39", "02:12"]
---
# Budget-Aware Adaptive Execution

An agent design in which the execution policy — which next action to take from a context (retrieve, call a tool, verify, update memory) — is learned rather than fixed by a prompt or local heuristic, and is optimized to make the best use of a bounded computational budget.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 105**

## Related Concepts

- [[Constrained Markov Decision Process]] (enabled by) — the talk formulates budget-aware execution as a constrained MDP
- [[Computational Budget]] (component of) — the budget is the binding constraint the policy must respect
- [[Scalar Reward Model]] (contrasts with) — learned adaptive policies outperformed the commonly used scalar reward baseline
