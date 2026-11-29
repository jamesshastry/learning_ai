---
aliases: ["independent evaluator", "plan validator"]
tags: [ai-safety, policy-compliance, multi-agent-systems]
type: concept
first_seen: agentic-ai-summit-2026/42
sources:
  - course: agentic-ai-summit-2026
    lecture: "42"
    timestamps: ["05:07"]
---
# Evaluator Agent

A completely independent agent in MACAW that validates a proposed plan using a very simple world model, judging whether executing it fits Capital One policies and is safe, and kicking it back to the planner or the understanding agent when it does not.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 42**

## Related Concepts

- [[MACAW]] (component of) — One of MACAW's four agent classes and its main control surface.
- [[Non-Deterministic Agent Systems]] (enabled by) — An independent policy check is what makes a non-deterministic system deployable in a bank.
