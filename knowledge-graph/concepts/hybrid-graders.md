---
aliases: ["Combined Graders", "hybrid grading"]
tags: [graders, evaluation, grading, llm-as-judge, human-review]
type: concept
first_seen: cs329z/15
sources:
  - course: cs329z
    lecture: "15"
    timestamps: ["30:36"]
  - course: agentic-ai-summit-2026
    lecture: "133"
    timestamps: ["10:43"]
---
# Hybrid Graders

Real evals combine graders: deterministic tests where possible, LM judges where necessary, and humans judiciously. Results can be aggregated as all-must-pass, weighted to a threshold, or calibrated by having humans spot-check the LM judge to maintain agreement.

## Key Points from Sources

- **cs329z Lecture 15**
- **agentic-ai-summit-2026 Lecture 133**

## Related Concepts

- [[Code-Based Graders]] (composes) — Deterministic component
- [[LLM-as-Judge]] (composes) — Flexible component
- [[Human Graders]] (composes) — Calibration component
