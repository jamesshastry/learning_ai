---
aliases: ["Quantized LoRA"]
tags: [training, optimization, hardware]
type: concept
first_seen: MIT15.773/10
sources:
  - course: MIT15.773
    lecture: "10"
    timestamps: ["40:00"]
---
# QLoRA

A technique combining LoRA with 4-bit quantization (NF4) of the base model, enabling fine-tuning of 65B+ parameter models on a single GPU by keeping adapters in full precision while the frozen base uses minimal memory.

## Key Points from Sources

- **MIT15.773 Lecture 10**

## Related Concepts

- [[LoRA Fine-Tuning]] (related to) — QLoRA extends LoRA by adding base model quantization
- [[Quantization]] (related to) — QLoRA uses 4-bit NF4 quantization to compress base model weights
