---
aliases: ["LaaJ", "LLM judge", "LLM-as-Judge", "model-based evaluation", "AI judge", "LLM Judge", "AI Judge"]
tags: [evaluation, llm-as-a-judge, methodology, training, theory, llm]
type: concept
first_seen: cme295/07
sources:
  - course: cme295
    lecture: "07"
    timestamps: ["34:09", "35:18", "39:55", "49:25"]
  - course: cs294-agentic-f25
    lecture: "04"
    timestamps: ["17:00"]
  - course: cs336
    lecture: "12"
    timestamps: ["15:00"]
  - course: llm-agents-sp25
    lecture: "02"
    timestamps: []
  - course: mit-6s191
    lecture: "07"
    timestamps: ["31:31", "32:34"]
---
# LLM-as-Judge

Using an LLM to grade an output given the prompt, the response and a criterion, returning a (preferably binary) score plus a rationale. It needs no reference, handles linguistic variation, is flexible across tasks, and gives interpretable rationales. Its prompt is built by labeling a small set by hand, setting a precision/recall target, and hill-climbing the prompt (often via a coding agent), with structured outputs for parsing.

## Key Points from Sources

- **cme295 Lecture 07**
- **cs294-agentic-f25 Lecture 04**
- **cs336 Lecture 12**
- **llm-agents-sp25 Lecture 02**
- **mit-6s191 Lecture 07**

## Related Concepts

- [[Grammar-Constrained Decoding]] (uses) — Structured outputs guarantee a parseable score and rationale
- [[Cohen's Kappa]] (related to) — Must be calibrated against human ratings
- [[Position Bias]] (related to) — One of several systematic judge biases
- [[Human Evaluation]] (approximates) — LLM judges are cheaper but less reliable than human evaluators
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
- [[LLM Evaluation]] (component of) — LLM-as-judge is a metric strategy used within systematic LLM evaluation.
