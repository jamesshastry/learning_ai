---
aliases: ["50% versus 80% horizon gap", "demo-to-product gap", "last mile problem"]
tags: [reliability, evaluation, agentic-ai, productization]
type: concept
first_seen: cs329a/17
sources:
  - course: cs329a
    lecture: "17"
    timestamps: ["20:18", "21:02", "22:11"]
  - course: agentic-ai-summit-2026
    lecture: "121"
    timestamps: ["01:13", "02:32"]
---
# Reliability Gap

The large difference between the task length models complete at 50% success and at 80% success. Claude 3.7 reaches 59 minutes at 50% but about 15 minutes at 80% (the lecture also mentions 8 to 10 minutes). It signals headroom in reliability and error recovery before real-world deployment.

## Key Points from Sources

- **cs329a Lecture 17**
- **agentic-ai-summit-2026 Lecture 121**

## Related Concepts

- [[AI Task Time Horizon]] (related to) — Compares two success thresholds of the same metric
- [[Agentic Failure Mode Analysis]] (related to) — Failure modes explain where reliability is lost
- [[Hallucination Iceberg]] (enabled by) — undetected errors are one concrete manifestation of the lagging axes
