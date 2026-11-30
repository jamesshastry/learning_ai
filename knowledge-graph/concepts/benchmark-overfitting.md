---
aliases: ["benchmaxxing", "benchmark gaming", "Bench-Maxxing", "Benchmark Maxxing", "strong on benchmark", "falls apart out of distribution"]
tags: [benchmarks, evaluation, contamination, goodhart, post-training, overfitting, evals, generalization]
type: concept
first_seen: cme295/07
sources:
  - course: cme295
    lecture: "07"
    timestamps: ["01:24:33", "01:26:14", "01:27:55"]
  - course: cs329z
    lecture: "13"
    timestamps: ["29:41", "30:14", "31:46", "32:44"]
  - course: own-your-intelligence-2026
    lecture: "05"
    timestamps: ["22:26"]
---
# Benchmark Overfitting

Derogatory "benchmaxxing": models optimized for benchmark numbers rather than real capability, often because public benchmarks leak into training. MaxxBench showed that small specification changes to a coding benchmark (e.g., Zulu instead of PT dates, lowercase casing) drop scores and heavily reorder leaderboards, with models still satisfying constraints that were removed.

## Key Points from Sources

- **cme295 Lecture 07**
- **cs329z Lecture 13**
- **own-your-intelligence-2026 Lecture 05**

## Related Concepts

- [[Goodhart's Law]] (example of) — The benchmark score becomes the target
- [[Private Benchmarks]] (contrasts with) — Keeping tests private is the main remedy
- [[Benchmark Contamination]] (related to) — Training on public benchmark content inflates scores
- [[Distribution Mismatch]] (related to) — both stem from evaluation distribution diverging from production
