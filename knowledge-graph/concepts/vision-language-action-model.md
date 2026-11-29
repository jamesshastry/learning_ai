---
aliases: ["VLA", "RT-2", "transformer robot policy", "pi-0.7", "VLAs"]
tags: [transformer, vla, multimodal, frontiers, world-models, physical-intelligence, agentic-ai, foundation-models]
type: concept
first_seen: cs4756/19
sources:
  - course: cs4756
    lecture: "19"
    timestamps: []
  - course: agentic-ai-summit-2026
    lecture: "21"
    timestamps: ["06:49"]
  - course: agentic-ai-summit-2026
    lecture: "26"
    timestamps: ["04:41", "05:38", "06:24"]
---
# Vision-Language-Action Model

A transformer-based multimodal policy that maps images and language instructions to robot actions, exemplified by RT-2. It co-fine-tunes on internet-scale visual-question-answering data together with robot action data, using a ViT plus a large language model backbone that outputs tokenized actions which are de-tokenized into robot commands (e.g., delta translation and rotation) for closed-loop control. Fusion principles and practices developed for CNNs largely carry over to these transformer architectures.

## Key Points from Sources

- **cs4756 Lecture 19**
- **agentic-ai-summit-2026 Lecture 21**
- **agentic-ai-summit-2026 Lecture 26**

## Related Concepts

- [[Multimodal Fusion]] (example of) — VLAs are an advanced-architecture instance of multimodal fusion
- [[End-to-End Visuomotor Policy]] (example of) — A VLA is an end-to-end policy mapping observations and language to actions
- [[Image-Based Thinking]] (component of) — pi-0.7 emits image thoughts alongside language thoughts
- [[Inductive Bias as Training Data]] (enabled by) — Sergey argues the VLA-vs-WAM debate resolves into a question of data sources.
