---
aliases: ["Autoresearch", "autonomous research", "agentic research", "auto research", "auto-research rollout", "agentic scaling for robots", "automated research", "Automated AI Scientist", "Physical Auto-Research"]
tags: [agents, optimization, self-improvement, auto-research, llm-agents, agent-evaluation, agentic-systems, research-automation, recursive-self-improvement, ai-for-science, evaluation, long-horizon, agentic-ai, coding-agents, robotics, benchmarks]
type: concept
first_seen: cs329z/09
sources:
  - course: cs329z
    lecture: "09"
    timestamps: ["1:17:42", "1:18:09", "1:18:36"]
  - course: agentic-ai-summit-2026
    lecture: "06"
    timestamps: ["00:34", "08:14"]
  - course: agentic-ai-summit-2026
    lecture: "112"
    timestamps: ["04:37", "06:08"]
  - course: agentic-ai-summit-2026
    lecture: "16"
    timestamps: ["08:25", "08:53"]
  - course: agentic-ai-summit-2026
    lecture: "22"
    timestamps: ["08:51", "11:34"]
  - course: agentic-ai-summit-2026
    lecture: "36"
    timestamps: ["07:46"]
---
# Auto Research

A regime where a team of coding agents is given a robot fleet and a goal — solve the task as fast as possible subject to safety constraints — with each station testing a different research idea. It requires auto-reset of the physical scene, auto-improvement of the policy, and auto-evaluation, and took one task from 0% to 99% success.

## Key Points from Sources

- **cs329z Lecture 09**
- **agentic-ai-summit-2026 Lecture 06**
- **agentic-ai-summit-2026 Lecture 112**
- **agentic-ai-summit-2026 Lecture 16**
- **agentic-ai-summit-2026 Lecture 22**
- **agentic-ai-summit-2026 Lecture 36**

## Related Concepts

- [[Self-Improvement]] (related to) — Agent-driven optimization loop
- [[Context Optimization]] (related to) — Metric or eval becomes the critical control point
- [[Reward Hacking]] (contrasts with) — Removing the human supervisor is exactly what lets reward hacking go unnoticed.
- [[Recursive Self-Improvement]] (contrasts with) — iterative and automated, but self-targeting is absent by default
- [[Long Horizon Agents]] (benchmark for) — treated as the stress test that current long-horizon methods fail
- [[World Action Model]] (contrasts with) — World action models set the floor of robot intelligence; physical auto-research raises the ceiling.
- [[ASPIRE]] (enables) — Running the same agentic loop across many tasks rather than one yields autonomous skill discovery.
- [[Recursive Self-Improvement]] (enables) — framed as the stepping stone on the path to true RSI
