---
aliases: ["Reasoning WithOut Observation"]
tags: [agents, planning, workflows]
type: concept
first_seen: cs329z/06
sources:
  - course: cs329z
    lecture: "06"
    timestamps: ["49:12", "50:43", "51:58"]
---
# ReWOO

A plan-then-execute pattern where the model generates the whole tool-call plan up front, with the outputs of earlier steps referenced as inputs of later ones. A worker executes the graph with no LLM in the loop and a final call produces the answer. It used fewer tokens and gained accuracy over ReAct, effectively turning agent execution back into a workflow.

## Key Points from Sources

- **cs329z Lecture 06**

## Related Concepts

- [[ReAct]] (contrasts with) — ReAct interleaves observations, ReWOO does not
- [[LLM Compiler]] (related to) — LLMCompiler adds parallel execution and replanning
