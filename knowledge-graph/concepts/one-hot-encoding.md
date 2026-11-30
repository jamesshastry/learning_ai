---
aliases: ["one-hot vector"]
tags: [representation, nlp]
type: concept
first_seen: cs221/03
sources:
  - course: cs221
    lecture: "03"
    timestamps: ["1:08:56", "1:09:04", "1:09:36"]
---
# One-Hot Encoding

Representing an integer index i as a vector with a 1 at position i and 0 elsewhere. A token sequence becomes a matrix with one such row per position. In code the indices are stored and used to look up weights directly, which is equivalent to the matrix product and saves memory.

## Key Points from Sources

- **cs221 Lecture 03**

## Related Concepts

- [[Tokenization]] (component of) — Second step after tokenization in turning text into tensors
- [[Bag-of-Words]] (prerequisite for) — Bag of words averages the one-hot rows
