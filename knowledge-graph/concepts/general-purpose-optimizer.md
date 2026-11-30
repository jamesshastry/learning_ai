---
aliases: ["general-purpose optimizer", "AlphaEvolve"]
tags: [optimization, ai-for-science, applications, feedback-signals, black-box-optimization]
type: concept
first_seen: agentic-ai-summit-2026/04
sources:
  - course: agentic-ai-summit-2026
    lecture: "04"
    timestamps: ["07:54"]
  - course: agentic-ai-summit-2026
    lecture: "112"
    timestamps: ["06:29"]
---
# General-Purpose Optimizer

An optimizer that relies on no specialized signal such as gradients and needs only measurable feedback from its optimization target. More general than black-box methods like hill climbing because the feedback need not be quantitative — rubric evaluations or reasoning targets qualify alongside accuracy and cost.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 04**
- **agentic-ai-summit-2026 Lecture 112**

## Related Concepts

- [[Autonomous Discovery Loop]] (component of) — powers the execution stage alongside Gemini Robotics
- [[Self-Optimizing Optimizer]] (enables) — generality plus self-reported performance feedback is all that is needed to point it at itself
- [[Recursive Self-Improvement]] (contrasts with) — on its own it is only standard iterative optimization, not RSI
