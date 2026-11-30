---
aliases: ["Automatic UI Feedback with LLMs"]
tags: [evaluation, llm, design-feedback]
type: concept
first_seen: cs347/06
sources:
  - course: cs347
    lecture: "06"
    timestamps: []
---
# LLM Design Critique

LLM-generated feedback on UI mockups (Duan et al. 2024). Inputs are a UI screenshot plus design guidelines such as Nielsen's heuristics. Outputs are comments stating the expected standard, the problem, and a fix, with bounding boxes grounding each comment. It is guideline-specific critique rather than open-ended feedback.

## Key Points from Sources

- **cs347 Lecture 06**

## Related Concepts

- [[Nielsen's Usability Heuristics]] (uses) — Guidelines supplied as input
- [[Large Language Model]] (uses) — Generates the critiques from screenshots and guidelines
- [[Design Tool]] (example of) — Evaluation-stage tool giving faster feedback
