---
aliases: []
tags: [language-models, alignment]
type: concept
first_seen: cs221/17
sources:
  - course: cs221
    lecture: "17"
    timestamps: ["54:30", "56:24", "01:00:55"]
---
# Post-Training

The stage after pre-training that makes a base model useful, since a base model is only autocomplete on steroids. It includes instruction following (SFT, then RLHF or RLVR), safety tuning, and tone goals like concision and less sycophancy, plus data curation.

## Key Points from Sources

- **cs221 Lecture 17**

## Related Concepts

- [[RLHF]] (uses) — a main technique for instruction following
- [[Supervised Fine-Tuning]] (uses) — next-token training on instruction and refusal data
- [[Jailbreak Attacks]] (related to) — attacks target safety tuning
