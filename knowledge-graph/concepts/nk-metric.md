---
aliases: ["10@k"]
tags: [evaluation, selection]
type: concept
first_seen: cs329a/08
sources:
  - course: cs329a
    lecture: "08"
    timestamps: ["14:38", "15:41", "18:49"]
---
# n@k Metric

Solve rate when k samples are generated but only n (here 10) may be submitted for hidden-test evaluation. It measures the filtering and selection stage as well as generation. In AlphaCode it plateaued near 30% versus over 40% for pass@k.

## Key Points from Sources

- **cs329a Lecture 08**

## Related Concepts

- [[Pass@k]] (contrasts with) — Gap between them exposes the selection bottleneck
- [[Solution Clustering]] (related to) — Clustering raised 10@k by diversifying submissions
