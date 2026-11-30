---
aliases: ["pretrained language model", "domain foundation model", "scientific foundation model"]
tags: [language-models, history, foundation-models, transformers, scientific-machine-learning]
type: concept
first_seen: cs221/01
sources:
  - course: cs221
    lecture: "01"
    timestamps: ["32:19", "32:31", "33:05", "34:18"]
  - course: scientific-computing
    lecture: "116"
    timestamps: ["01:14", "01:47", "02:37"]
---
# Foundation Model

A large model pretrained on a large body of raw text to predict the next word, yielding representations useful for many downstream tasks (ELMo, BERT, T5, then GPT-style scaling). The lecture also covers reasoning models that emit thoughts first, and the industrialization and secrecy of frontier models.

## Key Points from Sources

- **cs221 Lecture 01**
- **scientific-computing Lecture 116**

## Related Concepts

- [[Large Language Model]] (related to) — The language-model instance of foundation models
- [[Scaling Laws]] (uses) — Scaling up drove the generative AI boom
- [[Neural Network]] (uses) — Built on deep learning
- [[Transformer Architecture]] (instance of) — Uses the same architecture shown for large language models, unchanged.
- [[Transfer Learning]] (enabled by) — A raw foundation model needs refinement tuning to work well on a target application.
- [[Specialty Data]] (enabled by) — Owning a large domain-specific corpus is what makes a domain foundation model possible.
