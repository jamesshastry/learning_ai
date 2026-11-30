---
aliases: ["Agentic Benchmark"]
tags: [evaluation, agents, benchmarks]
type: concept
first_seen: cs329z/13
sources:
  - course: cs329z
    lecture: "13"
    timestamps: ["33:41", "34:11", "35:38"]
---
# Agent Benchmark

A benchmark that asks a system to accomplish a task by acting in an environment over many steps, then grades what it accomplished. Compared with exam, chat and safety benchmarks, the input is a task plus environment rather than a prompt, the interaction is many action-observation turns rather than one response, and the output is a trajectory plus a changed environment rather than text.

## Key Points from Sources

- **cs329z Lecture 13**

## Related Concepts

- [[Task Formulation]] (composes) — Problem statement, environment and verification
- [[Evaluation Protocol]] (composes) — Agent-specific run parameters held constant across systems
- [[Benchmark]] (part of) — Specialization for multi-turn acting in an environment
