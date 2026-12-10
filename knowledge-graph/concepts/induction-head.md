---
aliases: ["induction heads"]
tags: [attention, interpretability]
type: concept
first_seen: cs312/12
sources:
  - course: cs312
    lecture: "12"
    timestamps: ["42:12", "42:28"]
---
# Induction Head

An attention head that looks back, finds an earlier position matching the current token, and copies what came after it. This track-and-copy ability is easy for attention and very hard for LSTM-style models, and many SSMs also struggle with it.

## Key Points from Sources

- **cs312 Lecture 12**

## Related Concepts

- [[Self-Attention]] (part of) — Heads that implement copy-and-track
- [[State-Space Models]] (contrasts with) — Copying is hard for recurrent state
