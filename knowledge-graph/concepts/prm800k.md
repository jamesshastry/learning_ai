---
aliases: ["PRM800K Dataset"]
tags: [dataset, process-supervision]
type: concept
first_seen: cs329a/03
sources:
  - course: cs329a
    lecture: "03"
    timestamps: ["26:04", "26:47", "27:09"]
---
# PRM800K

An open dataset of about 800K human step-level labels (positive, negative, neutral) from the Let's Verify Step by Step paper. Annotators prioritized convincing wrong samples (a plausible answer with a flawed step), about 2.6 times more data-efficient than random selection. The PRM was iteratively retrained in an active-learning loop on GPT-4.

## Key Points from Sources

- **cs329a Lecture 03**

## Related Concepts

- [[Process Reward Model]] (enables) — Training data for the PRM
- [[Math-Shepherd]] (contrasts with) — Human labels versus automatic labels
