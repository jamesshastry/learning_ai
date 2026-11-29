---
aliases: ["LLM-guided symbolic execution"]
tags: [symbolic-execution, testing, code-translation]
type: concept
first_seen: agentic-ai-summit-2026/137
sources:
  - course: agentic-ai-summit-2026
    lecture: "137"
    timestamps: ["04:53"]
---
# LLM-Driven Symbolic Execution

Using an LLM together with symbolic execution to generate a test suite from the input program in a code-translation pipeline, so the suite can be run against the translated output to check semantic equivalence without a separate written specification.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 137**

## Related Concepts

- [[Semantic Equivalence]] (enables) — the generated test suite is the practical equivalence check on translated code
- [[Autoformalization]] (contrasts with) — applies the same alignment idea to code rather than mathematics, with the program as its own spec
