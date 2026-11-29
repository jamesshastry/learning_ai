---
aliases: ["large-scale pretraining", "175 billion parameters"]
tags: [large-language-models, scaling, training-cost]
type: concept
first_seen: scientific-computing/115
sources:
  - course: scientific-computing
    lecture: "115"
    timestamps: ["09:00", "16:01", "16:31", "17:08"]
---
# Corpus of Human Knowledge Training

Training the QKV matrices on essentially all written human knowledge from the internet and books, optimizing hundreds of billions of parameters (GPT-3 at 175 billion) via gradient-descent-like methods, at a cost of thousands of GPUs, many months, and hundreds of millions of dollars.

## Key Points from Sources

- **scientific-computing Lecture 115**

## Related Concepts

- [[Query, Key, Value Matrices]] (enables) — The corpus is what supplies the word-association probabilities learned in QKV.
