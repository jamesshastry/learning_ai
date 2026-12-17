---
aliases: ["Bidirectional Encoder Representations from Transformers", "encoder-only transformer"]
tags: [architecture, application, encoder-only, pretraining, architectures, masked-language-modeling, nlp]
type: concept
first_seen: MIT15.773/08
sources:
  - course: MIT15.773
    lecture: "08"
    timestamps: ["15:00"]
  - course: cme295
    lecture: "02"
    timestamps: ["05:01", "06:00", "11:22"]
  - course: cme295
    lecture: "08"
    timestamps: ["17:08", "01:27:10", "01:28:05"]
---
# BERT

An encoder-only Transformer (2018) in which all input tokens self-attend to one another bidirectionally. A special [CLS] token is prepended whose final embedding summarizes the sequence for downstream tasks. It is pretrained with masked language modeling and next sentence prediction, then fine-tuned with a small labeled set.

## Key Points from Sources

- **MIT15.773 Lecture 08**
- **cme295 Lecture 02**
- **cme295 Lecture 08**

## Related Concepts

- [[Masked Language Modeling]] (related to) — MLM is BERT's primary pretraining task
- [[GPT]] (contrasts with) — BERT uses bidirectional attention for understanding tasks; GPT uses causal attention for generation
- [[Masked Language Modeling]] (uses) — MLM is BERT's primary pretraining proxy task
- [[Decoder-Only Transformer]] (contrasts with) — BERT needs fine-tuning and has no obvious way to generate text
- [[Diffusion Language Model]] (contrasts with) — Features in one step, not generation over steps
