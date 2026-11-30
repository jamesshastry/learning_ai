---
aliases: ["workflows versus agents"]
tags: [systems, agents, architecture]
type: concept
first_seen: cs329z/01
sources:
  - course: cs329z
    lecture: "01"
    timestamps: ["56:02", "56:30", "57:37"]
---
# Workflow vs. Agent

The key system-layer design choice of who decides the steps. In a workflow, code fixes the order (Agentless, AlphaCode 2) and the LLM works inside each stage; in an agent the LLM picks the next step (SWE-agent chooses files, commands, and when to stop). Agents are more flexible but push more responsibility to the model; workflows can still be very strong.

## Key Points from Sources

- **cs329z Lecture 01**

## Related Concepts

- [[SWE-agent]] (example of) — LLM chooses what to open and run
- [[Compound AI Systems]] (part of) — Both are compound AI systems
