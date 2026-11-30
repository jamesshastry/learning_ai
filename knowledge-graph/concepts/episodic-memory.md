---
aliases: ["trajectory memory", "episodic memory", "episodic agent memory", "Episode Memory"]
tags: [agents, memory, data, agent-memory, memory-types]
type: concept
first_seen: cmu-agents-f26/04
sources:
  - course: cmu-agents-f26
    lecture: "04"
    timestamps: ["07:00", "40:00"]
  - course: cs329z
    lecture: "01"
    timestamps: ["44:54", "45:35", "51:41"]
  - course: cs329z
    lecture: "07"
    timestamps: ["08:31", "11:59"]
---
# Episodic Memory

Memory of the agent's past behavior, typically the raw logs of trajectories, tool calls, observations or prior conversations. It is kept even when facts and skills are distilled from it, because those conversions are lossy and raw logs allow recovery from a bad choice of what to remember. The Generative Agents memory stream is the canonical example.

## Key Points from Sources

- **cmu-agents-f26 Lecture 04**
- **cs329z Lecture 01**
- **cs329z Lecture 07**

## Related Concepts

- [[Skill Induction]] (prerequisite for) — Episodes provide evidence from which reusable skills can be generalized.
- [[Generative Agents]] (example of) — Smallville memory stream
- [[Semantic Memory]] (contrasts with) — Raw events versus synthesized knowledge
- [[Generative Agents]] (related to) — memory stream is an episodic log
- [[MemGPT]] (related to) — recall storage plays an episodic role
