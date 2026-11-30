---
aliases: ["NAT", "EEF"]
tags: [sft, trajectories, data-selection]
type: concept
first_seen: cs329z/12
sources:
  - course: cs329z
    lecture: "12"
    timestamps: ["01:01:19", "01:03:07", "01:04:59"]
---
# Negative-Aware Training

Learning from failed trajectories instead of discarding them. NAT labels each run with a success or failure prefix or suffix; EEF salvages good steps from failed expert runs since failures may stem from only the last few steps. EEF reached a 62% WebShop win rate vs 53.6% for RFT.

## Key Points from Sources

- **cs329z Lecture 12**

## Related Concepts

- [[Rejection Sampling]] (contrasts with) — RFT trains only on successes and biases toward easy subtasks
- [[Supervised Fine-Tuning]] (part of) — Alters SFT data composition
