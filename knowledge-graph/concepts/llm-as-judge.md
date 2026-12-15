---
aliases: ["LaaJ", "LLM judge", "LLM-as-Judge", "model-based evaluation", "AI judge", "LLM as a judge", "LLM evaluator", "LLM Judge", "LM-as-a-Judge", "LLM-as-a-Judge", "Language Model as Judge", "AI Judge", "auto evals", "AI grading AI", "Model as a Judge"]
tags: [evaluation, llm-as-a-judge, monitoring, safety, methodology, verification, llm-as-judge, training, theory, llm, evals, automation]
type: concept
first_seen: cme295/07
sources:
  - course: cme295
    lecture: "07"
    timestamps: ["34:09", "35:18", "39:55", "49:25"]
  - course: cmu-agents-f26
    lecture: "15"
    timestamps: ["30:15", "31:37", "32:06"]
  - course: cs294-agentic-f25
    lecture: "04"
    timestamps: ["17:00"]
  - course: cs329a
    lecture: "01"
    timestamps: ["27:04", "45:20", "46:57"]
  - course: cs329a
    lecture: "03"
    timestamps: ["53:19", "53:25", "01:01:41"]
  - course: cs329a
    lecture: "05"
    timestamps: ["10:19", "13:15", "56:38"]
  - course: cs329z
    lecture: "15"
    timestamps: ["27:58", "31:02", "01:15:31"]
  - course: cs336
    lecture: "12"
    timestamps: ["15:00"]
  - course: llm-agents-sp25
    lecture: "02"
    timestamps: []
  - course: mit-6s191
    lecture: "07"
    timestamps: ["31:31", "32:34"]
  - course: config-2026
    lecture: "14"
    timestamps: ["12:32", "12:50"]
---
# LLM-as-Judge

Using an LLM to grade an output given the prompt, the response and a criterion, returning a (preferably binary) score plus a rationale. It needs no reference, handles linguistic variation, is flexible across tasks, and gives interpretable rationales. Its prompt is built by labeling a small set by hand, setting a precision/recall target, and hill-climbing the prompt (often via a coding agent), with structured outputs for parsing.

## Key Points from Sources

- **cme295 Lecture 07**
- **cmu-agents-f26 Lecture 15**
- **cs294-agentic-f25 Lecture 04**
- **cs329a Lecture 01**
- **cs329a Lecture 03**
- **cs329a Lecture 05**
- **cs329z Lecture 15**
- **cs336 Lecture 12**
- **llm-agents-sp25 Lecture 02**
- **mit-6s191 Lecture 07**
- **config-2026 Lecture 14**

## Related Concepts

- [[Grammar-Constrained Decoding]] (uses) — Structured outputs guarantee a parseable score and rationale
- [[Cohen's Kappa]] (related to) — Must be calibrated against human ratings
- [[Position Bias]] (related to) — One of several systematic judge biases
- [[Agent Safety]] (related to) — A judge that misses reward hacking leaves suspicious behavior in place.
- [[Human Graders]] (approximates) — LLM judges are cheaper but less reliable than human evaluators
- [[Verifier]] (related to) — Soft alternative for domains lacking checkable answers
- [[Agentic Workflow]] (component of) — Evaluator role in a workflow
- [[Verifier]] (example of) — A prompt-based verifier
- [[Weaver]] (component of) — Included in the ensemble pool
- [[Self-Consistency]] (related to) — Combined with it to form the LATS value
- [[Step-Level Process Reward]] (enables) — Produces the per-step rewards in SWiRL
- [[Code-Based Graders]] (contrasts with) — Cheap deterministic alternative with low nuance
- [[Human Graders]] (related to) — The gold standard the judge tries to emulate
- [[Agent-as-a-Judge]] (prerequisite for) — Judge extended with tool use
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
- [[LLM Evaluation]] (component of) — LLM-as-judge is a metric strategy used within systematic LLM evaluation.
- [[Grader Calibration]] (uses) — its reliability depends on calibrated human labels
- [[Grader Miscalibration]] (related to) — miscalibrated graders propagate noise at scale
