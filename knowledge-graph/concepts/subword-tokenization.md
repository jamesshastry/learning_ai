---
aliases: ["BPE", "Byte Pair Encoding", "subword-level tokenization", "byte-pair encoding"]
tags: [data, architecture, nlp, preprocessing, tokenization]
type: concept
first_seen: MIT15.773/09
sources:
  - course: MIT15.773
    lecture: "09"
    timestamps: ["40:00"]
  - course: cme295
    lecture: "01"
    timestamps: ["25:51", "27:50"]
  - course: cme295
    lecture: "01"
    timestamps: ["28:02", "28:17", "29:24"]
  - course: cs336
    lecture: "01"
    timestamps: ["01:05:07", "01:12:03"]
---
# Subword Tokenization

Tokenization at a granularity between words and characters, learned from a training corpus, e.g. "reading" -> "read" + "ing". Shares tokens across words with the same root ("bear"/"bears"), avoids most OOV issues, and keeps sequences shorter than character-level, at the cost of an extra training step whose result depends on the corpus.

## Key Points from Sources

- **MIT15.773 Lecture 09**
- **cme295 Lecture 01**
- **cme295 Lecture 01**
- **cs336 Lecture 01**

## Related Concepts

- [[Large Language Model]] (part of) — BPE tokenization is the standard input processing step for LLMs
- [[Tokenization]] (part of) — One of three tokenization granularities discussed
- [[Byte Pair Encoding]] (uses) — BPE is the dominant subword algorithm
- [[Subword Tokenization]] (example of) — The most common subword tokenizer used in modern LLMs
- [[Vocabulary]] (related to) — Merges stop at a target vocabulary size (~200K for modern LLMs)
- [[Compression Ratio]] (enables) — BPE optimizes compression ratio by creating tokens for frequent byte sequences
