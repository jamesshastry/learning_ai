---
aliases: ["Reinforcement Learning from Human Feedback", "RLHF", "reinforcement learning from human feedback", "classic post-training"]
tags: [training, safety, post-training, alignment, rl, language-models, reinforcement-learning, rlhf, llm, preferences, preference-learning]
type: concept
first_seen: MIT15.773/09
sources:
  - course: MIT15.773
    lecture: "09"
    timestamps: ["50:00"]
  - course: cme295
    lecture: "03"
    timestamps: ["52:31", "52:40", "01:01:49"]
  - course: cs221
    lecture: "17"
    timestamps: ["56:47", "58:13", "59:00"]
  - course: cs224r
    lecture: "08"
    timestamps: ["58:42", "59:42", "01:00:22"]
  - course: cs224r
    lecture: "09"
    timestamps: ["12:48", "14:21", "29:32", "32:26"]
  - course: cs234
    lecture: "01"
    timestamps: ["07:43", "08:56", "29:31"]
  - course: cs234
    lecture: "08"
    timestamps: ["03:44", "1:09:42", "1:12:09"]
  - course: cs234
    lecture: "09"
    timestamps: ["15:35", "17:04", "25:30"]
  - course: cs234
    lecture: "15"
    timestamps: ["02:02", "03:16", "34:28"]
  - course: cs294-agentic-f25
    lecture: "01"
    timestamps: ["03:04", "01:08:16"]
  - course: cs329a
    lecture: "01"
    timestamps: ["17:01", "17:21", "18:23"]
  - course: cs329a
    lecture: "04"
    timestamps: ["47:00", "47:18", "47:40"]
  - course: cs329z
    lecture: "15"
    timestamps: ["45:21", "46:17", "50:39", "51:32"]
  - course: cs336
    lecture: "15"
    timestamps: ["15:00"]
  - course: mit-6s191
    lecture: "05"
    timestamps: ["54:25", "55:01"]
---
# RLHF

A three-step pipeline: instruction finetune, fit a reward model on human comparisons, then maximize the learned reward with policy gradients. The objective adds a KL penalty beta log(p_RL/p_PT) to prevent drift. It beat human-written summaries (Stiennon et al.) and underlies InstructGPT and ChatGPT, but is costly and tricky to tune.

## Key Points from Sources

- **MIT15.773 Lecture 09**
- **cme295 Lecture 03**
- **cs221 Lecture 17**
- **cs224r Lecture 08**
- **cs224r Lecture 09**
- **cs234 Lecture 01**
- **cs234 Lecture 08**
- **cs234 Lecture 09**
- **cs234 Lecture 15**
- **cs294-agentic-f25 Lecture 01**
- **cs329a Lecture 01**
- **cs329a Lecture 04**
- **cs329z Lecture 15**
- **cs336 Lecture 15**
- **mit-6s191 Lecture 05**

## Related Concepts

- [[Large Language Model]] (related to) — RLHF aligns pretrained LLMs to be more helpful, harmless, and honest
- [[Transfer Learning]] (related to) — RLHF is a specialized form of fine-tuning using reinforcement learning
- [[Reward Model]] (uses) — Frozen reward model scores policy outputs
- [[DPO]] (contrasts with) — DPO removes the reward model and RL loop but becomes off-policy
- [[Reward Hacking]] (related to) — Reference-model penalty mitigates exploitation of the reward model
- [[Policy Gradients]] (uses) — the RL training algorithm, basically
- [[Post-Training]] (component of) — an instruction-following technique
- [[Reward Model]] (composes) — Includes reward model training
- [[RLAIF]] (contrasts with) — RLAIF replaces human labels with AI labels
- [[KL Divergence]] (uses) — Penalty to stay near initialization
- [[Imitation Learning]] (related to) — RLHF follows an imitation (SFT) stage
- [[Preference-Based Reward Learning]] (uses) — reward model stage
- [[PPO]] (uses) — policy optimization stage
- [[Imitation Learning]] (uses) — supervised first stage
- [[Supervised Fine-Tuning]] (uses) — Stage 1 produces the reference policy
- [[DPO]] (related to) — DPO assumes a Bradley-Terry preference model
- [[Revealed Preferences]] (uses) — Learns preferences from feedback
- [[Supervised Fine-Tuning]] (builds on) — RLHF typically follows an initial SFT stage
- [[Reward Model]] (requires) — RLHF needs a reward model to score model outputs
- [[Self-Improvement]] (related to) — Later lectures replace human feedback with verifiable and model-based rewards
- [[LLM-as-Judge]] (related to) — Evolved from the same preference-judging idea
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
