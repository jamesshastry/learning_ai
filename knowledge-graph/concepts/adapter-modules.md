---
aliases: ["Adapter Layers", "Task-Specific Adapters"]
tags: [architecture, optimization]
type: concept
first_seen: MIT15.773/10
sources:
  - course: MIT15.773
    lecture: "10"
    timestamps: ["55:00"]
---
# Adapter Modules

Small trainable feed-forward networks inserted between frozen transformer layers, or small LoRA matrices applied to attention projections, that can be swapped at inference time to serve multiple tasks from a single base model.

## Key Points from Sources

- **MIT15.773 Lecture 10**

## Related Concepts

- [[LoRA Fine-Tuning]] (related to) — LoRA adapters are the most popular form of adapter for LLMs
- [[Parameter-Efficient Fine-Tuning]] (part of) — Adapter modules are one of several PEFT approaches
