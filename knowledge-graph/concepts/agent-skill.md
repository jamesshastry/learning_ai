---
aliases: ["skills", "skill package", "procedural memory", "microagents", "Runbooks (AI)", "Agent Skills", "SKILL.md", "Skill Files", "custom skill", "agentic skill", "Skills (Agentic Systems)"]
tags: [agents, coding-agents, memory, tools, skills, context, architecture, application, infrastructure, agent-memory, procedural-memory, filesystem, agent-skills, steering, knowledge-capture, ai-workflow, prompting, verification, reuse]
type: concept
first_seen: cme295/06
sources:
  - course: cme295
    lecture: "06"
    timestamps: ["01:36:54", "01:37:04", "01:37:27"]
  - course: cmu-agents-f26
    lecture: "04"
    timestamps: ["15:01", "45:13"]
  - course: cmu-agents-f26
    lecture: "14"
    timestamps: ["34:04", "34:15", "34:56"]
  - course: cs153
    lecture: "03"
    timestamps: ["00:00", "18:56", "20:05", "21:11", "24:53", "30:23"]
  - course: cs329z
    lecture: "07"
    timestamps: ["41:22", "42:49", "43:58"]
  - course: config-2026
    lecture: "01"
    timestamps: ["18:28", "18:48", "19:19"]
  - course: config-2026
    lecture: "02"
    timestamps: ["02:59", "03:05", "19:30", "19:57"]
  - course: config-2026
    lecture: "06"
    timestamps: ["04:45", "05:00", "07:38"]
  - course: config-2026
    lecture: "07"
    timestamps: ["11:28", "16:52", "17:04"]
  - course: config-2026
    lecture: "10"
    timestamps: ["13:02", "18:05"]
  - course: config-2026
    lecture: "11"
    timestamps: ["12:33", "14:32", "16:31"]
  - course: config-2026
    lecture: "12"
    timestamps: ["06:05", "08:29", "13:04"]
  - course: config-2026
    lecture: "13"
    timestamps: ["05:18", "05:28", "16:44"]
  - course: config-2026
    lecture: "16"
    timestamps: ["07:41", "08:01"]
---
# Agent Skill

A folder containing a recipe for a workflow you repeat: a prompt plus any scripts or tool calls it needs, so you don't have to describe the task again each time. The efficient way to create one is to do the workflow end to end once and ask the coding agent to turn it into a skill. It sits alongside AGENTS.md, a standard rules file loaded at every session.

## Key Points from Sources

- **cme295 Lecture 06**
- **cmu-agents-f26 Lecture 04**
- **cmu-agents-f26 Lecture 14**
- **cs153 Lecture 03**
- **cs329z Lecture 07**
- **config-2026 Lecture 01**
- **config-2026 Lecture 02**
- **config-2026 Lecture 06**
- **config-2026 Lecture 07**
- **config-2026 Lecture 10**
- **config-2026 Lecture 11**
- **config-2026 Lecture 12**
- **config-2026 Lecture 13**
- **config-2026 Lecture 16**

## Related Concepts

- [[Agentic Harness]] (part of) — Skills are a harness-level way to package workflows
- [[Progressive Disclosure]] (related to) — Skill packages are commonly indexed compactly and loaded on demand.
- [[Single-Agent System]] (enables) — With MCP tools, skills pull in the right context at the right time for one agent.
- [[Agentic Computing]] (part of) — Skills are fundamental building blocks of agentic systems.
- [[Software Development Automations]] (enables) — Skills enable automation of complex workflows through agents.
- [[Skillify]] (prerequisite for) — Skills are created and refined through the skillify process.
- [[Procedural Memory]] (example of) — skills as procedural memory
- [[Memory Systems (Agentic Systems)]] (part of) — filesystem-based memory
- [[Progressive Disclosure]] (uses) — large reference sections load only when needed
- [[Per-Agent Skill Compilation]] (related to) — the proposed way to maintain skills without surrendering judgment
- [[Tacit Expertise Harvesting]] (related to) — skills capture best practices that otherwise live in people's heads
- [[Skill Composition]] (enables) — skills are the units that compose
- [[Write-As-Me Skill]] (example of) — one of the skills built in the talk
- [[Context Engineering]] (part of) — skills are the packaging layer for personal context
- [[Design System Compliance Check]] (enables) — the compliance check is packaged as a skill
- [[Markdown as Agent Interface]] (uses) — skills are written in Markdown
- [[Prototyping Playground]] (component of) — skills make the playground fast to iterate in
- [[Multi-Pass Component Implementation]] (enables) — the implementation skill encodes the staged passes
- [[Design-to-Code Visual Verification]] (enables) — the review skill encodes the screenshot comparison
- [[PM Operating System]] (component of) — skills are the apps PMOS ships and users add
- [[Prompt Engineering]] (related to) — a skill begins as a prompt saved for reuse
- [[Local Agent Orchestra]] (enables) — shared skills are what turn individual agent use into a team practice
- [[Cloud Agent Orchestration]] (enables) — cloud automations reuse the exact skills run locally
- [[Team Plugin Marketplace]] (related to) — skills are shared beyond one repo through marketplaces
