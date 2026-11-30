---
aliases: ["reinforcement learning from AI feedback", "RL from AI feedback", "RLAIF"]
tags: [rlaif, language-models, alignment, scalable-oversight, reinforcement-learning, ai-feedback]
type: concept
first_seen: cs224r/08
sources:
  - course: cs224r
    lecture: "08"
    timestamps: ["01:02:22", "01:03:15"]
  - course: cs224r
    lecture: "09"
    timestamps: ["1:01:34", "1:01:43"]
  - course: cs329a
    lecture: "04"
    timestamps: ["49:21", "51:44", "52:42"]
---
# RLAIF

RL where the reward signal is a preference model trained on AI-generated comparisons under a constitution instead of human labels. It is typically a late post-training stage (roughly 5% of compute), so it can be rerun when the principles change. The preference model should still be checked against some human labels.

## Key Points from Sources

- **cs224r Lecture 08**
- **cs224r Lecture 09**
- **cs329a Lecture 04**

## Related Concepts

- [[RLHF]] (related to) — Same pipeline with an AI judge
- [[Constitutional AI]] (related to) — Cited example for harmlessness
- [[RLHF]] (contrasts with) — Replaces human preference labels with AI labels
- [[Constitutional AI]] (component of) — The RL stage of the method
