---
aliases: ["task validation"]
tags: [data-quality, verifiers, filtering]
type: concept
first_seen: cs329z/12
sources:
  - course: cs329z
    lecture: "12"
    timestamps: ["08:25", "22:44", "24:58"]
---
# Task Validity Filtering

Checking that a candidate task has a well-specified statement, a verifier aligned with it, and a sanitized environment before training. APIGen automates this with format, execution and semantic checks, and CodeMidas adds reproducibility, leakage, verdict and outcome filters.

## Key Points from Sources

- **cs329z Lecture 12**

## Related Concepts

- [[Verifier]] (uses) — Verifier reliability and alignment with the statement are the core check
- [[Test Flakiness Filtering]] (composes) — Reproducibility is one validity check
- [[Learnable Task Screening]] (prerequisite for) — Only valid tasks are screened for difficulty
