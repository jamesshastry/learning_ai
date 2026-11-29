---
aliases: ["midtraining", "continued pre-training", "annealing"]
tags: [training, data, data-curation, theory]
type: concept
first_seen: cme295/03
sources:
  - course: cme295
    lecture: "03"
    timestamps: ["22:18", "34:08", "01:36:00"]
  - course: cs294-agentic-f25
    lecture: "01"
    timestamps: ["36:49"]
  - course: cs336
    lecture: "15"
    timestamps: ["15:00"]
  - course: llm-agents-sp25
    lecture: "04"
    timestamps: []
---
# Mid-training

A stage after pretraining that still uses next-token prediction on a raw corpus, but with higher-quality data more aligned with target use cases (e.g. more code and math for reasoning). It differs from SFT in that there are no prompt/response pairs. In GLM-5 midtraining was devoted to context extension with long-form data.

## Key Points from Sources

- **cme295 Lecture 03**
- **cs294-agentic-f25 Lecture 01**
- **cs336 Lecture 15**
- **llm-agents-sp25 Lecture 04**

## Related Concepts

- [[Long-Context Training]] (composes) — Long-context extension is typically done during midtraining
- [[Supervised Fine-Tuning]] (contrasts with) — Corpus-level next-token prediction vs input/output behavior pairs
- [[Pre-training]] (follows) — Mid-training continues pre-training with curated data
- [[Supervised Fine-Tuning]] (precedes) — Mid-training prepares the model for post-training
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
