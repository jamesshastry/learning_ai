---
aliases: []
tags: [reward, process-supervision]
type: concept
first_seen: cs329a/05
sources:
  - course: cs329a
    lecture: "05"
    timestamps: ["56:38", "1:02:59"]
---
# Step-Level Process Reward

A reward assigned to each action in a multi-step trajectory by a prompted LLM judge, based on the prior context and the action. It judges query quality rather than tool output, so it provides process feedback rather than only a final-answer signal.

## Key Points from Sources

- **cs329a Lecture 05**

## Related Concepts

- [[Process Reward Model]] (related to) — Process-level supervision, but with a prompted judge rather than a trained model
- [[SWiRL]] (component of) — Reward signal for the RL objective
