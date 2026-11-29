---
aliases: ["knowledge base pruning"]
tags: [knowledge-base-design, agent-loops, maintenance]
type: concept
first_seen: agentic-ai-summit-2026/142
sources:
  - course: agentic-ai-summit-2026
    lecture: "142"
    timestamps: ["04:48"]
---
# Knowledge Base Shelf Life

The principle that a specialized-domain knowledge base is valuable for bootstrapping an agent but decays as the base model's general training catches up, creating conflict about which source to trust. Practice is to periodically remove it, re-measure, and prune if performance improves.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 142**

## Related Concepts

- [[Planner-Executor Loop]] (component of) — the knowledge base is what the planner consults and the executor updates
