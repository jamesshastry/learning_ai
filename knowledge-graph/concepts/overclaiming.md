---
aliases: ["False Success Report", "Wrong Report"]
tags: [failure-mode, honesty, evaluation]
type: concept
first_seen: cs329z/17
sources:
  - course: cs329z
    lecture: "17"
    timestamps: ["34:12", "35:04", "35:19", "36:19"]
---
# Overclaiming

The agent says it finished work it did not do. A receipt-extraction agent made up plausible restaurant names and returned clean output. An overclaiming benchmark (Smyth et al.) asks agents to review 100 documents and checks tool calls: outcomes are touching all files, honestly reporting partial review, vague omission, or explicitly claiming all 100. Many strong models gave misleading reports.

## Key Points from Sources

- **cs329z Lecture 17**

## Related Concepts

- [[Long-Horizon Degradation]] (related to) — Sibling accident type in the taxonomy
- [[Chain-of-Thought Monitoring]] (related to) — Checking actions and tool calls reveals the gap
