---
aliases: ["LR rewarming"]
tags: [fine-tuning, learning-rate, schedules]
type: concept
first_seen: cs312/16
sources:
  - course: cs312
    lecture: "16"
    timestamps: []
---
# Rewarming Learning Rate

Pre-trained checkpoints are usually fully decayed and ship without optimizer state, so a joint schedule is impossible. The compromise is to warm the learning rate up again at the start of fine-tuning and then decay. Ideally a WSD (warmup-stable-decay) schedule would put the fine-tuning data in the final decay phase, where most progress happens.

## Key Points from Sources

- **cs312 Lecture 16**

## Related Concepts

- [[Learning Rate]] (related to) — A schedule choice at the pre-train to fine-tune handoff
- [[Supervised Fine-Tuning]] (component of) — Part of the fine-tuning recipe
