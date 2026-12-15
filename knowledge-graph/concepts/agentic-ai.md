---
aliases: ["AI Agent", "Tool-Using LLM", "AI agent", "true agent"]
tags: [architecture, deployment, llm, agentic-ai, large-language-models, reinforcement-learning]
type: concept
first_seen: mit-6s191/07
sources:
  - course: mit-6s191
    lecture: "07"
    timestamps: ["36:22", "44:34"]
  - course: scientific-computing
    lecture: "117"
    timestamps: ["00:09", "04:13", "08:34"]
---
# Agentic AI

An AI system where an LLM is augmented with tools (functions, APIs) that enable it to take real-world actions on behalf of users, such as sending emails, scheduling appointments, or querying external data sources. Amplifies both capabilities and safety risks.

## Key Points from Sources

- **mit-6s191 Lecture 07**
- **scientific-computing Lecture 117**

## Related Concepts

- [[Safety Drift]] (amplified by) — Agentic systems amplify safety risks because actions have real-world consequences.
- [[Transfer Learning]] (composes) — The observe-act-reward structure of an agent is reinforcement learning embedded in an LLM.
- [[Workflow Orchestration]] (contrasts with) — Workflows never take actions on or get feedback from the environment.
