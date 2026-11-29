---
aliases: ["order bias"]
tags: [llm-as-a-judge, bias, evaluation]
type: concept
first_seen: cme295/07
sources:
  - course: cme295
    lecture: "07"
    timestamps: ["45:04", "45:46", "46:12"]
---
# Position Bias

The tendency of an LLM judge comparing response A and response B to favor a particular position, the one associated with higher quality in its training, regardless of content. Mitigated by asking twice with the order swapped and checking whether the verdict changes.

## Key Points from Sources

- **cme295 Lecture 07**

## Related Concepts

- [[LLM-as-a-Judge]] (part of) — Known judge failure mode
- [[Verbosity Bias]] (related to) — Another content-independent judge bias
