---
aliases: ["change encoder", "stateful encoder"]
tags: [vision-language-models, visual-encoders, change-detection, representation-learning]
type: concept
first_seen: agentic-ai-summit-2026/73
sources:
  - course: agentic-ai-summit-2026
    lecture: "73"
    timestamps: ["01:18", "02:12"]
---
# Stateful Visual Encoder

A visual encoder that adds cross-image weights in its middle layers so it can compare two inputs and represent differences too small to survive normal single-image encoding. Presented as a deliberately minimal architectural change that lets VLMs caption what changed rather than emitting the same caption for different images.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 73**

## Related Concepts

- [[Visual State Change Detection]] (enables) — the architecture exists specifically to make small state changes representable
