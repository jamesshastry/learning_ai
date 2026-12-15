---
aliases: ["OPD", "on-policy self-distillation", "on-policy cross-stage distillation", "student rollout distillation", "On Policy Distillation", "expert distillation"]
tags: [distillation, post-training, on-policy, training, agents, weight-optimization, model-merging]
type: concept
first_seen: cme295/03
sources:
  - course: cme295
    lecture: "03"
    timestamps: ["01:25:16", "01:26:49", "01:42:09"]
  - course: cme295
    lecture: "04"
    timestamps: ["01:30:23", "01:34:24", "01:36:31"]
  - course: cmu-agents-f26
    lecture: "11"
    timestamps: ["01:03:53", "01:04:33"]
  - course: cs329z
    lecture: "09"
    timestamps: ["1:09:40", "1:11:49", "1:12:42", "1:14:39"]
  - course: agentic-ai-summit-2026
    lecture: "62"
    timestamps: ["34:24", "35:39"]
---
# On-Policy Distillation

The student generates a completion, then a teacher, teacher-forced on the prompt plus student tokens, scores each student token, typically with reverse KL(S||T). This gives dense token-level and on-policy supervision, high compute efficiency (it closes most of the low-LoRA-rank gap after SFT in Thinking Machines' ablations) and nothing to reward-hack. Its limits are that it needs a strong teacher and that the teacher's distribution may be imperfect or incomplete.

## Key Points from Sources

- **cme295 Lecture 03**
- **cme295 Lecture 04**
- **cmu-agents-f26 Lecture 11**
- **cs329z Lecture 09**
- **agentic-ai-summit-2026 Lecture 62**

## Related Concepts

- [[On-Policy vs Off-Policy]] (related to) — Combines on-policy samples with dense token-level supervision
- [[Distillation]] (example of) — Distillation performed on student-generated sequences
- [[Reverse KL Divergence]] (uses) — Per-token loss between student and teacher distributions
- [[Token-Level Credit Assignment]] (enables) — Teacher provides per-token signal without a reward model
- [[Group Relative Policy Optimization]] (contrasts with) — Teacher distribution instead of true verifiable labels
- [[Agent Supervised Fine-Tuning]] (contrasts with) — Student histories avoid the exposure bias of teacher-only demonstrations.
- [[Supervised Fine-Tuning]] (contrasts with) — SFT is off-policy with dense signal
- [[Reinforcement Learning]] (contrasts with) — RL is on-policy but has a sparse reward
- [[Reinforcement Learning with Verifiable Rewards]] (extends) — Composes with RL by consolidating multiple specialized RL runs into a single deployable model.
