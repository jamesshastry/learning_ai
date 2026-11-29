---
aliases: ["MXC Container", "Isolation Boundaries"]
tags: [safety, infrastructure, architecture]
type: concept
first_seen: cs153/12
sources:
  - course: cs153
    lecture: "12"
    timestamps: ["13:24", "13:48", "14:03", "14:25"]
---
# Agent Containment

Sandboxing and governance for long-running agents that generate and execute code, using a container (MXC) and configurable isolation boundaries at process, session, or full VM level, analogous to how operating systems historically enforced process boundaries.

## Key Points from Sources

- **cs153 Lecture 12**

## Related Concepts

- [[Scout Autopilot Agent]] (prerequisite for) — Containment makes it safe to run long-running code-executing autopilots.
- [[Unmetered Intelligence]] (related to) — Both concern how long-running agents are safely and cheaply run, via isolation and local compute.
