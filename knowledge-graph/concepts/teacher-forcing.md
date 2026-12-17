---
aliases: ["teacher-forcing"]
tags: [training, objective, efficiency, autoregressive]
type: concept
first_seen: cme295/03
sources:
  - course: cme295
    lecture: "03"
    timestamps: ["07:56", "08:33"]
  - course: cme295
    lecture: "08"
    timestamps: ["01:35:46", "01:42:58", "01:45:08"]
  - course: cs312
    lecture: "02"
    timestamps: []
---
# Teacher Forcing

Training regime where, regardless of what the model predicts, the ground-truth previous token is fed as input for the next step. Combined with masked self-attention this makes next-token prediction fully parallel across a sequence, but it creates a train/inference mismatch since at inference the model consumes its own outputs.

## Key Points from Sources

- **cme295 Lecture 03**
- **cme295 Lecture 08**
- **cs312 Lecture 02**

## Related Concepts

- [[On-Policy vs Off-Policy]] (related to) — Teacher-forced training is off-policy; the mismatch motivates on-policy methods
- [[Pre-training]] (component of) — Standard way pretraining loss is computed
- [[Autoregressive Language Modeling]] (enables) — All token targets come from one parallel pass
- [[Diffusion Language Model]] (contrasts with) — The missing advantage behind the training gap
- [[Next-Token Prediction]] (component of) — Training protocol for it
