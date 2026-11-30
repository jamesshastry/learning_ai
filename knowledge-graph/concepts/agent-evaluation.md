---
aliases: ["agent failure analysis", "ReAct loop debugging", "agent evals"]
tags: [agents, evaluation, tool-calling, context-engineering, training, agent-evaluation, methodology]
type: concept
first_seen: cme295/07
sources:
  - course: cme295
    lecture: "07"
    timestamps: ["53:50", "56:00", "01:03:53", "01:06:44", "01:10:04"]
  - course: cmu-agents-f26
    lecture: "01"
    timestamps: ["17:19", "55:31", "58:45"]
  - course: cs329z
    lecture: "10"
    timestamps: ["26:01", "27:36", "56:30"]
---
# Agent Evaluation

Diagnosing agent quality by inspecting each ReAct step: tool-call prediction (no call, hallucinated tool, wrong tool, wrong arguments), tool execution (errors, empty returns), and final response synthesis (bloated or unintelligible tool output). The common causes are a weak model, a polluted context window, and poor tool/API design. Each has a matching remedy such as retraining or re-prompting the tool router, renaming tools, or trimming outputs.

## Key Points from Sources

- **cme295 Lecture 07**
- **cmu-agents-f26 Lecture 01**
- **cs329z Lecture 10**

## Related Concepts

- [[ReAct]] (uses) — Failures are localized to the observe/plan/act steps
- [[Context Engineering]] (related to) — Trimming tool output and managing context fixes many failures
- [[AI Task Time Horizon]] (related to) — Aggregate proxy for how well ReAct loops perform over long tasks
- [[Perception-Action Loop]] (related to) — Evaluation scores the outcome or trajectory produced by the loop.
- [[Harbor]] (uses)
- [[Verifier]] (composes)
