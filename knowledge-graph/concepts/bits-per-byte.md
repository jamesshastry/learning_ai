---
aliases: ["BPB"]
tags: [evaluation, loss, training]
type: concept
first_seen: cme295/03
sources:
  - course: cme295
    lecture: "03"
    timestamps: ["14:48", "15:41"]
  - course: cs336
    lecture: "12"
    timestamps: ["15:00"]
---
# Bits Per Byte

A tokenizer-independent rescaling of the cross-entropy loss, obtained by multiplying the per-token loss by (number of tokens / number of bytes) and by 1/ln 2 so it reads in bits. It allows comparing losses between models that use different tokenizers.

## Key Points from Sources

- **cme295 Lecture 03**
- **cs336 Lecture 12**

## Related Concepts

- [[Pre-training]] (related to) — Used to report and compare pretraining loss
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
