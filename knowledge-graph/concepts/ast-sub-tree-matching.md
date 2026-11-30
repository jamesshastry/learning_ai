---
aliases: ["AST matching", "AST-based evaluation"]
tags: [evaluation, hallucination, tools]
type: concept
first_seen: cs329z/04
sources:
  - course: cs329z
    lecture: "04"
    timestamps: ["01:00:00", "01:00:19", "01:15:54"]
---
# AST Sub-Tree Matching

Evaluates a generated API call by parsing it into an abstract syntax tree and checking whether it is a sub-tree of the tree for a real API in the database. A match means a valid call, no match means a hallucinated API, and a match to the wrong node is an error rather than a hallucination. It avoids brittle string matching (version 1.1 versus 10.1).

## Key Points from Sources

- **cs329z Lecture 04**

## Related Concepts

- [[Gorilla]] (component of) — Introduced to measure hallucination
- [[Berkeley Function Calling Leaderboard]] (component of) — BFCL uses AST-based offline evaluation
- [[Hallucination]] (related to) — Separates hallucinated APIs from wrong-argument errors
