---
aliases: ["Default Run", "Model Organism"]
tags: [testbed, experiments]
type: concept
first_seen: cs312/01
sources:
  - course: cs312
    lecture: "01"
    timestamps: ["16:00", "43:34", "49:40"]
---
# Small-Scale Model Organism

The single small testbed used throughout the course. It is an 8-layer Llama-style transformer of about 35M parameters, trained on 600M DCLM tokens with AdamW, batch size 64, and a linear-decay schedule. It takes about 10 minutes on one H100, reaches loss about 2.93, and all experiments branch from it. The risk is overfitting to it, which the final exotic modality (e.g. DNA) counters.

## Key Points from Sources

- **cs312 Lecture 01**

## Related Concepts

- [[Learning Rate Sweep]] (prerequisite for) — The first experiment run on this setting
- [[Architecture Ablation]] (prerequisite for) — Ablations are applied to the default model
