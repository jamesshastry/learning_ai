---
aliases: ["reasoning models", "thinking models", "LRMs", "LRM"]
tags: [reasoning, post-training, agents, llm, terminology]
type: concept
first_seen: cs329a/01
sources:
  - course: cs329a
    lecture: "01"
    timestamps: ["28:46", "31:36", "34:45"]
  - course: cs329a
    lecture: "08"
    timestamps: ["46:54", "47:16", "47:35"]
  - course: agentic-ai-summit-2026
    lecture: "37"
    timestamps: ["08:24"]
---
# Large Reasoning Models

Reasoning models that produce long chains of thought. They are strong but have knowledge cutoffs, and they show uncertainty words when they hit knowledge gaps. They are the base for deep research agents like Search-o1, and they degrade if many raw documents are stuffed into the context.

## Key Points from Sources

- **cs329a Lecture 01**
- **cs329a Lecture 08**
- **agentic-ai-summit-2026 Lecture 37**

## Related Concepts

- [[Test-Time Compute]] (uses) — Accuracy scales log-linearly with thinking compute
- [[Chain-of-Thought Prompting]] (uses) — Self-generated chains replace hand-written ones
- [[Search-o1]] (prerequisite for) — Search-o1 is built on top of them
- [[Knowledge Gap Uncertainty Markers]] (related to) — Their chains express gaps as uncertainty
