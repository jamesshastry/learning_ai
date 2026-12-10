---
aliases: ["Always-On Loop", "always-on agent", "background agent", "Jarvis-style agent"]
tags: [proactive-agents, architecture, deployment, agent-form-factors, ambient-computing, multi-device]
type: concept
first_seen: cs329z/19
sources:
  - course: cs329z
    lecture: "19"
    timestamps: ["15:44", "16:24", "17:00"]
  - course: agentic-ai-summit-2026
    lecture: "09"
    timestamps: ["03:26", "03:44"]
---
# Invisible Ambient Agent

An agent that is idle most of the time and wakes on an event or a timer. Each run is a short session: it reads memory and permissions, acts with allowed tools, sends results through an outbox, writes what to carry forward, and sleeps again. The user's reply is the next event. Permissions and the outbox control what it does when no one watches.

## Key Points from Sources

- **cs329z Lecture 19**
- **agentic-ai-summit-2026 Lecture 09**

## Related Concepts

- [[Wake Proxy]] (related to) — Keeps compute asleep between events
- [[Memory Systems (Agentic Systems)]] (related to) — Memory files carry context across short sessions
- [[Observer-Executor Architecture]] (related to) — Coco's observer is an always-on local agent
- [[Sovereign Agent Ownership]] (enabled by) — an always-listening agent is only acceptable if the user owns where it runs
- [[Agent Self-Cloning]] (component of) — staying present while working requires the agent to fork itself
