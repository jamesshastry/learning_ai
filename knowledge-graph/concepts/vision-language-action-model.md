---
aliases: ["VLA", "RT-2", "transformer robot policy", "pi-0.7", "VLAs"]
tags: [robotics, foundation-models, multi-task, transformers, transformer, vla, multimodal, frontiers, world-models, physical-intelligence, agentic-ai, robot-learning]
type: concept
first_seen: cs224r/02
sources:
  - course: cs224r
    lecture: "02"
    timestamps: ["50:41", "51:05", "54:56"]
  - course: cs224r
    lecture: "12"
    timestamps: ["51:35", "53:37", "54:14"]
  - course: cs4756
    lecture: "19"
    timestamps: []
  - course: agentic-ai-summit-2026
    lecture: "21"
    timestamps: ["06:49"]
  - course: agentic-ai-summit-2026
    lecture: "26"
    timestamps: ["04:41", "05:38", "06:24"]
  - course: config-2026
    lecture: "19"
    timestamps: ["12:27"]
---
# Vision-Language-Action Model

A transformer-based multimodal policy that maps images and language instructions to robot actions, exemplified by RT-2. It co-fine-tunes on internet-scale visual-question-answering data together with robot action data, using a ViT plus a large language model backbone that outputs tokenized actions which are de-tokenized into robot commands (e.g., delta translation and rotation) for closed-loop control. Fusion principles and practices developed for CNNs largely carry over to these transformer architectures.

## Key Points from Sources

- **cs224r Lecture 02**
- **cs224r Lecture 12**
- **cs4756 Lecture 19**
- **agentic-ai-summit-2026 Lecture 21**
- **agentic-ai-summit-2026 Lecture 26**
- **config-2026 Lecture 19**

## Related Concepts

- [[Diffusion Policy]] (uses) — Several VLAs use diffusion action heads
- [[Imitation Learning]] (uses) — Trained on demonstrations
- [[Multi-Task Imitation Learning]] (example of) — Prompt-conditioned multi-task BC at scale
- [[Multimodal Fusion]] (example of) — VLAs are an advanced-architecture instance of multimodal fusion
- [[End-to-End Visuomotor Policy]] (example of) — A VLA is an end-to-end policy mapping observations and language to actions
- [[Image-Based Thinking]] (component of) — pi-0.7 emits image thoughts alongside language thoughts
- [[Inductive Bias as Training Data]] (enabled by) — Sergey argues the VLA-vs-WAM debate resolves into a question of data sources.
- [[Hierarchical Robot Agent Stack]] (component of) — middle layer between language and motor policy
