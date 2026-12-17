---
aliases: ["sequence knowledge distillation", "knowledge distillation", "teacher-student training", "teacher-student distillation"]
tags: [training, optimization, distillation, data-efficiency, teacher-student, inference-cost, latency, model-compression]
type: concept
first_seen: cs153/14
sources:
  - course: cs153
    lecture: "14"
    timestamps: ["06:44", "07:32", "07:38"]
  - course: cs312
    lecture: "16"
    timestamps: []
  - course: agentic-ai-summit-2026
    lecture: "19"
    timestamps: ["05:05", "06:23"]
  - course: own-your-intelligence-2026
    lecture: "04"
    timestamps: ["09:15", "09:33"]
---
# Distillation

Transferring capability from a teacher into a student model. Chen frames most of machine learning as distillation — from humans (web data, telemetry, labels) or from models — and treats it as more efficient than RL in industry, since the next model is built from existing models.

## Key Points from Sources

- **cs153 Lecture 14**
- **cs312 Lecture 16**
- **agentic-ai-summit-2026 Lecture 19**
- **own-your-intelligence-2026 Lecture 04**

## Related Concepts

- [[Post-Training]] (related to) — On the applied team he might distill a model, then post-train it a little and ship it.
- [[Pre-training]] (prerequisite for) — Distillation work was his path closer and closer to pre-training.
- [[Model Ensembling]] (uses) — Compresses an ensemble into a single model
- [[Synthetic Data]] (uses) — Student trains on teacher samples
- [[Synthetic Data]] (contrasts with) — RL, distillation, and synthetic data are alternative routes to the same improvement
- [[Post-training Scaling Law]] (component of) — a primary mechanism for improving models after pre-training
- [[Unit Economics of Post-Training]] (enables) — the primary lever behind 5-10x cost reduction
