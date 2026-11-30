---
aliases: ["MLM", "Cloze Task"]
tags: [training, pretraining, objective, language-models, training-objective]
type: concept
first_seen: MIT15.773/08
sources:
  - course: MIT15.773
    lecture: "08"
    timestamps: ["15:00"]
  - course: cme295
    lecture: "02"
    timestamps: ["08:08", "09:13"]
  - course: cs221
    lecture: "17"
    timestamps: ["18:00", "18:55"]
---
# Masked Language Modeling

A pretraining proxy task where random input tokens are corrupted or masked and the model must predict the original tokens from surrounding bidirectional context. It teaches the model how tokens are placed in language. BERT pairs it with Next Sentence Prediction to also learn document-level structure.

## Key Points from Sources

- **MIT15.773 Lecture 08**
- **cme295 Lecture 02**
- **cs221 Lecture 17**

## Related Concepts

- [[BERT]] (part of) — MLM is the core pretraining task for BERT
- [[Pre-training]] (part of) — MLM is an instance of self-supervised learning
- [[Next-Token Prediction]] (contrasts with) — non-sequential versus sequential prediction
