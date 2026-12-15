---
aliases: ["LangGraph framework"]
tags: [frameworks, workflows, orchestration]
type: concept
first_seen: cmu-agents-f26/15
sources:
  - course: cmu-agents-f26
    lecture: "15"
    timestamps: ["08:38", "11:23"]
  - course: cs329z
    lecture: "05"
    timestamps: ["42:21", "42:33", "51:25", "54:46"]
---
# LangGraph

A framework that models a workflow as a graph over a shared state. Nodes are functions that read and write state, edges define control flow, and some edges are conditional to allow branching. A built-in create_agent helper provides the LLM-tools loop, and graphs support retries, observability and distribution of nodes across machines.

## Key Points from Sources

- **cmu-agents-f26 Lecture 15**
- **cs329z Lecture 05**

## Related Concepts

- [[Workflow Orchestration]] (related to) — It is the lecture's worked example of an orchestration framework.
- [[Conditional Edge]] (composes) — Branching is expressed with conditional edges
- [[Compound AI Systems]] (example of) — Used to build workflows with program-defined control flow
- [[DSPy]] (related to) — Can compose with DSPy by using a DSPy call as a node
