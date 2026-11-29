---
aliases: ["SFT", "instruction tuning"]
tags: [post-training, sft, training, alignment]
type: concept
first_seen: cme295/03
sources:
  - course: cme295
    lecture: "03"
    timestamps: ["32:04", "35:03", "36:49"]
  - course: cs294-agentic-f25
    lecture: "01"
    timestamps: ["59:41", "01:04:56"]
  - course: cs336
    lecture: "15"
    timestamps: ["15:00"]
  - course: cs336
    lecture: "15"
    timestamps: ["15:00"]
---
# Supervised Fine-Tuning

Training on curated input/output pairs (e.g. instruction/response) to change the model's behavior, such as into an assistant. The objective is still next-token cross-entropy, but only on the response tokens conditioned on the prompt; the prompt itself is not penalized. Requires very high-quality data, from hundreds to millions of examples.

## Key Points from Sources

- **cme295 Lecture 03**
- **cs294-agentic-f25 Lecture 01**
- **cs336 Lecture 15**
- **cs336 Lecture 15**

## Related Concepts

- [[LoRA Fine-Tuning]] (related to) — LoRA is a parameter-efficient way to perform SFT
- [[Reinforcement Learning from Human Feedback]] (prerequisite for) — The SFT model initializes and serves as reference for preference tuning
- [[Rejection Sampling]] (uses) — SFT data can be generated via rejection sampling with verifiers
- [[Reinforcement Learning]] (precedes) — SFT often serves as initialization before RL training
- [[Transformer]] (related to) — Foundational concept in modern LLM development
