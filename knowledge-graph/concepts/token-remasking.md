---
aliases: ["re-masking tokens"]
tags: [diffusion-llms, decoding, inference]
type: concept
first_seen: cme295/08
sources:
  - course: cme295
    lecture: "08"
    timestamps: ["01:30:02", "01:30:34", "01:33:15"]
---
# Token Remasking

Masking some already fixed tokens and predicting them again. The new prediction can see its neighbors, so it can repair a parallel mismatch. Random choice may remask a good token, though. Token probability does not solve it, because a wrong token can look likely in its old context. Some papers train a classifier that scores a token given the current context.

## Key Points from Sources

- **cme295 Lecture 08**

## Related Concepts

- [[Parallel Token Mismatch]] (related to) — A repair step for tokens that do not agree
- [[Diffusion Language Model]] (enables) — It gives the model a way to fix its own past output
