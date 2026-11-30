---
aliases: ["LangGraph framework"]
tags: [frameworks, workflows, orchestration]
type: concept
first_seen: cs329z/05
sources:
  - course: cs329z
    lecture: "05"
    timestamps: ["42:21", "42:33", "51:25", "54:46"]
---
# LangGraph

A framework that models a workflow as a graph over a shared state. Nodes are functions that read and write state, edges define control flow, and some edges are conditional to allow branching. A built-in create_agent helper provides the LLM-tools loop, and graphs support retries, observability and distribution of nodes across machines.

## Key Points from Sources

- **cs329z Lecture 05**

## Related Concepts

- [[Conditional Edge]] (composes) — Branching is expressed with conditional edges
- [[Compound AI Systems]] (example of) — Used to build workflows with program-defined control flow
- [[DSPy]] (related to) — Can compose with DSPy by using a DSPy call as a node
