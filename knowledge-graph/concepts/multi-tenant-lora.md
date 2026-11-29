---
aliases: ["LoRA adapters", "low-rank adapters"]
tags: [lora, post-training, infrastructure, continual-learning]
type: concept
first_seen: agentic-ai-summit-2026/39
sources:
  - course: agentic-ai-summit-2026
    lecture: "39"
    timestamps: ["07:08", "09:02"]
---
# Multi-Tenant LoRA

Training and serving many small low-rank adapters over a shared trillion-parameter base model instead of updating all weights, making post-training and RL far more efficient and opening the possibility of one custom fine-tuned model per user plus continual-learning experiments. River AI has built such a system.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 39**

## Related Concepts

- [[Personal AI]] (enables) — makes per-user model customization economically viable
