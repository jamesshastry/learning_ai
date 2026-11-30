---
aliases: ["text iterator"]
tags: [batch-generation, node-based-workflows, figma-weave]
type: concept
first_seen: config-2026/03
sources:
  - course: config-2026
    lecture: "03"
    timestamps: ["14:29", "14:31"]
  - course: config-2026
    lecture: "21"
    timestamps: ["10:16", "11:12", "27:22"]
---
# Text Iterator Node

A Weave node that splits an LLM output holding several prompts into individual inputs, each sent to an image-generator node so all of them run at once. Paired with a system prompt that says "write four" instead of "write one", it turns a single-asset tool into a batch generator of 4 or 400.

## Key Points from Sources

- **config-2026 Lecture 03**
- **config-2026 Lecture 21**

## Related Concepts

- [[Figma Weave]] (part of) — a Weave node type alongside the router (one input to many outputs)
- [[Workflow Development]] (example of) — a minimal change that scales a workflow
- [[LLM Node]] (uses) — in the brand machine an LLM writes the iterator's prompts
