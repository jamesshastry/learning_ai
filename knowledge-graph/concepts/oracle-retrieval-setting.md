---
aliases: ["Oracle File Setting", "Gold File Retrieval"]
tags: [ablation, retrieval, benchmark-validation]
type: concept
first_seen: cs329z/16
sources:
  - course: cs329z
    lecture: "16"
    timestamps: ["14:55", "15:01", "15:29"]
---
# Oracle Retrieval Setting

An analysis setting where the model is given only the files that the gold patch edits, instead of retrieving files itself. Scores rise a lot, which shows that much of the difficulty is finding the right code. The SWE-bench authors used it to show reviewers the task is hard but becomes easier when simplified.

## Key Points from Sources

- **cs329z Lecture 16**

## Related Concepts

- [[SWE-Llama]] (related to) — SWE-Llama beat some API models in this setting
- [[SWE-bench]] (part of) — Analysis in the original paper
