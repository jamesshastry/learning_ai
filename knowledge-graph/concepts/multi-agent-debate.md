---
aliases: ["LLM debate"]
tags: [multi-agent-systems, debate, test-time-compute, multi-agent, reasoning]
type: concept
first_seen: cmu-agents-f26/18
sources:
  - course: cmu-agents-f26
    lecture: "18"
    timestamps: ["14:42", "15:27"]
  - course: cs329z
    lecture: "01"
    timestamps: ["40:49", "41:34", "41:45"]
---
# Multi-Agent Debate

Multiple agents solve the same task and, after each round, read each other's reasoning and debate before a final decision. It helped when individual models were weak; with strong models the lecture suggests its value lies more in efficiency or data access control than accuracy.

## Key Points from Sources

- **cmu-agents-f26 Lecture 18**
- **cs329z Lecture 01**

## Related Concepts

- [[Debate for Supervision]] (related to) — Both use argument, but one seeks agreement and the other helps a judge decide.
- [[Agent Orchestrator]] (related to) — Both are multi-agent patterns, debate versus orchestrator (Magentic-One)
- [[Self-Consistency]] (related to) — Both aggregate diverse reasoning to improve answers
