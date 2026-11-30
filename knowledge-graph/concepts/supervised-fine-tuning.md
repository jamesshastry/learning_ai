---
aliases: ["SFT", "instruction tuning", "instruction fine-tuning", "Instruction Tuning", "Instruction Finetuning"]
tags: [post-training, sft, llm, finetuning, rlhf, training, alignment, weight-optimization, fine-tuning]
type: concept
first_seen: cme295/03
sources:
  - course: cme295
    lecture: "03"
    timestamps: ["32:04", "35:03", "36:49"]
  - course: cs224r
    lecture: "09"
    timestamps: ["05:11", "06:23", "08:04", "11:37"]
  - course: cs224r
    lecture: "09"
    timestamps: ["05:31", "14:30", "32:18"]
  - course: cs234
    lecture: "09"
    timestamps: ["16:03", "17:16", "1:11:27"]
  - course: cs294-agentic-f25
    lecture: "01"
    timestamps: ["59:41", "01:04:56"]
  - course: cs329z
    lecture: "09"
    timestamps: ["51:36", "52:45", "57:50"]
  - course: cs329z
    lecture: "11"
    timestamps: ["21:33", "18:04", "01:22:43"]
  - course: cs336
    lecture: "15"
    timestamps: ["15:00"]
  - course: cs336
    lecture: "15"
    timestamps: ["15:00"]
---
# Supervised Fine-Tuning

Finetuning a pretrained LM on many (instruction, output) pairs across tasks so it follows instructions and generalizes to unseen tasks, as in Flan-T5 (1.8K tasks). Gains grow with model size. It mostly teaches format since knowledge comes from the base model, and it is limited by label cost, lack of right answers for creative tasks, and equal penalization of token errors.

## Key Points from Sources

- **cme295 Lecture 03**
- **cs224r Lecture 09**
- **cs224r Lecture 09**
- **cs234 Lecture 09**
- **cs294-agentic-f25 Lecture 01**
- **cs329z Lecture 09**
- **cs329z Lecture 11**
- **cs336 Lecture 15**
- **cs336 Lecture 15**

## Related Concepts

- [[LoRA Fine-Tuning]] (related to) — LoRA is a parameter-efficient way to perform SFT
- [[RLHF]] (prerequisite for) — The SFT model initializes and serves as reference for preference tuning
- [[RLHF]] (component of) — Stage 1 of the pipeline
- [[KL Divergence]] (prerequisite for) — The SFT model is the anchor of the KL penalty
- [[Rejection Sampling]] (uses) — SFT data can be generated via rejection sampling with verifiers
- [[Reinforcement Learning]] (precedes) — SFT often serves as initialization before RL training
- [[Agent Supervised Fine-Tuning]] (prerequisite for) — Applies SFT to agentic trajectories
- [[On-Policy Distillation]] (contrasts with) — SFT samples off-policy from the teacher
- [[Overfitting]] (related to) — Too much SFT data produces an inverted-U performance curve
- [[Agent Harness]] (related to) — SFT copies harness conventions along with skill
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
