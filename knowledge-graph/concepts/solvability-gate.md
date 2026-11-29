---
aliases: ["10-trial 3-pass gate", "hard gate"]
tags: [synthetic-task-generation, benchmark-validity, quality-gates]
type: concept
first_seen: agentic-ai-summit-2026/155
sources:
  - course: agentic-ai-summit-2026
    lecture: "155"
    timestamps: ["03:53", "05:58"]
---
# Solvability Gate

A trustworthiness check on synthetic tasks: a frontier model attempts each candidate 10 times and the task is retained only if it passes at least 3. Failures go to a fixer agent that sees the trial transcripts and code; still-failing tasks are discarded and regenerated.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 155**

## Related Concepts

- [[API Flow Bench]] (component of) — one of three gates guarding generated task quality
