---
aliases: ["Ask/Tell interface"]
tags: [logic, knowledge-representation, interface]
type: concept
first_seen: cs221/15
sources:
  - course: cs221
    lecture: "15"
    timestamps: ["39:23", "40:15", "43:43", "47:01"]
---
# Ask and Tell

The two operations on a knowledge base. Ask poses a yes/no question and returns yes, no or I don't know. Tell adds a statement and returns I already knew that, I don't buy that, or I learned something new, updating the KB only in the contingent case. Both compare M(KB) with M(KB union {f}).

## Key Points from Sources

- **cs221 Lecture 15**

## Related Concepts

- [[Knowledge Base]] (uses) — Operates on a KB
- [[Satisfiability]] (uses) — Can be implemented via two satisfiability calls
