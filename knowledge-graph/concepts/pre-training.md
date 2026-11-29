---
aliases: ["SSL", "Pretraining", "pretraining", "LLM pretraining", "next-word prediction", "language modeling"]
tags: [training, theory, pretraining, transfer-learning, foundation]
type: concept
first_seen: MIT15.773/08
sources:
  - course: MIT15.773
    lecture: "08"
    timestamps: ["00:00"]
  - course: cme295
    lecture: "03"
    timestamps: ["03:35", "06:02", "21:18"]
  - course: cs294-agentic-f25
    lecture: "01"
    timestamps: ["00:27", "12:00"]
---
# Pre-training

The first, most expensive training stage, in which a decoder-only model learns about language, code and world knowledge via next-token prediction on corpora of trillions of tokens (GLM-5 used ~30T). It is a form of transfer learning: one big run whose result is later specialized. Its output autocompletes rather than answers.

## Key Points from Sources

- **MIT15.773 Lecture 08**
- **cme295 Lecture 03**
- **cs294-agentic-f25 Lecture 01**

## Related Concepts

- [[Masked Language Modeling]] (related to) — MLM is BERT's self-supervised pretraining objective
- [[Transfer Learning]] (prerequisite for) — Self-supervised pretraining produces models that are then fine-tuned on labeled data
- [[Transfer Learning]] (example of) — One-time pretraining reused across downstream use cases
- [[Teacher Forcing]] (uses) — Parallel next-token prediction over ground-truth prefixes
- [[Mid-training]] (prerequisite for) — Midtraining continues from the pretrained checkpoint
- [[Scaling Laws]] (enables) — Pre-training performance follows predictable scaling laws with compute
- [[Mid-training]] (followed by) — Mid-training continues pre-training on higher-quality curated data
