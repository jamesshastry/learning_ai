---
aliases: ["lost-in-the-middle"]
tags: [rag, long-context, evaluation]
type: concept
first_seen: cs329z/04
sources:
  - course: cs329z
    lecture: "04"
    timestamps: ["04:54", "05:02", "05:54"]
---
# Lost in the Middle

The finding (Liu et al., 2023) that accuracy is U-shaped in the position of the relevant document: high at the start or end of the context and worse in the middle. GPT-3.5-Turbo with a mid-context gold document drops back to near closed-book level (about 56%, versus about 88.5% with the oracle alone). It shows models cannot reliably use long context.

## Key Points from Sources

- **cs329z Lecture 04**

## Related Concepts

- [[Position Bias]] (example of) — Position effects in retrieved-document use
- [[Needle in a Haystack Test]] (related to) — Same failure shown with a planted fact at varying depth
- [[RAG]] (related to) — Reader-side failure of RAG
