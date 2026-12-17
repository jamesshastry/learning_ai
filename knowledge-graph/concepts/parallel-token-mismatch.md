---
aliases: []
tags: [diffusion-llms, decoding, failure-modes]
type: concept
first_seen: cme295/08
sources:
  - course: cme295
    lecture: "08"
    timestamps: ["01:28:45", "01:29:13", "01:32:34"]
---
# Parallel Token Mismatch

A failure mode where tokens sampled together do not agree. The teddy bear sentence allows a plural subject and a singular subject with a matching verb. No position knows what another position just chose, though. So the result can mix the two good forms. The captions garble the exact bad sentence.

## Key Points from Sources

- **cme295 Lecture 08**

## Related Concepts

- [[Diffusion Language Model]] (part of) — The cost of decoding many tokens in one step
- [[Token Remasking]] (related to) — Remasking is the fix the lecture explores
