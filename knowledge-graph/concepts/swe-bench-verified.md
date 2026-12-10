---
aliases: ["SWE-bench-v"]
tags: [benchmarks, software-engineering, evaluation, data-quality, coding-agents, human-annotation]
type: concept
first_seen: cs294-agentic-f25/04
sources:
  - course: cs294-agentic-f25
    lecture: "04"
    timestamps: ["01:18:37"]
  - course: cs329z
    lecture: "12"
    timestamps: ["15:00", "17:24", "21:13"]
  - course: cs329z
    lecture: "16"
    timestamps: ["11:29", "23:52", "01:04:12", "01:05:20"]
---
# SWE-bench Verified

A 500-task subset of SWE-bench curated by OpenAI in 2024 after 93 Python developers annotated 1,699 samples (three annotators each, highest severity kept). 38.3% were flagged for underspecified statements and 61.1% for unfair tests; GPT-4o rose from 16% to 33.2%.

## Key Points from Sources

- **cs294-agentic-f25 Lecture 04**
- **cs329z Lecture 12**
- **cs329z Lecture 16**

## Related Concepts

- [[SWE-bench]] (improved version of) — Addresses quality issues in the original benchmark
- [[SWE-bench]] (part of) — Filtered subset of the original benchmark
- [[Task Validity Filtering]] (example of) — Human-annotated validity filtering
- [[Human Signal as Supervision]] (related to) — Human annotation as the quality signal
