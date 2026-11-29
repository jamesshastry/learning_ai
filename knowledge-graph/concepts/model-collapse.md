---
aliases: []
tags: [data, pretraining, synthetic-data]
type: concept
first_seen: cme295/03
sources:
  - course: cme295
    lecture: "03"
    timestamps: ["01:33:47", "01:34:41", "01:35:12"]
---
# Model Collapse

Degradation of the learned distribution when training on model-generated data. Finite sampling misses long-tail parts of the true distribution, the model is only an approximator, and post-training preferences over-weight certain phrasings (e.g. "load-bearing"), so web data polluted by AI text narrows future models. It makes pretraining data curation critical.

## Key Points from Sources

- **cme295 Lecture 03**

## Related Concepts

- [[Pre-training]] (related to) — Motivates aggressive filtering of Common Crawl (~1% kept)
