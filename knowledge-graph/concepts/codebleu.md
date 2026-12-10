---
aliases: []
tags: [evaluation, metrics, code-generation]
type: concept
first_seen: cs329z/18
sources:
  - course: cs329z
    lecture: "18"
    timestamps: ["20:04", "23:05"]
---
# CodeBLEU

A version of the BLEU text-similarity score adjusted for code. It was the standard way to grade early neural code generators against a reference program. Its weakness is that similar code is not correct code: a close-looking program can miss an edge case and still score high.

## Key Points from Sources

- **cs329z Lecture 18**

## Related Concepts

- [[HumanEval]] (contrasts with) — HumanEval replaced text similarity with unit-test execution
