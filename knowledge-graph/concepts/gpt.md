---
aliases: ["Generative Pre-trained Transformer"]
tags: [architecture, application]
type: concept
first_seen: MIT15.773/08
sources:
  - course: MIT15.773
    lecture: "08"
    timestamps: ["35:00"]
---
# GPT

A decoder-only transformer pretrained via next-token prediction with causal (left-to-right) attention, suited for autoregressive text generation by producing one token at a time and feeding output back as input.

## Key Points from Sources

- **MIT15.773 Lecture 08**

## Related Concepts

- [[BERT]] (contrasts with) — GPT reads left-to-right for generation; BERT reads bidirectionally for understanding
- [[Large Language Model]] (prerequisite for) — The GPT architecture scales up to become modern large language models
