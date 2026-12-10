---
aliases: ["Coding Agents", "LLM Coding Agents", "coding agents", "Software Engineering Agent", "Coding Agent"]
tags: [application, optimization, infrastructure, agents, coding, coding-agents, terminal, theory, tooling]
type: concept
first_seen: cs153/03
sources:
  - course: cs153
    lecture: "03"
    timestamps: ["10:46", "11:35", "17:05", "21:36"]
  - course: cs329a
    lecture: "01"
    timestamps: ["41:30", "48:09", "54:03"]
  - course: cs329z
    lecture: "18"
    timestamps: ["04:33", "04:59", "05:30"]
  - course: llm-agents-sp25
    lecture: "05"
    timestamps: []
  - course: config-2026
    lecture: "13"
    timestamps: ["01:34", "16:44", "17:34"]
---
# AI Coding Agents

A ReAct agent set up for the terminal. The environment is a command line, the actions are bash commands, and the observations are standard output plus any changes to files. It is evaluated on tasks that can be done in a terminal, such as fixing a GitHub issue or writing a codebase from scratch.

## Key Points from Sources

- **cs153 Lecture 03**
- **cs329a Lecture 01**
- **cs329z Lecture 18**
- **llm-agents-sp25 Lecture 05**
- **config-2026 Lecture 13**

## Related Concepts

- [[1000x Productivity for Founders]] (enables) — These agents are direct enablers of the 1000x productivity.
- [[Agentic Computing]] (part of) — AI coding agents are a specific type of agent within an agentic system.
- [[Skillify]] (prerequisite for) — Agents execute skills created through the skillify process.
- [[Verifier]] (uses) — Unit tests supply feedback
- [[Agent]] (example of) — Most reliable real-world agent category
- [[ReAct]] (part of) — A coding agent is ReAct with a terminal as the environment
- [[Agent-Computer Interface]] (related to) — The interface decides how the agent touches the terminal
- [[SWE-bench]] (related to) — Main early task setting for coding agents
- [[Vibe Coding]] (enables) — the tool designers and POs use to prototype
