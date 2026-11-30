---
aliases: ["Parametric Memory"]
tags: [agent-memory, fine-tuning]
type: concept
first_seen: cs329z/07
sources:
  - course: cs329z
    lecture: "07"
    timestamps: ["17:03", "19:21", "19:33"]
---
# Parametric vs Context Memory

A distinction on where information is memorized: in model weights (pretrained facts, instruction following, fine-tuned skills) or in the context (retrieved facts, skills and conversations assembled by a context manager). Context generally overrides parametric knowledge unless something is deeply fine-tuned. Context is preferable for small fact sets, while weight updates can pay off for procedures.

## Key Points from Sources

- **cs329z Lecture 07**

## Related Concepts

- [[Non-Parametric Memory]] (contrasts with) — context memory is non-parametric
- [[Procedural Memory]] (related to) — RL can update procedural knowledge in weights
