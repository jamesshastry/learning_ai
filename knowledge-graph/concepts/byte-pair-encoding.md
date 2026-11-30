---
aliases: ["BPE", "byte-pair encoding"]
tags: [nlp, tokenization, language-models, data, architecture]
type: concept
first_seen: cme295/01
sources:
  - course: cme295
    lecture: "01"
    timestamps: ["28:02", "28:17", "29:24"]
  - course: cs221
    lecture: "17"
    timestamps: ["01:06:26", "01:06:44"]
  - course: cs336
    lecture: "01"
    timestamps: ["01:05:07", "01:12:03"]
---
# Byte Pair Encoding

A data-driven tokenization algorithm that starts with byte-level tokens and iteratively merges the most frequent adjacent pair into a new token, building a vocabulary tailored to the training corpus. Common sequences become single tokens while rare sequences fragment into multiple tokens, enabling adaptive computation.

## Key Points from Sources

- **cme295 Lecture 01**
- **cs221 Lecture 17**
- **cs336 Lecture 01**

## Related Concepts

- [[Subword Tokenization]] (example of) — The most common subword tokenizer used in modern LLMs
- [[Vocabulary]] (related to) — Merges stop at a target vocabulary size (~200K for modern LLMs)
- [[Tokenization]] (example of) — the key subword technique
- [[Compression Ratio]] (enables) — BPE optimizes compression ratio by creating tokens for frequent byte sequences
- [[Tokenization]] (part of) — BPE is the dominant tokenization algorithm for modern LLMs
