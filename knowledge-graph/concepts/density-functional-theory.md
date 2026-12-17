---
aliases: ["DFT"]
tags: [theory, data, physics, chemistry, ai-for-science]
type: concept
first_seen: cs153/15
sources:
  - course: cs153
    lecture: "15"
    timestamps: ["27:29", "27:48", "27:57", "29:47", "32:59"]
  - course: mit-6s191
    lecture: "08"
    timestamps: ["29:01", "31:53"]
---
# Density Functional Theory

An exact reformulation of quantum mechanics (Schrodinger's equation) that replaces the exponentially expensive wave function with the electron density, a function of only 3 spatial dimensions. Reduces computational cost from exponential to cubic in electron count. Nobel Prize (Kohn, 1998). Accounts for ~1/3 of scientific supercomputer workloads.

## Key Points from Sources

- **cs153 Lecture 15**
- **mit-6s191 Lecture 08**

## Related Concepts

- [[Machine-Learned Force Fields]] (related to) — Large sets of these calculations train models that help with other tasks.
- [[Zero-Kelvin Convex Hull]] (enables) — The team still uses this method with its convex hull work.
- [[Synthesizability]] (related to) — Formation enthalpy helps the team judge which materials may be stable.
- [[Exchange Correlation Functional]] (contains) — DFT's practical use requires the exchange correlation functional.
