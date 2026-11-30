---
aliases: ["Verifier False Positives and Negatives"]
tags: [verification, benchmarks, reliability]
type: concept
first_seen: cs329z/15
sources:
  - course: cs329z
    lecture: "15"
    timestamps: ["09:03", "10:15", "10:48"]
---
# Grader Miscalibration

A grader can mark wrong solutions correct (SWE-bench patches that pass F2P tests but fail unregistered P2P tests) or correct solutions wrong (Claude Opus 4.5 finding a better tau^2-bench solution than the grader allowed). Either error inflates or deflates benchmark scores, so verification must be checked as carefully as the task.

## Key Points from Sources

- **cs329z Lecture 15**

## Related Concepts

- [[Code-Based Graders]] (related to) — Partial or flaky test suites
- [[Benchmark Reward Hacking]] (related to) — Misaligned verification invites exploitation
