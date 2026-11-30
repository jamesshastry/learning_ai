---
aliases: ["RAT"]
tags: [fine-tuning, retrieval, tools]
type: concept
first_seen: cs329z/04
sources:
  - course: cs329z
    lecture: "04"
    timestamps: ["58:35", "58:51"]
---
# Retrieval-Aware Training

Fine-tuning in which correct and incorrect retrieved documentation both appear in the prompt, so the model learns to recognize bad retrieval and to use or ignore it. Training only on correct docs would teach it to copy whatever it is given. It makes the model robust to low-quality retrieval.

## Key Points from Sources

- **cs329z Lecture 04**

## Related Concepts

- [[Gorilla]] (component of) — Gorilla's training recipe
- [[RAG]] (related to) — Robustness to noisy retrieved context
