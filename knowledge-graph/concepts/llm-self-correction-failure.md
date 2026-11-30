---
aliases: ["Large Language Models Cannot Self-Correct Reasoning Yet", "Self-Correction Limitation"]
tags: [reasoning, evaluation, self-correction, limitation, safety]
type: concept
first_seen: cs329z/06
sources:
  - course: cs329z
    lecture: "06"
    timestamps: ["40:53", "41:37", "41:57"]
  - course: llm-agents-f24
    lecture: "01"
    timestamps: ["53:42", "54:39", "55:20", "57:09"]
---
# LLM Self-Correction Failure

The finding that prompting a capable LLM to review and correct its own answers, with no external feedback, lowered accuracy on GSM8K and CommonsenseQA once baselines are set correctly. It predates reasoning models that self-correct inside their reasoning traces, so explicit self-reflection steps should be benchmarked before use.

## Key Points from Sources

- **cs329z Lecture 06**
- **llm-agents-f24 Lecture 01**

## Related Concepts

- [[Reflexion]] (contrasts with) — Reflexion works around it with external feedback
- [[Self-Consistency]] (contrasts with) — Self-consistency improves via sampling diversity; self-correction fails via iterative revision.
- [[Self-Debug]] (contrasts with) — Self-debug succeeds because unit tests provide oracle feedback that general reasoning lacks.
