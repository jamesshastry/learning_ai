---
aliases: ["environmental feedback", "synthetic feedback", "online evaluators", "fine-tuned SLM judges"]
tags: [feedback, ux-design, llm-as-judge, evals, cost, slm]
type: concept
first_seen: own-your-intelligence-2026/02
sources:
  - course: own-your-intelligence-2026
    lecture: "02"
    timestamps: ["15:16", "15:42"]
  - course: own-your-intelligence-2026
    lecture: "02"
    timestamps: ["15:47", "16:08"]
---
# Feedback Acquisition

Small or fine-tuned models used to judge every incoming trace, because running a frontier model such as Opus over all production traffic is prohibitively expensive. Alternatives are off-the-shelf models with custom prompting, or plain code when the checks are simple.

## Key Points from Sources

- **own-your-intelligence-2026 Lecture 02**
- **own-your-intelligence-2026 Lecture 02**

## Related Concepts

- [[Agent UX as Feedback Channel]] (component of) — the environmental half of the signal
- [[Cheap Judge Models]] (component of) — the synthetic half, constrained by cost
- [[Feedback Acquisition]] (component of) — makes synthetic feedback economically viable at production volume
