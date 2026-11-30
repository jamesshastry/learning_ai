---
aliases: ["Voyager Agent"]
tags: [agent-memory, skill-library, procedural-memory, agents, robotics, exploration, code-generation]
type: concept
first_seen: cs329z/07
sources:
  - course: cs329z
    lecture: "07"
    timestamps: ["31:49", "36:06"]
  - course: llm-agents-f24
    lecture: "09"
    timestamps: ["15:00", "17:00"]
---
# Voyager

A Minecraft agent where an automatic curriculum proposes tasks and the agent writes and refines JavaScript code using environment feedback. Successful programs, keyed by embedded descriptions, are stored in a skill library and retrieved by similarity for later tasks. With the library it reaches diamond tools in 102 prompt iterations; without it, it only reached iron tools.

## Key Points from Sources

- **cs329z Lecture 07**
- **llm-agents-f24 Lecture 09**

## Related Concepts

- [[Procedural Memory]] (example of) — skill library as procedural memory
- [[Reflexion]] (contrasts with) — baseline Voyager outperformed
- [[Eureka]] (complementary) — Voyager explores and builds skills; Eureka trains low-level motor control.
- [[Memory Systems (Agentic Systems)]] (instantiation of) — Voyager's skill library is a form of procedural long-term memory.
