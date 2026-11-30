---
aliases: []
tags: [evaluation, retrieval]
type: concept
first_seen: cs329z/03
sources:
  - course: cs329z
    lecture: "03"
    timestamps: ["55:56", "56:33", "56:57", "57:54", "58:15"]
---
# Retrieval Evaluation Metrics

Metrics for scoring a retriever against labeled relevant passages. Hit@k checks whether any relevant passage is in the top k, Failed@k is its complement, and nDCG@k discounts relevance by log rank normalized by the ideal ranking. MRR averages the reciprocal rank of the first relevant hit, and Recall@k is the fraction of all relevant passages found in the top k.

## Key Points from Sources

- **cs329z Lecture 03**

## Related Concepts

- [[RAG]] (related to) — Used to evaluate the retrieval component
- [[Contextual Embeddings]] (related to) — Failed@20 quantified its improvement
