---
aliases: ["midtraining", "continued pre-training", "annealing", "cooldown mix"]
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
  - course: cs329z
    lecture: "02"
    timestamps: ["42:32", "43:04", "44:02", "52:02"]
  - course: cs336
    lecture: "15"
    timestamps: ["15:00"]
  - course: llm-agents-sp25
    lecture: "04"
    timestamps: []
---
# Mid-training

A training stage between pre-training and post-training that shifts the data mix toward target domains such as math, code or agentic data. Evidence cited in the lecture suggests mixing target-domain data in earlier helps that domain and others, and that it bridges the pre- and post-training distributions. Marin uses a separate cooldown mix that upweights domains like business software.

## Key Points from Sources

- **cme295 Lecture 03**
- **cs294-agentic-f25 Lecture 01**
- **cs329z Lecture 02**
- **cs336 Lecture 15**
- **llm-agents-sp25 Lecture 04**

## Related Concepts

- [[Long-Context Training]] (composes) — Long-context extension is typically done during midtraining
- [[Supervised Fine-Tuning]] (contrasts with) — Corpus-level next-token prediction vs input/output behavior pairs
- [[Pre-training]] (follows) — Mid-training continues pre-training with curated data
- [[Supervised Fine-Tuning]] (precedes) — Mid-training prepares the model for post-training
- [[Data Mixing]] (uses) — Mid-training re-weights the pre-training mixture
- [[Pre-training]] (related to) — Follows pre-training and precedes post-training
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
