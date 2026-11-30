---
aliases: ["Message Pool", "Shared Message Board"]
tags: [multi-agent, communication, shared-state]
type: concept
first_seen: cs329z/08
sources:
  - course: cs329z
    lecture: "08"
    timestamps: ["39:45", "41:25", "50:04", "43:32"]
---
# Agent Message Board

A shared channel that agents write to, read from, and subscribe to, which enables swarms. MetaGPT uses structured messages (content, caused-by, sent-from, sent-to) with role subscriptions that wake agents. MoltBook is a social-media-style board for agents, and Slack or Linear can serve as a board via tools.

## Key Points from Sources

- **cs329z Lecture 08**

## Related Concepts

- [[Agent Swarm]] (enables) — Message boards are what make all-to-all swarms possible
- [[Agent-to-Agent Context Sharing]] (contrasts with) — Shared medium vs point-to-point formal protocol
