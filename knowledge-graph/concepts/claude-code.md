---
aliases: []
tags: [coding-agents, products, harness-design]
type: concept
first_seen: cs329z/18
sources:
  - course: cs329z
    lecture: "18"
    timestamps: ["01:10:37", "01:11:01", "01:11:18"]
---
# Claude Code

Anthropic's coding agent product. Its leaked source showed a very simple ReAct core: most of the code is user features such as plugins, rewind and slash commands, while the tools, loop and memory handling are simple apart from some context compaction. It is an example of the return to simple harnesses as models are trained to work in any harness.

## Key Points from Sources

- **cs329z Lecture 18**

## Related Concepts

- [[ReAct]] (related to) — Its core loop is a simple ReAct loop
- [[Context Compaction]] (related to) — One of the few complex harness parts
- [[mini-SWE-agent]] (related to) — Same trend toward simple harnesses
