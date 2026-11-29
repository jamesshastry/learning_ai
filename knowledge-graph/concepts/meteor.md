---
aliases: ["Metric for Evaluation of Translation with Explicit Ordering"]
tags: [evaluation, metrics, nlp, machine-translation]
type: concept
first_seen: cme295/07
sources:
  - course: cme295
    lecture: "07"
    timestamps: ["31:16", "31:42"]
---
# METEOR

A translation metric combining precision and recall with a fragmentation penalty based on c/u, where c is the number of contiguous matched chunks (lower is better) and u the number of matched unigrams (higher is better). It also matches synonyms and shared stems, but still struggles with very different valid phrasings.

## Key Points from Sources

- **cme295 Lecture 07**

## Related Concepts

- [[BLEU]] (related to) — Same reference-based n-gram family; ROUGE is another member
