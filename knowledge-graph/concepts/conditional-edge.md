---
aliases: ["conditional edges"]
tags: [langgraph, control-flow, workflows]
type: concept
first_seen: cs329z/05
sources:
  - course: cs329z
    lecture: "05"
    timestamps: ["43:15", "47:47", "49:07"]
---
# Conditional Edge

A LangGraph edge whose destination is chosen at run time by a routing function that takes the state and returns the name of the next node. In the demo it routed to the pick-emoji node if an event name, date and start time were extracted and straight to the end otherwise.

## Key Points from Sources

- **cs329z Lecture 05**

## Related Concepts

- [[LangGraph]] (component of) — Enables branching workflows
