---
aliases: ["Text Tokenization", "Word Tokenization", "tokenizer", "text tokenization", "tokenization", "embedding lookup", "Token", "Embedding", "Encoding", "tokens", "sub-word tokens", "token embedding"]
tags: [data, nlp, preprocessing, representation, architecture, sequence, sequence-modeling, NLP, representation-learning, data-processing, tokenization, language-models, embeddings]
type: concept
first_seen: MIT15.773/05
sources:
  - course: MIT15.773
    lecture: "05"
    timestamps: ["02:00", "10:00"]
  - course: cme295
    lecture: "01"
    timestamps: ["17:06", "19:00", "23:00"]
  - course: cs221
    lecture: "03"
    timestamps: ["1:06:19", "1:06:29", "1:08:21"]
  - course: cs312
    lecture: "02"
    timestamps: []
  - course: cs312
    lecture: "17"
    timestamps: []
  - course: cs4756
    lecture: "25"
    timestamps: []
  - course: mit-6s191
    lecture: "02"
    timestamps: ["24:10", "25:36"]
  - course: scientific-computing
    lecture: "114"
    timestamps: ["04:41", "05:03"]
  - course: scientific-computing
    lecture: "115"
    timestamps: ["01:29", "15:31"]
---
# Tokenization

The process of dividing input text into indivisible units called tokens, drawn from a fixed vocabulary, so that each token can be mapped to a numeric vector. The choice of vocabulary determines sequence length; word, character, and subword granularities trade vocabulary size against sequence length.

## Key Points from Sources

- **MIT15.773 Lecture 05**
- **cme295 Lecture 01**
- **cs221 Lecture 03**
- **cs312 Lecture 02**
- **cs312 Lecture 17**
- **cs4756 Lecture 25**
- **mit-6s191 Lecture 02**
- **scientific-computing Lecture 114**
- **scientific-computing Lecture 115**

## Related Concepts

- [[Vocabulary]] (enables) — Tokenization produces tokens that form the vocabulary
- [[Text Vectorization]] (prerequisite for) — Tokenization must occur before text can be vectorized
- [[Subword Tokenization]] (related to) — Subword is the most popular of the three granularities
- [[Out-of-Vocabulary]] (related to) — Word-level tokenization risks OOV tokens at inference time
- [[One-Hot Encoding]] (prerequisite for) — Indices are then represented as one-hot vectors
- [[Embedding Layer]] (prerequisite for) — IDs index the embedding table
- [[Pause Tokens]] (related to) — Another sequence-dimension runtime knob
- [[Recurrent Neural Network]] (used in)
- [[Transformer Architecture]] (used in)
- [[vision_transformer]] (used in)
- [[Transformer Architecture]] (prerequisite for) — Tokenization is the first step before feeding data into transformer models.
- [[Transformer Architecture]] (component of) — Tokenization is the transformer's input embedding stage.
