---
aliases: ["LLM in a loop calling tools"]
tags: [agents, architecture, foundations, tool-calling]
type: concept
first_seen: cs329z/01
sources:
  - course: cs329z
    lecture: "01"
    timestamps: ["10:20", "27:49", "38:58"]
  - course: own-your-intelligence-2026
    lecture: "02"
    timestamps: ["02:43"]
---
# Core Agent Loop

The cycle at the heart of an agent: observe the environment, reason about what to do, take an action, and observe the result before reasoning again. The lecture traces it from the Sutton and Barto RL agent-environment loop to LLM agents, where the LLM reasons, remembers and uses tools in a loop.

## Key Points from Sources

- **cs329z Lecture 01**
- **own-your-intelligence-2026 Lecture 02**

## Related Concepts

- [[ReAct]] (example of) — ReAct is the LLM instantiation of the loop
- [[Anatomy of an Agent]] (uses) — The loop runs over the five components
- [[Middleware]] (extended by) — advanced harnesses run this same loop with machinery layered in
