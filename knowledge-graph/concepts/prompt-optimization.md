---
aliases: ["automatic prompt optimization", "Automatic Prompt Engineering", "Prompt Tuning"]
tags: [prompting, agents, optimization, theory]
type: concept
first_seen: cme295/06
sources:
  - course: cme295
    lecture: "06"
    timestamps: ["01:01:35", "01:02:12", "01:02:45"]
  - course: llm-agents-f24
    lecture: "05"
    timestamps: ["26:01", "27:00", "34:00"]
---
# Prompt Optimization

Improving tool descriptions or instructions by generating actual outputs with the current prompt over a labeled set of (query, expected output) pairs, then having a second LLM compare actual and expected and rewrite the prompt until they converge. This steers the prompt toward a known target without changing model weights. Good labels are the bottleneck.

## Key Points from Sources

- **cme295 Lecture 06**
- **llm-agents-f24 Lecture 05**

## Related Concepts

- [[Function Calling]] (enables) — Produces better tool docstrings and descriptions
- [[MePro Optimizer]] (instantiation of) — MePro is a specific prompt optimization algorithm.
- [[DSPy]] (part of) — Prompt optimization is the core learning mechanism in DSPy.
