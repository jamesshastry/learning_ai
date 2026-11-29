---
aliases: ["Knowledge Forgetting", "catastrophic interference"]
tags: [training, theory, continual-learning, catastrophic-forgetting, neural-networks]
type: concept
first_seen: MIT15.773/10
sources:
  - course: MIT15.773
    lecture: "10"
    timestamps: ["00:00"]
  - course: cs4756
    lecture: "22"
    timestamps: []
---
# Catastrophic Forgetting

The phenomenon where training a neural network on a new task causes it to lose performance on previously learned tasks. Gradient updates for the new task overwrite shared weights encoding earlier knowledge. A central challenge in continual and lifelong learning.

## Key Points from Sources

- **MIT15.773 Lecture 10**
- **cs4756 Lecture 22**

## Related Concepts

- [[Parameter-Efficient Fine-Tuning]] (contrasts with) — PEFT methods avoid catastrophic forgetting by freezing the base model
- [[LoRA Fine-Tuning]] (contrasts with) — LoRA preserves pretrained knowledge by only training small low-rank adapters
- [[Continual Learning]] (related to) — Catastrophic forgetting is the core problem that continual learning methods address.
- [[Transfer Learning]] (related to) — Unconstrained fine-tuning on a new task can erase representations from the source task.
- [[Modular Networks]] (related to) — Modular architectures mitigate forgetting by protecting earlier modules from new task gradients.
