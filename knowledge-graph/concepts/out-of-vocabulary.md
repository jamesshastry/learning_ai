---
aliases: ["OOV", "UNK Token", "Unknown Token", "unknown token", "UNK"]
tags: [data, nlp, tokenization]
type: concept
first_seen: MIT15.773/05
sources:
  - course: MIT15.773
    lecture: "05"
    timestamps: ["38:28"]
  - course: cme295
    lecture: "01"
    timestamps: ["22:44", "32:20"]
---
# Out-of-Vocabulary

A token encountered at inference time that was not seen when the tokenizer or embeddings were trained, so it has no learned representation. By convention it is replaced with a special unknown token; word-level tokenization is most exposed to this risk.

## Key Points from Sources

- **MIT15.773 Lecture 05**
- **cme295 Lecture 01**

## Related Concepts

- [[Vocabulary]] (related to) — OOV tokens arise from a fixed vocabulary built on training data
- [[Subword Tokenization]] (contrasts with) — Subword tokenization eliminates OOV by breaking unknown words into known subwords
- [[Tokenization]] (related to) — Character and subword tokenization reduce OOV risk
