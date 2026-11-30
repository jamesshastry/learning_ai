---
aliases: ["order bias", "Order Bias"]
tags: [llm-as-a-judge, bias, evaluation, judge-bias, llm-as-judge]
type: concept
first_seen: cme295/07
sources:
  - course: cme295
    lecture: "07"
    timestamps: ["45:04", "45:46", "46:12"]
  - course: cs329z
    lecture: "15"
    timestamps: ["53:59", "54:28", "01:11:38"]
---
# Position Bias

The tendency of an LLM judge comparing response A and response B to favor a particular position, the one associated with higher quality in its training, regardless of content. Mitigated by asking twice with the order swapped and checking whether the verdict changes.

## Key Points from Sources

- **cme295 Lecture 07**
- **cs329z Lecture 15**

## Related Concepts

- [[LLM-as-Judge]] (part of) — Known judge failure mode
- [[Verbosity Bias]] (related to) — Another content-independent judge bias
- [[LLM-as-Judge]] (related to) — A known judge failure mode
- [[Pointwise vs. Pairwise Judging]] (related to) — Pairwise judging is exposed to it
