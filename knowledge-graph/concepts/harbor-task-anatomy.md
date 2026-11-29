---
aliases: ["environment", "solution", "test", "instruction.md"]
tags: [evals, benchmarks, sandboxes, llm-as-judge]
type: concept
first_seen: own-your-intelligence-2026/02
sources:
  - course: own-your-intelligence-2026
    lecture: "02"
    timestamps: ["11:31"]
---
# Harbor Task Anatomy

The four parts of a Harbor task: an environment defined by a Dockerfile and run in a sandbox, a golden solution for sanity checking, a test script that verifies and scores the run (code, unit tests, LLM-as-judge, or agent-as-judge), and instruction.md as the prompt given to the agent.

## Key Points from Sources

- **own-your-intelligence-2026 Lecture 02**

## Related Concepts

- [[Harbor]] (component of) — the bundled, sandbox-runnable unit Harbor executes
