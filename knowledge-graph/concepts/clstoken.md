---
aliases: ["CLS token", "class token", "CLS"]
tags: [transformer, architecture, classification]
type: concept
first_seen: cs4756/25
sources:
  - course: cs4756
    lecture: "25"
    timestamps: []
---
# cls_token

A special learnable token prepended to the input sequence. After transformer processing, its output embedding attends to all other tokens and serves as a global sequence representation, used for classification or as a conditioning signal.


## Key Points from Sources

- **cs4756 Lecture 25**

## Related Concepts

- [[vision_transformer]] (used in)
- [[action_chunking]] (used in)
