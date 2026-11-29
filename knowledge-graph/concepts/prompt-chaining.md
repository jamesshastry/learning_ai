---
aliases: ["prompt chain", "gated LLM chain"]
tags: [workflows, prompt-engineering, large-language-models]
type: concept
first_seen: scientific-computing/117
sources:
  - course: scientific-computing
    lecture: "117"
    timestamps: ["06:25", "06:43"]
---
# Prompt Chaining

A workflow in which the output of one LLM call passes through an evaluation gate; failing exits the chain, passing feeds a further LLM call, so the final output is produced by multiple sequential calls rather than one.

## Key Points from Sources

- **scientific-computing Lecture 117**

## Related Concepts

- [[Temporal Workflow]] (component of) — One of the enumerated workflow patterns.
