---
aliases: ["Skip-gram", "CBOW", "word2vec", "skip-gram", "VSM", "embeddings"]
tags: [architecture, training, embeddings, nlp, information-retrieval, semantics]
type: concept
first_seen: MIT15.773/06
sources:
  - course: MIT15.773
    lecture: "06"
    timestamps: ["15:00"]
  - course: cme295
    lecture: "01"
    timestamps: ["39:42", "44:30", "45:33"]
  - course: agentic-ai-summit-2026
    lecture: "37"
    timestamps: ["01:40", "02:14"]
---
# Vector Space Models

A ~2013 method that learns dense word embeddings via a proxy task with a one-hidden-layer network: continuous bag of words predicts a word from its context, skip-gram predicts context from a word. The hidden layer becomes a meaningful embedding supporting analogies (Paris:France :: Berlin:Germany), but it ignores context (polysemy) and word order.

## Key Points from Sources

- **MIT15.773 Lecture 06**
- **cme295 Lecture 01**
- **agentic-ai-summit-2026 Lecture 37**

## Related Concepts

- [[Word Embeddings]] (enables) — Word2Vec produces word embeddings via context prediction
- [[GloVe]] (contrasts with) — Word2Vec uses local context windows while GloVe uses global co-occurrence statistics
- [[Word Embeddings]] (example of) — Learns static word embeddings
- [[Recurrent Neural Network]] (contrasts with) — RNNs address Word2vec's lack of word order
- [[Recommender Systems]] (enables) — John Riedl's 1992 proposal was to apply vector space models to user-item matrices instead of document-term matrices.
