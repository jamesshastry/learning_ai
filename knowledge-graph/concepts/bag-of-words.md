---
aliases: ["BoW", "Count Vectorization", "bag of words"]
tags: [data, theory, nlp, representation]
type: concept
first_seen: MIT15.773/05
sources:
  - course: MIT15.773
    lecture: "05"
    timestamps: ["20:00", "39:21"]
  - course: cs221
    lecture: "03"
    timestamps: ["1:10:25", "1:11:19", "1:11:32"]
---
# Bag-of-Words

A text representation that averages the one-hot vectors of all tokens into one fixed-dimensional vector. It does not depend on text length, so parameter counts stay fixed. It ignores word order, so "dog bites man" and "man bites dog" are identical.

## Key Points from Sources

- **MIT15.773 Lecture 05**
- **cs221 Lecture 03**

## Related Concepts

- [[Text Vectorization]] (part of) — BoW is one approach to text vectorization
- [[Word Embeddings]] (contrasts with) — Embeddings capture semantic relationships that BoW misses
- [[One-Hot Encoding]] (uses) — Averages the per-token one-hot vectors
- [[Linear Classifier]] (enables) — Gives a fixed-size input for a linear model on text
