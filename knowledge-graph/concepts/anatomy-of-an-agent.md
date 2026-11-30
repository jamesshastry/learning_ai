---
aliases: ["agent skeleton", "agent key components"]
tags: [agents, architecture, foundations]
type: concept
first_seen: cs329z/01
sources:
  - course: cs329z
    lecture: "01"
    timestamps: ["22:44", "26:08", "50:31"]
---
# Anatomy of an Agent

A conceptual decomposition of an agent into five parts: an LLM core, planning and reasoning, memory, tools, and an environment it observes and acts on. Different authors use different labels, but every coding, browsing or terminal agent is a version of this diagram, differing in how each box is implemented and how they fit together.

## Key Points from Sources

- **cs329z Lecture 01**

## Related Concepts

- [[ReAct]] (related to) — The ReAct trace is used to label the five components
- [[Episodic Memory]] (composes) — Memory is one of the five components
- [[Function Calling]] (composes) — Tools are one of the five components
