---
aliases: ["rubric grading", "rubric evaluation", "LLM judge with a rubric", "structured criteria evaluation"]
tags: [evaluation, benchmarks, knowledge-work, research, llm-judge, rubrics, methodology, training, evals]
type: concept
first_seen: cme295/07
sources:
  - course: cme295
    lecture: "07"
    timestamps: ["01:19:17", "01:20:30"]
  - course: cmu-agents-f26
    lecture: "10"
    timestamps: ["16:44", "17:37"]
  - course: cmu-agents-f26
    lecture: "17"
    timestamps: ["35:59", "36:20"]
  - course: cs294-agentic-f25
    lecture: "05"
    timestamps: ["08:27"]
  - course: config-2026
    lecture: "14"
    timestamps: ["12:00", "15:19"]
---
# Rubric-Based Evaluation

Projecting an open-ended artifact (e.g., an Excel model or report) onto measurable properties and checking each against a golden set, typically with an LLM judge, then aggregating the per-property scores. Used for knowledge-work benchmarks. Hard-to-define aspects like presentation quality fall back to pairwise comparison.

## Key Points from Sources

- **cme295 Lecture 07**
- **cmu-agents-f26 Lecture 10**
- **cmu-agents-f26 Lecture 17**
- **cs294-agentic-f25 Lecture 05**
- **config-2026 Lecture 14**

## Related Concepts

- [[LLM-as-Judge]] (uses) — The judge checks each rubric property
- [[Evolving Rubrics]] (enables) — Rubric scores can also serve as the reward for RL.
- [[Self-Bias in LLM Judges]] (related to) — A rubric does not remove the bias of the model doing the judging.
- [[LLM-as-Judge]] (provides input for) — Rubrics structure the grading process for LLM or human judges
- [[Data Synthesis]] (enables) — High-quality rubrics on seed examples enable scalable synthetic data generation
- [[Grader Calibration]] (prerequisite for) — a written rubric is necessary but not sufficient without calibration
