---
aliases: ["ACI"]
tags: [harness-design, interfaces, coding-agents, architecture, software-engineering, agents]
type: concept
first_seen: cs329z/18
sources:
  - course: cs329z
    lecture: "18"
    timestamps: ["48:52", "49:06", "50:18", "55:06"]
  - course: llm-agents-f24
    lecture: "06"
    timestamps: ["25:00", "28:00", "30:00"]
---
# Agent-Computer Interface

The layer that controls how a language model uses a computer: which commands it has, how their output is shown back, and what stays in the history. The lecture treats ACI, harness and scaffold as names for the same thing. Models differ from human users: they take discrete steps, are sensitive to noisy input and cannot rely on a GUI, so they need an interface designed for them.

## Key Points from Sources

- **cs329z Lecture 18**
- **llm-agents-f24 Lecture 06**

## Related Concepts

- [[Agent Harness]] (related to) — Same idea under a different name
- [[Cascading Failures]] (related to) — Interface fixes such as history pruning reduce them
- [[Agent Harness Sensitivity]] (related to) — Interface choices change measured performance
- [[SWE-agent]] (instantiated by) — SWE-agent pioneered ACI design for coding agents.
- [[OpenHands]] (used in) — OpenHands implements ACI through its sandbox environment.
