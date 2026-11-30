---
aliases: ["API hallucination", "hallucinated tool call"]
tags: [tools, hallucination, failure-modes]
type: concept
first_seen: cs329z/04
sources:
  - course: cs329z
    lecture: "04"
    timestamps: ["29:17", "56:11", "57:20"]
---
# Tool Hallucination

A generated call that names a tool or API that does not exist, uses invented parameters (e.g. ASR and source=local in a Torch Hub call), or picks a similar but wrong library. Because a call is a generated string, external type checks fail, and it is a main failure mode of tool use.

## Key Points from Sources

- **cs329z Lecture 04**

## Related Concepts

- [[Hallucination]] (example of) — Hallucination in the action space
- [[AST Sub-Tree Matching]] (related to) — Used to detect it
