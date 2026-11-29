---
aliases: ["Bilingual Evaluation Understudy"]
tags: [evaluation, metrics, nlp, machine-translation]
type: concept
first_seen: cme295/07
sources:
  - course: cme295
    lecture: "07"
    timestamps: ["29:40", "30:24", "30:41"]
---
# BLEU

A pre-LLM machine translation metric that computes precision-like n-gram overlap between a generated translation and reference translations, with a brevity penalty so very short outputs cannot score well. Correlated with human ratings but cannot recognize paraphrases and requires human references.

## Key Points from Sources

- **cme295 Lecture 07**

## Related Concepts

- [[METEOR]] (contrasts with) — METEOR adds recall, ordering penalty, and synonym/stem matching
- [[LLM-as-a-Judge]] (contrasts with) — Judges need no reference and handle linguistic variation
