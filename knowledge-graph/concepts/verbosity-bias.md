---
aliases: ["length bias", "Length Bias"]
tags: [llm-as-a-judge, bias, evaluation, judge-bias, reward-hacking]
type: concept
first_seen: cme295/07
sources:
  - course: cme295
    lecture: "07"
    timestamps: ["46:32", "47:16"]
  - course: cs329z
    lecture: "15"
    timestamps: ["43:42", "01:12:25", "01:13:16"]
---
# Verbosity Bias

The tendency of an LLM judge to prefer a longer, more detailed response over a short, correct, and more helpful one. Mitigated by explicitly stating that length is not a criterion and adding few-shot examples to the judge prompt.

## Key Points from Sources

- **cme295 Lecture 07**
- **cs329z Lecture 15**

## Related Concepts

- [[LLM-as-Judge]] (part of) — Known judge failure mode
- [[Length-Controlled AlpacaEval]] (prerequisite for) — Debiasing method
- [[Reward Hacking]] (related to) — Length exploitation is a simple reward hack
