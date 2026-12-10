---
aliases: []
tags: [coding-agents, agent-harness, swe-agent, harness-design, swe-bench, agents, software-engineering, architecture]
type: concept
first_seen: cs329z/16
sources:
  - course: cs329z
    lecture: "16"
    timestamps: ["37:01", "40:43", "42:35"]
  - course: cs329z
    lecture: "18"
    timestamps: ["49:26", "53:51", "01:00:47"]
  - course: llm-agents-f24
    lecture: "06"
    timestamps: ["25:00", "27:00"]
---
# SWE-agent

The first agent harness built for SWE-bench (Yang et al., 2024). It applies InterCode's ReAct loop to full codebases and adds interface fixes: an explicit note when output is empty, a line-range edit tool with a linter check, a file viewer with a set window size, and removal of failed steps from history. The same model went from 1.31% to 12.47% on 2,294 SWE-bench tasks. It lets the model choose every step with no fixed workflow.

## Key Points from Sources

- **cs329z Lecture 16**
- **cs329z Lecture 18**
- **llm-agents-f24 Lecture 06**

## Related Concepts

- [[Agent Harness]] (part of) — An example of a heavy coding harness
- [[mini-SWE-agent]] (prerequisite for) — Later minimal successor
- [[Agent-Computer Interface]] (related to) — SWE-agent introduced the ACI idea
- [[Agentless]] (contrasts with) — Agent-driven steps vs. a fixed workflow
- [[Workflow vs. Agent]] (related to) — Example of the agent side of the choice
- [[Agent-Computer Interface]] (pioneered) — SWE-agent was the first to systematically study ACI for coding agents.
- [[SWE-bench]] (evaluated on) — SWE-agent achieved strong results on SWE-bench through ACI design.
