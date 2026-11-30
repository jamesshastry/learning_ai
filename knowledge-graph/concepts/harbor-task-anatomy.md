---
aliases: ["Harbor task format", "environment", "solution", "test", "instruction.md"]
tags: [task-format, agent-evaluation, evals, benchmarks, sandboxes, llm-as-judge]
type: concept
first_seen: cs329z/10
sources:
  - course: cs329z
    lecture: "10"
    timestamps: ["27:55", "28:09", "28:54"]
  - course: own-your-intelligence-2026
    lecture: "02"
    timestamps: ["11:31"]
---
# Harbor Task Anatomy

The four parts of a Harbor task: an environment defined by a Dockerfile and run in a sandbox, a golden solution for sanity checking, a test script that verifies and scores the run (code, unit tests, LLM-as-judge, or agent-as-judge), and instruction.md as the prompt given to the agent.

## Key Points from Sources

- **cs329z Lecture 10**
- **own-your-intelligence-2026 Lecture 02**

## Related Concepts

- [[Verifier]] (composes) — The tests directory holds the verifier logic
- [[Oracle Agent]] (uses) — The solution is what the Oracle agent executes
- [[Harbor]] (component of) — the bundled, sandbox-runnable unit Harbor executes
