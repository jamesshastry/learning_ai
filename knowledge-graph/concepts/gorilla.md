---
aliases: ["Gorilla LLM"]
tags: [tool-use, agents, retrieval, tools, hallucination, fine-tuning]
type: concept
first_seen: cs329z/01
sources:
  - course: cs329z
    lecture: "01"
    timestamps: ["46:46", "48:55", "49:56"]
  - course: cs329z
    lecture: "04"
    timestamps: ["57:36", "58:51", "01:00:19"]
---
# Gorilla

A Berkeley system (Patil et al., 2023) connecting LLaMA 7B to about 1.6k model-hub APIs (Hugging Face, PyTorch Hub, TensorFlow Hub) in JSON form, using GPT-4 to generate synthetic instructions. It uses retrieval-aware training and measures hallucination by AST sub-tree matching, reaching higher accuracy and lower hallucination than baselines.

## Key Points from Sources

- **cs329z Lecture 01**
- **cs329z Lecture 04**

## Related Concepts

- [[Toolformer]] (related to) — Both teach LLMs to use tools
- [[Retrieval-Aware Training]] (uses) — Trains with correct and incorrect retrieval
- [[AST Sub-Tree Matching]] (uses) — Evaluation metric for API hallucination
- [[Tool Hallucination]] (related to) — Motivated by wrong or invented API calls
