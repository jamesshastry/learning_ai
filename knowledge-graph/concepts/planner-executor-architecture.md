---
aliases: ["plan-and-execute"]
tags: [agents, planning, architecture]
type: concept
first_seen: cmu-agents-f26/05
sources:
  - course: cmu-agents-f26
    lecture: "05"
    timestamps: ["36:00", "40:01"]
  - course: cs329a
    lecture: "05"
    timestamps: ["26:09", "32:29", "47:29"]
---
# Planner-Executor Architecture

A structure where a planner produces a set of plans and executors carry them out, possibly in parallel and possibly with tools like a calculator or Python. In SPRINT, planning and execution rounds interleave, with outputs returned to the context before the next plan.

## Key Points from Sources

- **cmu-agents-f26 Lecture 05**
- **cs329a Lecture 05**

## Related Concepts

- [[Adaptive Replanning]] (enables) — Execution feedback can be routed back to the planner for revision.
- [[SPRINT]] (component of) — Core structure of its trace format
