---
aliases: ["PEFT"]
tags: [training, optimization]
type: concept
first_seen: MIT15.773/10
sources:
  - course: MIT15.773
    lecture: "10"
    timestamps: ["00:00"]
---
# Parameter-Efficient Fine-Tuning

A family of methods that adapt large language models by training less than 1% of total parameters, including LoRA, prefix tuning, prompt tuning, and adapter layers, making LLM customization feasible on consumer hardware.

## Key Points from Sources

- **MIT15.773 Lecture 10**

## Related Concepts

- [[LoRA Fine-Tuning]] (related to) — LoRA is the most widely adopted PEFT method
- [[Catastrophic Forgetting]] (contrasts with) — PEFT avoids catastrophic forgetting by keeping the base model frozen
