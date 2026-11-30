---
aliases: ["STaR", "Self-Taught Reasoner"]
tags: [reasoning, self-improvement, fine-tuning, bootstrapping]
type: concept
first_seen: cs329a/06
sources:
  - course: cs329a
    lecture: "06"
    timestamps: ["17:46", "26:00", "28:58"]
  - course: cs329z
    lecture: "09"
    timestamps: ["17:53", "18:37", "19:04"]
---
# Self-Taught Reasoner

A method (Zelikman et al., 2022) that rejection-samples reasoning traces. The model generates rationale and answer for a question. Correct traces become training examples. For wrong answers it is given the correct answer as a hint and regenerates a rationale. The model is then fine-tuned on these traces.

## Key Points from Sources

- **cs329a Lecture 06**
- **cs329z Lecture 09**

## Related Concepts

- [[Rationalization]] (uses) — Hinted rationales recover training signal from failed problems
- [[Chain-of-Thought Prompting]] (uses) — Rationales are step-by-step reasoning chains
- [[Supervised Fine-Tuning]] (uses) — Each iteration fine-tunes on the filtered rationales
- [[Rejection Sampling]] (related to) — Keeping only correct outputs is a form of rejection sampling
- [[Bootstrap Few-Shot]] (contrasts with) — Bootstrap Few-Shot puts traces in context instead of fine-tuning
- [[Rejection Sampling]] (uses) — Keeps rationales that reach the correct answer
