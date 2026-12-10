---
aliases: ["NAP"]
tags: [prediction, computer-use, self-supervised]
type: concept
first_seen: cs329z/19
sources:
  - course: cs329z
    lecture: "19"
    timestamps: ["30:14", "32:14", "33:29", "35:35"]
---
# Next Action Prediction

Predicting a user's future computer events E_{t+1:t+h} from recent history E_{t-k:t} with a vision-language model policy. k is the past window and h the future window. Labels are free: wait and see what the user did. NAPsack labels screen data at scale (1,800 hours, 1.9M screenshots, 360K annotated actions from the Screenomics data).

## Key Points from Sources

- **cs329z Lecture 19**

## Related Concepts

- [[LongNAP]] (enables) — LongNAP is a model for this task
- [[Computer Use Agent]] (related to) — Both work over screenshots and UI actions
