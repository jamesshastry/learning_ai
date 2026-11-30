---
aliases: ["Agent as a Judge"]
tags: [agent-as-a-judge, llm-as-judge, agents]
type: concept
first_seen: cs329z/15
sources:
  - course: cs329z
    lecture: "15"
    timestamps: ["01:00:35", "01:01:24", "01:10:00"]
---
# Agent-as-a-Judge

A judge that is itself an agent: it explores the workspace by locating files, reading, searching and checking the trajectory to verify requirements. On DevAI (55 tasks, 365 hierarchical requirements) it reaches about 90% agreement with human experts vs. about 70% for LLM-as-a-Judge, at about 97% less time and cost than three experts.

## Key Points from Sources

- **cs329z Lecture 15**

## Related Concepts

- [[LLM-as-Judge]] (example of) — Agentic extension of the judge
- [[Trajectory-Based Evaluation]] (uses) — Reads the agent's trajectory as evidence
