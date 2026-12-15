---
aliases: ["LLM Chains", "AI Chains", "prompt chain", "gated LLM chain"]
tags: [agents, workflows, design-patterns, llm, crowdsourcing, prompting, human-ai-interaction, prompt-engineering, large-language-models, model-chaining, ai-workflow]
type: concept
first_seen: cs329a/01
sources:
  - course: cs329a
    lecture: "01"
    timestamps: ["45:47", "45:55"]
  - course: cs329z
    lecture: "06"
    timestamps: ["07:55", "09:00"]
  - course: cs347
    lecture: "08"
    timestamps: []
  - course: cs347
    lecture: "11"
    timestamps: []
  - course: scientific-computing
    lecture: "117"
    timestamps: ["06:25", "06:43"]
  - course: config-2026
    lecture: "03"
    timestamps: ["06:18", "17:22"]
---
# Prompt Chaining

A workflow pattern that decomposes a larger task into a series of smaller LLM calls, optionally with a programmatic gate (if/else check) between steps. It trades latency for accuracy, since two calls are usually slower than one, and helps when the task benefits from decomposition. Example: extract events from an email, then pick an emoji, instead of one combined prompt.

## Key Points from Sources

- **cs329a Lecture 01**
- **cs329z Lecture 06**
- **cs347 Lecture 08**
- **cs347 Lecture 11**
- **scientific-computing Lecture 117**
- **config-2026 Lecture 03**

## Related Concepts

- [[Agentic Workflow]] (component of) — Basic pattern
- [[Routing Workflow]] (related to) — Another of Anthropic's five workflow patterns
- [[STORM]] (part of) — STORM chains topic, survey, and outline steps
- [[Crowdsourcing Workflow]] (related to) — Direct analogue from human crowd work to LLM calls
- [[Vibe Coding]] (contrasts with) — Structured, inspectable steps vs. unexamined generation
- [[Threshold and Ceiling]] (related to) — Adds structure and control without lowering the ceiling
- [[Workflow Orchestration]] (component of) — One of the enumerated workflow patterns.
- [[Node-Based AI Workflow]] (component of) — the chain laid out on a canvas
