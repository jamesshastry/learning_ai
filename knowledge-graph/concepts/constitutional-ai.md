---
aliases: ["CAI"]
tags: [alignment, rlaif, ai-feedback, post-training, safety]
type: concept
first_seen: cs224r/09
sources:
  - course: cs224r
    lecture: "09"
    timestamps: ["1:01:34"]
  - course: cs329a
    lecture: "04"
    timestamps: ["46:32", "47:58", "48:41", "01:02:29"]
  - course: cs336
    lecture: "17"
    timestamps: ["15:00"]
---
# Constitutional AI

Anthropic's approach of replacing human preference labels with a human-written set of principles (16 in the paper). The model critiques and revises its own outputs against these principles for supervised fine-tuning. An AI-trained preference model then drives RL. Humans only write the constitution.

## Key Points from Sources

- **cs224r Lecture 09**
- **cs329a Lecture 04**
- **cs336 Lecture 17**

## Related Concepts

- [[RLAIF]] (example of) — Cited example of AI feedback
- [[Self-Critique and Revision]] (uses) — The supervised stage generates data through critique and revision
- [[RLAIF]] (uses) — The RL stage optimizes against an AI-trained preference model
- [[RLHF]] (contrasts with) — Principles replace large-scale human labeling
- [[Helpfulness-Harmlessness Pareto Frontier]] (enables) — Constitutional RL with CoT gives the best frontier
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
