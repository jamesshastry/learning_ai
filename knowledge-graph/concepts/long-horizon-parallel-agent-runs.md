---
aliases: ["multi-hour agent runs", "subagent fan-out"]
tags: [agent-orchestration, long-horizon-agents, scaling]
type: concept
first_seen: agentic-ai-summit-2026/13
sources:
  - course: agentic-ai-summit-2026
    lecture: "13"
    timestamps: ["06:44", "13:02"]
---
# Long-Horizon Parallel Agent Runs

Running a single prompt for 5, 10, or 20 hours instead of half an hour, and compensating for the latency by running many such jobs concurrently. Extended to orchestration, where a new checkpoint is probed by increasing how many parallel subagents it can juggle — roughly 64 in the current generation.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 13**

## Related Concepts

- [[Releasing Control]] (enables) — runs too long to supervise interactively force delegation of verification
