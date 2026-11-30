---
aliases: []
tags: [reinforcement-learning, tool-use, training-infrastructure]
type: concept
first_seen: cs329a/05
sources:
  - course: cs329a
    lecture: "05"
    timestamps: ["54:06", "1:00:10", "1:01:11"]
---
# Offline Tool Execution for RL

Running tool calls only while building the dataset, then training with RL on recorded prefixes. The model proposes the next action, and a judge scores it without executing it. This avoids tool failures, latency, and bugs in the training loop.

## Key Points from Sources

- **cs329a Lecture 05**

## Related Concepts

- [[SWiRL]] (component of) — Central design choice
- [[Step-Level Process Reward]] (prerequisite for) — Judge scores actions without tool outputs
