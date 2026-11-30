---
aliases: ["Toolken GPT", "toolken"]
tags: [tools, embeddings]
type: concept
first_seen: cs329z/04
sources:
  - course: cs329z
    lecture: "04"
    timestamps: ["45:47", "46:19", "48:23"]
---
# ToolkenGPT

Represents each tool as a token (a toolken) with a learned embedding. When the LM predicts a toolken, generation pauses, in-context learning fills the arguments, the tool executes, and the return value re-enters reasoning. Only toolken embeddings are trained, with loss at toolken positions. Multi-hop tool chains remained weak (about 0.03-0.09 versus 0.5-0.7 for one hop).

## Key Points from Sources

- **cs329z Lecture 04**

## Related Concepts

- [[Toolformer]] (related to) — Tools as words rather than inserted text
- [[Function Calling]] (example of) — Token-level tool use
