---
aliases: ["ORM", "Outcome-Supervised Reward Model"]
tags: [reward-models, verification]
type: concept
first_seen: cs329a/02
sources:
  - course: cs329a
    lecture: "02"
    timestamps: ["28:53", "29:19", "30:07"]
  - course: cs329a
    lecture: "03"
    timestamps: ["22:03", "23:05", "29:04"]
---
# Outcome Reward Model

A reward model that assigns a single score to a whole solution based on whether the final answer is correct. Labels are cheap because the final answer can be matched against ground truth, and the score is read at the last token. It cannot tell a flawed derivation from a sound one when the answer happens to be right.

## Key Points from Sources

- **cs329a Lecture 02**
- **cs329a Lecture 03**

## Related Concepts

- [[Process Reward Model]] (contrasts with) — ORM scores the outcome, PRM scores each step
- [[Reward Model]] (example of) — A kind of reward model
- [[Process Supervision]] (contrasts with) — Outcome supervision gives coarser credit assignment
