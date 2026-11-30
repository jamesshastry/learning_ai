---
aliases: ["GEval"]
tags: [llm-as-judge, nlg-evaluation, phase-1]
type: concept
first_seen: cs329z/15
sources:
  - course: cs329z
    lecture: "15"
    timestamps: ["32:21", "34:11", "35:25"]
---
# G-Eval

A GPT-4 based evaluator for NLG that is given a criterion such as coherence, writes its evaluation steps, then outputs a 1-5 score. The final score is the probability- weighted average over 1-5 to smooth run-to-run variance. It reached 0.514 Spearman with humans on summarization, beating n-gram metrics, with an early hint of bias toward LLM-written text.

## Key Points from Sources

- **cs329z Lecture 15**

## Related Concepts

- [[LLM-as-Judge]] (example of) — Phase 1 replacing NLP metrics
- [[Verbosity Bias]] (related to) — Early warning of preference for certain text
