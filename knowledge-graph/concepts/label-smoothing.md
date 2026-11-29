---
aliases: []
tags: [training, regularization]
type: concept
first_seen: cme295/01
sources:
  - course: cme295
    lecture: "01"
    timestamps: ["01:26:01", "01:27:08"]
---
# Label Smoothing

Softens one-hot targets, e.g. 90% on the correct next token and 10% spread over the rest of the vocabulary, reflecting that language admits many valid completions. Helped generalization and improved BLEU in the original Transformer's translation results.

## Key Points from Sources

- **cme295 Lecture 01**

## Related Concepts

- [[Dropout]] (related to) — Both are regularization tricks used in the original Transformer
