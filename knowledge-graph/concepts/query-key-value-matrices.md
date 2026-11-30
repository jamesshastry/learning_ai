---
aliases: ["QKV", "Q-K-V Projections", "queries keys values", "W_Q W_K W_V", "QKV projections", "Q K V", "Query-Key-Value", "query_key_value"]
tags: [architecture, attention, linear-algebra, transformer, attention-mechanism, matrices, word-association]
type: concept
first_seen: MIT15.773/07
sources:
  - course: MIT15.773
    lecture: "07"
    timestamps: ["10:00"]
  - course: cme295
    lecture: "01"
    timestamps: ["01:00:00", "01:03:16", "01:32:09"]
  - course: cs4756
    lecture: "25"
    timestamps: []
  - course: scientific-computing
    lecture: "115"
    timestamps: ["05:37", "06:05", "07:00", "10:35"]
---
# Query, Key, Value Matrices

The three linear projections used in dot-product attention: - Query Q_i: encodes "what is token i looking for?" - Key K_j: encodes "what information does token j contain?" - Value V_j: encodes "what information does token j provide?" Attention weight w_{i,j} is derived from Q_i . K_j.


## Key Points from Sources

- **MIT15.773 Lecture 07**
- **cme295 Lecture 01**
- **cs4756 Lecture 25**
- **scientific-computing Lecture 115**

## Related Concepts

- [[Self-Attention]] (part of) — QKV projections are the fundamental components of the attention computation
- [[Self-Attention]] (component of) — Q, K, V are the inputs to the attention formula
- [[Self-Attention]] (used in)
- [[attention_matrix]] (forms)
- [[Attention Mechanism]] (enables) — Their scaled inner products and value projection define attention.
- [[Corpus of Human Knowledge Training]] (enabled by) — All three matrices are learned from a massive written-text corpus.
