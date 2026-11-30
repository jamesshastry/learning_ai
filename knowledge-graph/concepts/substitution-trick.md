---
aliases: ["variable substitution", "substitution", "back-of-envelope substitution"]
tags: [logic, inference, linear-systems, algebra]
type: concept
first_seen: cs221/16
sources:
  - course: cs221
    lecture: "16"
    timestamps: ["55:49", "56:25", "58:01"]
  - course: scientific-computing
    lecture: "08"
    timestamps: ["01:01"]
---
# Substitution Trick

A mapping from variables to terms, applied by recursively search-and-replacing the variables in a formula. For example, substituting x to alice and y to cs221 in Knows(x, y) gives Knows(alice, cs221). The right-hand side may itself be a variable, but constants cannot be replaced.

## Key Points from Sources

- **cs221 Lecture 16**
- **scientific-computing Lecture 08**

## Related Concepts

- [[Unification]] (prerequisite for) — Unification searches for a substitution
- [[Gaussian Elimination]] (contrasts with) — Does not scale, motivating automated elimination for large systems.
