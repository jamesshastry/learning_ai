---
aliases: ["Generator-Verifier Gap"]
tags: [verification, evaluation, test-time-scaling]
type: concept
first_seen: cs329a/02
sources:
  - course: cs329a
    lecture: "02"
    timestamps: ["15:36", "17:48", "18:04"]
  - course: cs329a
    lecture: "03"
    timestamps: ["00:14", "15:22", "52:18"]
---
# Generation-Verification Gap

The difference between what a model can generate (coverage) and what selection methods such as majority voting or reward models actually capture. Hard problems are solved only a few times in thousands of samples, so votes miss them. The gap is largest on harder datasets like MATH.

## Key Points from Sources

- **cs329a Lecture 02**
- **cs329a Lecture 03**

## Related Concepts

- [[Self-Consistency]] (contrasts with) — Majority voting plateaus below coverage
- [[Verifier]] (related to) — Better verifiers shrink the gap
- [[Weaver]] (related to) — Weaver is explicitly framed as shrinking this gap
