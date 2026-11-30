---
aliases: ["PRM", "process verifier"]
tags: [reward-modeling, llm-reasoning, reward-models, verification, process-supervision, rewards, theory]
type: concept
first_seen: cs224r/10
sources:
  - course: cs224r
    lecture: "10"
    timestamps: ["42:48", "01:06:24"]
  - course: cs329a
    lecture: "02"
    timestamps: ["29:25", "31:28", "32:34"]
  - course: cs329a
    lecture: "03"
    timestamps: ["22:11", "24:03", "31:16", "32:13"]
  - course: cs329a
    lecture: "04"
    timestamps: ["40:28", "40:42"]
  - course: cs329a
    lecture: "20"
    timestamps: ["15:10", "15:31"]
  - course: llm-agents-sp25
    lecture: "01"
    timestamps: []
---
# Process Reward Model

A reward model that scores each reasoning step, with the solution score computed as the product of per-step correctness probabilities. It has fewer false positives, is more data-efficient, and generalizes better under distribution shift than an ORM. Newer systems often combine PRM and ORM, and the PRM threshold becomes an extra hyperparameter.

## Key Points from Sources

- **cs224r Lecture 10**
- **cs329a Lecture 02**
- **cs329a Lecture 03**
- **cs329a Lecture 04**
- **cs329a Lecture 20**
- **llm-agents-sp25 Lecture 01**

## Related Concepts

- [[Reward Model]] (example of) — A per-step rather than per-sequence reward model
- [[Step-Level Advantage]] (related to) — Can be trained on rollout-derived Q or advantage labels
- [[PRM-Guided Beam Search]] (enables) — Scores partial solutions to prune the tree
- [[Outcome Reward Model]] (contrasts with) — Per-step versus final-answer scoring
- [[Process Supervision]] (uses) — Trained from step-level labels
- [[PRM800K]] (uses) — Human-labeled training data
- [[Math-Shepherd]] (related to) — Automatic-label variant of PRM training
- [[RLEF]] (related to) — RLEF uses only outcome (test pass/fail) reward
- [[Self-Verification]] (contrasts with) — Alternative route to step-level feedback in theorem proving
