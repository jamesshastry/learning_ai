---
aliases: ["AWM"]
tags: [agent-memory, procedural-memory, web-agents]
type: concept
first_seen: cs329z/07
sources:
  - course: cs329z
    lecture: "07"
    timestamps: ["36:51", "38:17", "39:13"]
---
# Agent Workflow Memory

A method that runs tasks, keeps successful trajectories and prompts an LLM to induce reusable workflows (e.g. hover over the main category, then click the subcategory). Workflows are inserted into the system prompt between sessions, with no embedding lookup. It matches or beats human-written workflows on shopping, Reddit and maps tasks after about 10 to 15 examples.

## Key Points from Sources

- **cs329z Lecture 07**

## Related Concepts

- [[Procedural Memory]] (example of) — stores how-to workflows
- [[Skill Induction]] (related to) — induces reusable skills from traces
- [[Voyager]] (related to) — similar idea but more general
