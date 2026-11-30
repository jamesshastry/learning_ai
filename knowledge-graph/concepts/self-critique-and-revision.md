---
aliases: ["Critique and Revision"]
tags: [alignment, ai-feedback, self-improvement]
type: concept
first_seen: cs329a/04
sources:
  - course: cs329a
    lecture: "04"
    timestamps: ["49:03", "49:44", "51:05", "59:49"]
---
# Self-Critique and Revision

The supervised stage of Constitutional AI. A red-teaming prompt elicits an output, a critique request asks whether it violates a principle (harmful, biased, inappropriate for children), and a revision request asks for a rewrite. The revised outputs become fine-tuning data. It requires the model to both identify behaviors and follow rewrite instructions.

## Key Points from Sources

- **cs329a Lecture 04**

## Related Concepts

- [[Constitutional AI]] (component of) — The SL stage of the method
- [[Self-Consistency]] (related to) — The lecture notes that a consensus of critics can beat self-critique
