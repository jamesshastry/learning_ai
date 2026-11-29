---
aliases: ["distribution-gap bridging", "breaking down into familiar pieces"]
tags: [generalization, distribution-shift, pretraining-transfer]
type: concept
first_seen: agentic-ai-summit-2026/21
sources:
  - course: agentic-ai-summit-2026
    lecture: "21"
    timestamps: ["03:11", "04:29"]
---
# In-Distribution Task Decomposition

Rewriting a novel task into substeps that resemble parts of the model's training data — e.g. deciding to output a spatial coordinate and lean on web-scale object localization pretraining rather than trusting the action output on an unseen object.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 21**

## Related Concepts

- [[RL-Optimized Thoughts]] (extends) — RL is used to learn which decomposition the robot can actually execute
