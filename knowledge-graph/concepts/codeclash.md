---
aliases: ["Code Clash"]
tags: [benchmarks, coding-agents, competition, long-horizon]
type: concept
first_seen: cs329z/13
sources:
  - course: cs329z
    lecture: "13"
    timestamps: ["40:24", "1:07:03", "1:08:33", "1:14:20"]
  - course: cs329z
    lecture: "17"
    timestamps: ["32:39", "33:12", "38:47"]
---
# CodeClash

A benchmark in which coding agents improve their codebases over multi-round tournaments and then compete head-to-head in code arenas (poker bots, Battle Snake), given goals rather than instructions. Scored by Elo, it is harder to saturate than unit-test benchmarks. The lecturer's own critique is that the arenas were all programming games and so may be less natural.

## Key Points from Sources

- **cs329z Lecture 13**
- **cs329z Lecture 17**

## Related Concepts

- [[Bradley-Terry / Elo Rating]] (uses) — Relative verification
- [[Seven Qualities of a Good Benchmark]] (example of) — Strong on durability, weaker on naturalness
- [[Long-Horizon Degradation]] (related to) — Example of an agent making its own context worse
