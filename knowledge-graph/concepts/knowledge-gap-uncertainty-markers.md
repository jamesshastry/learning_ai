---
aliases: []
tags: [uncertainty, reasoning]
type: concept
first_seen: cs329a/08
sources:
  - course: cs329a
    lecture: "08"
    timestamps: ["47:44", "48:06", "01:07:05"]
---
# Knowledge Gap Uncertainty Markers

Words such as "perhaps", "alternatively", and "wait" that appear heavily in reasoning chains (for example on GPQA) when the model lacks knowledge. If left unfixed the gaps propagate through the chain. Search-o1 uses them as a trigger for search, and reports their counts falling substantially.

## Key Points from Sources

- **cs329a Lecture 08**

## Related Concepts

- [[Search-o1]] (enables) — Signals when to issue a search query
- [[Confidence Calibration and Abstention]] (related to) — Textual uncertainty is more usable than token probabilities
