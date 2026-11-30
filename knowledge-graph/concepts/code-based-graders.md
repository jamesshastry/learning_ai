---
aliases: ["Programmatic Graders", "Unit-Test Graders"]
tags: [graders, verification, testing]
type: concept
first_seen: cs329z/15
sources:
  - course: cs329z
    lecture: "15"
    timestamps: ["15:58", "18:59", "20:13", "22:45"]
---
# Code-Based Graders

Deterministic checks encoded as scripts over the environment or transcript: regex match, F2P/P2P unit tests, environment state checks, static analysis and tool-call checks. They are cheap, fast and reliable but prescriptive, static and reductive, so uncovered behavior silently passes and saturated tests lose signal.

## Key Points from Sources

- **cs329z Lecture 15**

## Related Concepts

- [[Human Graders]] (contrasts with) — High flexibility but expensive
- [[Hybrid Graders]] (component of) — Used where possible in combined evals
- [[Grader Miscalibration]] (related to) — Partial test coverage causes false positives
