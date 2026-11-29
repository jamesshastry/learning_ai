---
aliases: ["best of N", "parallel candidate generation"]
tags: [inference-scaling, best-of-n, test-time-compute]
type: concept
first_seen: agentic-ai-summit-2026/118
sources:
  - course: agentic-ai-summit-2026
    lecture: "118"
    timestamps: ["07:02", "07:31"]
---
# Horizontal Scaling (Best-of-N)

Generating multiple candidate outputs in parallel from the same model and then comparing and picking the best; on BrowseComp it lifted the cheap MiniMax configuration to the quality of the previously top-ranked candidate and improved every model tested.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 118**

## Related Concepts

- [[Agent Configuration Space]] (component of) — one of the execution-scaling dimensions of the space
- [[Token Efficiency]] (contrasts with) — same-model candidates versus candidates drawn from different models
