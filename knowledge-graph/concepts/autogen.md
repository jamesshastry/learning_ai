---
aliases: ["AutoGen conversable agents", "AutoGen Framework"]
tags: [multi-agent, frameworks, communication, framework, application]
type: concept
first_seen: cs329z/08
sources:
  - course: cs329z
    lecture: "08"
    timestamps: ["31:44", "32:05", "33:36"]
  - course: llm-agents-f24
    lecture: "03"
    timestamps: ["20:02", "20:57", "22:15"]
---
# AutoGen

A framework that models multi-agent communication as conversations among customizable conversable agents. Supported patterns include sequential, nested, group, and hierarchical chats, and newer RoundRobinGroupChat, SelectorGroupChat, and Swarm patterns. Roles such as admin, engineer, and executor are set through prompts and tools.

## Key Points from Sources

- **cs329z Lecture 08**
- **llm-agents-f24 Lecture 03**

## Related Concepts

- [[Agent Message Board]] (contrasts with) — Conversation thread vs structured subscribe-and-publish pool
- [[Multi-Agent Orchestration]] (example of) — Implements centralized and decentralized chat topologies
- [[Conversable Agent]] (foundation of) — AutoGen's core abstraction is the conversable agent.
- [[Nested Chat]] (enables) — AutoGen supports nested conversations for recursive agent complexity.
