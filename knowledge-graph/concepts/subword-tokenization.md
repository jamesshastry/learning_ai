---
aliases: ["subword-level tokenization"]
tags: [data, architecture, nlp, preprocessing]
type: concept
first_seen: MIT15.773/09
sources:
  - course: MIT15.773
    lecture: "09"
    timestamps: ["40:00"]
  - course: cme295
    lecture: "01"
    timestamps: ["25:51", "27:50"]
---
# Subword Tokenization

Tokenization at a granularity between words and characters, learned from a training corpus, e.g. "reading" -> "read" + "ing". Shares tokens across words with the same root ("bear"/"bears"), avoids most OOV issues, and keeps sequences shorter than character-level, at the cost of an extra training step whose result depends on the corpus.

## Key Points from Sources

- **MIT15.773 Lecture 09**
- **cme295 Lecture 01**

## Related Concepts

- [[Large Language Model]] (part of) — BPE tokenization is the standard input processing step for LLMs
- [[Tokenization]] (part of) — One of three tokenization granularities discussed
- [[Byte Pair Encoding]] (uses) — BPE is the dominant subword algorithm
