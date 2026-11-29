---
aliases: ["LLM for robotics", "VLM for robotics", "Code-as-Policies"]
tags: [robot-learning, foundation-models, LLM, VLM]
type: concept
first_seen: cs4756/02
sources:
  - course: cs4756
    lecture: "02"
    timestamps: []
---
# Foundation Models for Robotics

The use of large pretrained language models (LLMs) and vision-language models (VLMs) to inject broad world knowledge into robot systems. Approaches include: Code-as-Policies (Huang et al. 2022), where an LLM generates robot policy code using perception and control APIs; and MOKA (Fang & Liu et al. 2024), where VLMs plan multi-step manipulation from language instructions.

## Key Points from Sources

- **cs4756 Lecture 02**

## Related Concepts

- [[End-to-End Robot Learning]] (related to) — Foundation models provide a complementary source of knowledge beyond sensor data
- [[symbolic_planning]] (enables) — LLMs/VLMs can serve as high-level planners that interface with classical control
