---
aliases: ["token representation collapse"]
tags: [attention, transformers, depth]
type: concept
first_seen: cs312/11
sources:
  - course: cs312
    lecture: "11"
    timestamps: ["01:08:30", "01:09:03", "01:09:16"]
---
# Attention Rank Collapse

If you stack attention layers with no skips and no MLPs, each layer takes a weighted average over positions, and repeating this mixes tokens so fast that all token representations collapse onto each other within a few layers. Attention is a strongly contractive operation. Only the skip connection and the MLP stop this loss of information.

## Key Points from Sources

- **cs312 Lecture 11**

## Related Concepts

- [[Skipless Transformer]] (prerequisite for) — The problem a skipless transformer must solve
- [[Edge of Chaos]] (related to) — Like the ordered phase where inputs converge
