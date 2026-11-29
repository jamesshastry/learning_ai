---
aliases: ["context extension", "long context training", "length curriculum"]
tags: [training, long-context, positional-encoding, data]
type: concept
first_seen: cme295/03
sources:
  - course: cme295
    lecture: "03"
    timestamps: ["23:01", "26:26", "28:00"]
  - course: cmu-agents-f26
    lecture: "03"
    timestamps: ["47:00"]
---
# Long-Context Training

Training on much longer sequences than pretraining (e.g. ~4K to 128K-200K tokens for GLM-5) so the model can use far-away information. It is hard because attention is O(n^2) and because data where predictions truly depend on distant context is scarce. It relies on rescaled RoPE frequencies and curriculum learning.

## Key Points from Sources

- **cme295 Lecture 03**
- **cmu-agents-f26 Lecture 03**

## Related Concepts

- [[RoPE Extension]] (uses) — Frequencies are interpolated so long distances look familiar
- [[Mid-training]] (part of) — Performed as a midtraining stage
- [[Context Parallelism]] (enabled by) — Distributed sequence processing makes very long examples tractable.
