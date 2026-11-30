---
aliases: ["Dense Word Vectors", "Word Representations", "word vector", "vector embedding", "embedding space", "Word Embedding"]
tags: [architecture, theory, word-embeddings, vector-spaces, representation-learning]
type: concept
first_seen: MIT15.773/06
sources:
  - course: MIT15.773
    lecture: "06"
    timestamps: ["00:35"]
  - course: scientific-computing
    lecture: "114"
    timestamps: ["00:36", "03:26", "04:10"]
---
# Word Embeddings

A learned high-dimensional coordinate system in which each word of a vocabulary is a vector, arranged so that semantically similar words (great/awesome/amazing, or cat/dog/camel) lie near one another and opposites (bad/awful/terrible) occupy a different region.

## Key Points from Sources

- **MIT15.773 Lecture 06**
- **scientific-computing Lecture 114**

## Related Concepts

- [[Vector Space Models]] (related to) — Word2Vec is the primary algorithm for learning word embeddings
- [[Cosine Similarity]] (related to) — Cosine similarity measures semantic relatedness between embedding vectors
- [[Contextual Embeddings]] (prerequisite for) — Static word embeddings laid the groundwork for contextual embeddings in transformers
- [[Tokenization]] (extends) — modern practice embeds tokens rather than whole words
- [[Sequence Model]] (enables) — supplies the numerical inputs a sequence model operates on
