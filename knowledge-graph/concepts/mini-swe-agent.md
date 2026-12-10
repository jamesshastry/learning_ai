---
aliases: ["mini-swe-agent"]
tags: [coding-agents, agent-harness, minimal-harness, harness-design, simplicity]
type: concept
first_seen: cs329z/16
sources:
  - course: cs329z
    lecture: "16"
    timestamps: ["43:18", "43:24"]
  - course: cs329z
    lecture: "18"
    timestamps: ["01:11:41", "01:11:59", "01:12:04"]
---
# mini-SWE-agent

A roughly 100-line, bash-only harness (Lieret et al., 2025) that descends from SWE-agent, which had grown to hundreds of thousands of lines. It shows that strong models no longer need a custom interface, returning to InterCode's simple design, and many benchmarks now use it.

## Key Points from Sources

- **cs329z Lecture 16**
- **cs329z Lecture 18**

## Related Concepts

- [[Harness Simplification Over Time]] (related to) — Example of a lighter harness
- [[SWE-agent]] (contrasts with) — Minimal bash-only loop vs. a custom interface
- [[Live-SWE-Agent]] (prerequisite for) — Live-SWE-Agent builds on it
- [[Agent Harness]] (related to) — Shows harnesses can be very simple
