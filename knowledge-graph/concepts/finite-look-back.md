---
aliases: ["receding memory", "context window", "finite sequence length n"]
tags: [context-window, memory, recurrent-neural-networks]
type: concept
first_seen: scientific-computing/114
sources:
  - course: scientific-computing
    lecture: "114"
    timestamps: ["08:47", "14:08", "14:36"]
---
# Finite Look-Back

The fixed number of prior words (perhaps 40-100) an RNN-class model can condition on. Deliberately receding rather than infinite, but it means a dog described two paragraphs earlier is unreachable and effectively forgotten.

## Key Points from Sources

- **scientific-computing Lecture 114**

## Related Concepts

- [[Attention Mechanism]] (contrasts with) — the limitation that motivates the transformer
