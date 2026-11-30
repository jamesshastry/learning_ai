---
aliases: ["LLM", "language model"]
tags: [architecture, theory, language-models, outlook]
type: concept
first_seen: MIT15.773/09
sources:
  - course: MIT15.773
    lecture: "09"
    timestamps: ["00:00"]
  - course: cs221
    lecture: "20"
    timestamps: ["04:47", "11:13", "12:52"]
---
# Large Language Model

A transformer decoder with billions of parameters trained on internet-scale text via next-token prediction, exhibiting emergent abilities like in-context learning and chain-of-thought reasoning that appear only at sufficient scale.

## Key Points from Sources

- **MIT15.773 Lecture 09**
- **cs221 Lecture 20**

## Related Concepts

- [[In-Context Learning]] (enables) — LLMs exhibit in-context learning as an emergent ability at scale
- [[RAG]] (related to) — RAG extends LLMs by grounding responses in retrieved external documents
- [[Test-Time Compute]] (uses) — Reasoning models spend extra tokens at inference
- [[Markov Decision Process]] (related to) — RL post-training casts generation as a policy
