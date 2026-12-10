---
aliases: ["eval memorization", "Test Set Contamination"]
tags: [evaluation, memorization, durability, data, contamination, training]
type: concept
first_seen: cs329z/11
sources:
  - course: cs329z
    lecture: "11"
    timestamps: ["01:21:18", "01:21:38"]
  - course: cs329z
    lecture: "13"
    timestamps: ["1:18:41", "1:19:10", "1:20:05"]
  - course: cs329z
    lecture: "16"
    timestamps: ["08:56", "09:35", "10:24"]
  - course: cs336
    lecture: "12"
    timestamps: ["15:00"]
---
# Benchmark Contamination

Test problems appearing in the model's pretraining or fine-tuning data, so success may reflect memorization. SWE-bench draws on public GitHub repos and drew contamination complaints. Mitigations covered include private test splits (SWE-bench Pro), freshly human-authored tasks (DeepSWE), and continuously refreshed indexes of post-cutoff issues (SWE-bench-Live, LiveCodeBench).

## Key Points from Sources

- **cs329z Lecture 11**
- **cs329z Lecture 13**
- **cs329z Lecture 16**
- **cs336 Lecture 12**

## Related Concepts

- [[Reward Hacking]] (related to) — Another way environments mislead
- [[SWE-bench]] (example of) — Contamination concerns drove its successors
- [[Seven Qualities of a Good Benchmark]] (related to) — Durability
- [[Issue-PR Pairs]] (related to) — Public data source raised the concern
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
