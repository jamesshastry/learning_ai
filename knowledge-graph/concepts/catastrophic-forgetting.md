---
aliases: ["Knowledge Forgetting", "catastrophic interference"]
tags: [training, theory, fine-tuning, generalization, forgetting, continual-learning, catastrophic-forgetting, neural-networks]
type: concept
first_seen: MIT15.773/10
sources:
  - course: MIT15.773
    lecture: "10"
    timestamps: ["00:00"]
  - course: cs312
    lecture: "09"
    timestamps: ["01:07:17"]
  - course: cs312
    lecture: "16"
    timestamps: []
  - course: cs4756
    lecture: "22"
    timestamps: []
---
# Catastrophic Forgetting

Fine-tuning on a target task can erase earlier capabilities (McCloskey and Cohen 1989). Replaying original data (Schaul 2015), even self-generated, nearly eliminates it for small sequential-task transformers. Marek et al (2026) argue forgetting is mostly capacity-driven and worst during pre-training.

## Key Points from Sources

- **MIT15.773 Lecture 10**
- **cs312 Lecture 09**
- **cs312 Lecture 16**
- **cs4756 Lecture 22**

## Related Concepts

- [[Parameter-Efficient Fine-Tuning]] (contrasts with) — PEFT methods avoid catastrophic forgetting by freezing the base model
- [[LoRA Fine-Tuning]] (contrasts with) — LoRA preserves pretrained knowledge by only training small low-rank adapters
- [[Sharpness-Aware Minimization]] (related to) — Flatter pretrained start makes fine-tuning less destructive
- [[Supervised Fine-Tuning]] (related to) — The main risk of fine-tuning
- [[Rewarming Learning Rate]] (related to) — Handoff choices trade fine-tuning loss against forgetting
- [[Continual Learning]] (related to) — Catastrophic forgetting is the core problem that continual learning methods address.
- [[Transfer Learning]] (related to) — Unconstrained fine-tuning on a new task can erase representations from the source task.
- [[Modular Networks]] (related to) — Modular architectures mitigate forgetting by protecting earlier modules from new task gradients.
