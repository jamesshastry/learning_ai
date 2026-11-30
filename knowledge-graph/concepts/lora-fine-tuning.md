---
aliases: ["Low-Rank Adaptation", "LoRA", "Parameter-Efficient Fine-Tuning", "PEFT", "Laura", "low-rank adaptation", "LoRA training"]
tags: [training, optimization, fine-tuning, efficiency, peft, enterprise, lora, foundation-models, model-customization, enterprise-ai]
type: concept
first_seen: MIT15.773/10
sources:
  - course: MIT15.773
    lecture: "10"
    timestamps: ["15:00"]
  - course: cme295
    lecture: "03"
    timestamps: ["40:20", "40:24", "42:41"]
  - course: llm-agents-f24
    lecture: "04"
    timestamps: ["41:06", "42:12", "42:45"]
  - course: scientific-computing
    lecture: "116"
    timestamps: ["04:31", "04:37"]
  - course: agentic-ai-summit-2026
    lecture: "07"
    timestamps: ["07:50", "08:27"]
---
# LoRA Fine-Tuning

Parameter-efficient fine-tuning that writes each weight as W = W0 + BA, where W0 is frozen and B, A are small low-rank trainable matrices. It slashes trainable parameters with roughly similar performance and lets you store one shared W0 plus a small task-specific (B, A) per use case. Current guidance applies it to FFN matrices as well as attention.

## Key Points from Sources

- **MIT15.773 Lecture 10**
- **cme295 Lecture 03**
- **llm-agents-f24 Lecture 04**
- **scientific-computing Lecture 116**
- **agentic-ai-summit-2026 Lecture 07**

## Related Concepts

- [[Parameter-Efficient Fine-Tuning]] (part of) — LoRA is the most popular PEFT method due to simplicity and zero inference overhead
- [[QLoRA]] (prerequisite for) — QLoRA combines LoRA with quantization for even greater memory efficiency
- [[Supervised Fine-Tuning]] (component of) — Reduces the compute cost of SFT
- [[Low-Rank Decomposition]] (uses) — Update lives in a low-rank subspace
- [[Model Distillation]] (complementary) — LoRA fine-tunes existing models; distillation creates smaller models from larger ones.
- [[Grounding with Search]] (alternative to) — Fine-tuning improves model knowledge; grounding provides external knowledge.
- [[Transfer Learning]] (instance of) — One of the architectures people are playing with for model updating.
- [[Customization Ladder]] (component of) — the second of three escalating customization options
