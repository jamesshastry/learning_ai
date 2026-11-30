---
aliases: ["LLMCompiler"]
tags: [agents, planning, parallel-execution, agent-frameworks, llm-compiler, self-healing-agents]
type: concept
first_seen: cs329z/06
sources:
  - course: cs329z
    lecture: "06"
    timestamps: ["52:14", "52:33", "53:07"]
  - course: agentic-ai-summit-2026
    lecture: "46"
    timestamps: ["04:11"]
---
# LLM Compiler

A plan-then-execute pattern like ReWOO that compiles a user request into a directed acyclic graph of tool and LLM calls, executes independent nodes in parallel, and dynamically replans when an external verifier reports failure. It reduces latency while preserving accuracy, and today's parallel tool calling and code generation largely subsume it.

## Key Points from Sources

- **cs329z Lecture 06**
- **agentic-ai-summit-2026 Lecture 46**

## Related Concepts

- [[ReWOO]] (related to) — Extends the idea with parallelism and replanning
- [[CodeAct]] (related to) — Generating a program is a more flexible form of the same compile idea
- [[Long-Horizon Enterprise Workflow]] (enables) — step-level decomposition is what makes hundred-step runs survivable
