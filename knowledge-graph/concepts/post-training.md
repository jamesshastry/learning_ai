---
aliases: ["Posttraining"]
tags: [training, data, language-models, alignment]
type: concept
first_seen: cs153/14
sources:
  - course: cs153
    lecture: "14"
    timestamps: ["18:27", "18:44", "19:46", "23:07", "40:43"]
  - course: cs221
    lecture: "17"
    timestamps: ["54:30", "56:24", "01:00:55"]
---
# Post-Training

The stage after pre-training that makes a base model useful, since a base model is only autocomplete on steroids. It includes instruction following (SFT, then RLHF or RLVR), safety tuning, and tone goals like concision and less sycophancy, plus data curation.

## Key Points from Sources

- **cs153 Lecture 14**
- **cs221 Lecture 17**

## Related Concepts

- [[Supervised Fine-Tuning]] (uses) — The simple version in this lecture is a supervised fine-tuning stage.
- [[Reinforcement Learning]] (related to) — Riachi says labs may now put as much compute into post-training and RL as pre-training.
- [[Failure Attribution to Data]] (related to) — A failure may mean post-training did not refine the skill enough.
- [[RLHF]] (uses) — a main technique for instruction following
- [[Jailbreak Attacks]] (related to) — attacks target safety tuning
