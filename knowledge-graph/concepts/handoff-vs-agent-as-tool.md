---
aliases: ["Handoff", "Agent-as-Tool"]
tags: [multi-agent, communication, openai-agents-sdk]
type: concept
first_seen: cs329z/08
sources:
  - course: cs329z
    lecture: "08"
    timestamps: ["37:08", "37:26", "38:12", "38:54"]
---
# Handoff vs Agent-as-Tool

Two communication modes in the OpenAI Agents SDK. In a handoff, control transfers to the receiving agent, which gets the conversation history and talks to the user. With agent-as-tool the caller keeps control, passes a bounded request with selected context, and receives a result it integrates.

## Key Points from Sources

- **cs329z Lecture 08**

## Related Concepts

- [[Orchestrator-Worker Pattern]] (related to) — Agent-as-tool mirrors orchestrator delegation
- [[Function Calling]] (uses) — Agent-as-tool exposes a specialist as a callable tool
