---
aliases: ["failure to verify work", "missing observe-fix loop"]
tags: [evaluation, small-language-models, verification-loop, failure-modes]
type: concept
first_seen: agentic-ai-summit-2026/107
sources:
  - course: agentic-ai-summit-2026
    lecture: "107"
    timestamps: ["03:25", "04:05"]
---
# Self-Verification Gap

The main empirical finding: on realistic app-feature tasks, small-model agents do most of the coding work but fail to verify their own output and complete the observe-then-go-back-and-fix loop, so they pass most but not all tests.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 107**

## Related Concepts

- [[Ask Me]] (benchmark for) — Surfaced by evaluating Ask Me on feature-building tasks with Qwen 3.6 and Gemma 4.
