---
aliases: ["Absolute Zero Reasoner"]
tags: [self-play, synthetic-data, coding, curriculum]
type: concept
first_seen: cs329a/20
sources:
  - course: cs329a
    lecture: "20"
    timestamps: ["24:31", "25:08", "29:48", "31:12"]
---
# Absolute Zero

A self-play setup in which a single model proposes coding tasks and also solves them, with no human-curated prompts. Tasks come in deduction, abduction, and induction types, are validated by execution, and the proposer and solver are updated jointly. It reached state-of-the-art coding results and also improved math, with larger models gaining more.

## Key Points from Sources

- **cs329a Lecture 20**

## Related Concepts

- [[Learnability Reward]] (uses) — Proposer reward favors moderate-difficulty tasks
- [[Task Buffer Curriculum]] (uses) — Seeds the proposer with past validated tasks
- [[Synthetic Data Flywheel]] (example of) — Generates training tasks, not only solutions, in the loop
