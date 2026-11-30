---
aliases: []
tags: [search, inference]
type: concept
first_seen: cs329a/02
sources:
  - course: cs329a
    lecture: "02"
    timestamps: ["30:20", "31:14", "43:39"]
---
# PRM-Guided Beam Search

A tree-search form of test-time scaling. At each level sample a budget of candidates (e.g. four), score them with a process reward model, keep the top few (e.g. two), and expand them. It prunes weak branches and reuses compute across the tree.

## Key Points from Sources

- **cs329a Lecture 02**

## Related Concepts

- [[Process Reward Model]] (uses) — Guides which branches to expand
