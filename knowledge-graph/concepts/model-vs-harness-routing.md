---
aliases: ["where does feedback go", "trainable object question"]
tags: [continual-learning, architecture, context, fine-tuning]
type: concept
first_seen: own-your-intelligence-2026/01
sources:
  - course: own-your-intelligence-2026
    lecture: "01"
    timestamps: ["04:29", "14:28"]
---
# Model vs Harness Routing

The research problem of deciding whether a given piece of feedback should update model weights or the harness and its context. A fact such as "this company has been delisted" should not be trained into weights; it is context belonging to the harness.

## Key Points from Sources

- **own-your-intelligence-2026 Lecture 01**

## Related Concepts

- [[System-Level Continual Learning]] (generalized by) — the routing decision should ultimately be automated, not hand-made
- [[Hierarchy of Pertinence]] (decided by) — how globally applicable the information is determines where it lands
