---
aliases: ["retry policy", "backoff coefficient"]
tags: [fault-tolerance, rate-limiting, reliability]
type: concept
first_seen: agentic-ai-summit-2026/110
sources:
  - course: agentic-ai-summit-2026
    lecture: "110"
    timestamps: ["20:26", "46:35"]
---
# Exponential Backoff Retry Policy

Temporal's built-in failure handling: by default a failed activity retries forever with automatically growing wait intervals. Illustrated as waiting 10 seconds after ten failed LLM calls, then 30 seconds after the next ten — logic you would otherwise hand-roll.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 110**

## Related Concepts

- [[Durable Execution]] (component of) — retries are how a paused workflow eventually resumes once the fault clears
