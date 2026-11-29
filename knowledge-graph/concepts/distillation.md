---
aliases: ["Knowledge Distillation", "Teacher-Student", "knowledge distillation", "teacher-student training", "teacher-student distillation"]
tags: [training, optimization, enterprise, distillation, teacher-student, inference-cost, latency, model-compression]
type: concept
first_seen: llm-agents-f24/04
sources:
  - course: llm-agents-f24
    lecture: "04"
    timestamps: ["44:28", "45:29", "47:12"]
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

- **llm-agents-f24 Lecture 04**
- **agentic-ai-summit-2026 Lecture 19**
- **own-your-intelligence-2026 Lecture 04**

## Related Concepts

- [[LoRA Fine-Tuning]] (complementary) — Distillation creates smaller models; LoRA adapts existing models.
- [[Synthetic Data]] (contrasts with) — RL, distillation, and synthetic data are alternative routes to the same improvement
- [[Post-training Scaling Law]] (component of) — a primary mechanism for improving models after pre-training
- [[Unit Economics of Post-Training]] (enables) — the primary lever behind 5-10x cost reduction
