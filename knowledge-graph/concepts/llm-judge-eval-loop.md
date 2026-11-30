---
aliases: ["evaluation agent", "grading agent", "benchmark orchestrator", "automated evals", "continuous evals", "Green Agent"]
tags: [evaluation, agents, infrastructure, evals, llm-as-judge, agent-quality, automation]
type: concept
first_seen: cs294-agentic-f25/04
sources:
  - course: cs294-agentic-f25
    lecture: "04"
    timestamps: ["01:05:07"]
  - course: agentic-ai-summit-2026
    lecture: "117"
    timestamps: ["12:39", "13:03"]
---
# LLM-Judge Eval Loop

An automated evaluation pipeline where LLM judges score agent output and pass it to an evaluation agent that compares against a rubric, iterating continuously without engineers in the loop once code is built, reviewed, and checked in.

## Key Points from Sources

- **cs294-agentic-f25 Lecture 04**
- **agentic-ai-summit-2026 Lecture 117**

## Related Concepts

- [[White Agent]] (evaluates) — Green agents test participant/white agents on benchmark tasks
- [[Ironclad Agent Framework]] (component of) — continuous evals are part of the infrastructure surrounding the framework
