---
aliases: ["Elites", "Top-M Samples"]
tags: [cross-entropy-method, optimization]
type: concept
first_seen: cs4756/11
sources:
  - course: cs4756
    lecture: "11"
    timestamps: []
---
# Elite Samples

In the Cross-Entropy Method, the M < N samples (action sequences) with the highest return values, selected after evaluating all N samples in each iteration. The next sampling distribution p_{k+1} is fit to these elites, progressively shifting the search toward high-return regions. The elite fraction M/N is a hyperparameter (typically 10–20%).

## Key Points from Sources

- **cs4756 Lecture 11**

## Related Concepts

- [[Cross-Entropy Method]] (part of) — Elite selection is the core mechanism of CEM — it defines which region of the search space receives more sampling mass in the next iteration.
