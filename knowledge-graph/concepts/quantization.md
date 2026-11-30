---
aliases: ["Model Quantization", "Weight Quantization", "model quantization", "weight quantization"]
tags: [optimization, hardware, systems, efficiency]
type: concept
first_seen: MIT15.773/10
sources:
  - course: MIT15.773
    lecture: "10"
    timestamps: ["40:00"]
  - course: cs221
    lecture: "17"
    timestamps: ["01:09:03", "01:09:53"]
  - course: cs336
    lecture: "10"
    timestamps: ["25:00"]
---
# Quantization

Reducing the numerical precision of model weights and/or activations (e.g., FP16 to INT8 or INT4) to decrease memory footprint and increase inference speed. Can be done post-training (PTQ) or during training (QAT). Trades precision for efficiency.

## Key Points from Sources

- **MIT15.773 Lecture 10**
- **cs221 Lecture 17**
- **cs336 Lecture 10**

## Related Concepts

- [[QLoRA]] (enables) — Quantization of the base model is what makes QLoRA memory-efficient
- [[Parameter-Efficient Fine-Tuning]] (related to) — Quantization complements PEFT methods to further reduce resource requirements
- [[Large Language Model]] (related to) — needed because 70B-scale models exceed GPU memory
- [[BFloat16]] (related to) — Quantization goes beyond BF16 training precision to INT8/INT4 for serving
