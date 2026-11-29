---
aliases: ["NDCG", "NDCG@k", "nDCG"]
tags: [evaluation, retrieval]
type: concept
first_seen: cme295/06
sources:
  - course: cme295
    lecture: "06"
    timestamps: ["36:41", "36:50", "38:11"]
---
# Normalized Discounted Cumulative Gain

A ranking metric over the top-k results. DCG@k sums the relevance of each retrieved item divided by log2(position + 1), so relevant items ranked higher count for more. Dividing by the DCG of a perfect ranking normalizes it to [0, 1]. The lecture presents it alongside reciprocal rank, precision@k, and recall@k.

## Key Points from Sources

- **cme295 Lecture 06**

## Related Concepts

- [[Cross-Encoder Reranking]] (related to) — Used to evaluate the final ranking produced by retrieval + reranking
