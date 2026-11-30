---
aliases: []
tags: [code-generation, search, competitive-programming]
type: concept
first_seen: cs329a/08
sources:
  - course: cs329a
    lecture: "08"
    timestamps: ["01:11", "04:35", "09:17"]
---
# AlphaCode

DeepMind's 2022 competitive-programming system. It pretrains and fine-tunes its own encoder-decoder model on GitHub code and CodeContests, samples up to 1 million programs per problem, filters them by example tests, clusters them by behavior, and submits about 10 to Codeforces. It ranked in the top 54% of contestants across 10 contests.

## Key Points from Sources

- **cs329a Lecture 08**

## Related Concepts

- [[Large-Scale Sampling]] (uses) — Samples 1M diverse programs per problem
- [[Solution Clustering]] (uses) — Clusters by behavior on generated test inputs to pick submissions
- [[AlphaCode 2]] (prerequisite for) — AlphaCode 2 improves the base model, diversity, and selection
