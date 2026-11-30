---
aliases: ["Hyperball", "hyperball"]
tags: [optimization, norms, hyperball, optimizer, normalization, width-scaling]
type: concept
first_seen: cs312/05
sources:
  - course: cs312
    lecture: "05"
    timestamps: ["01:10:40", "01:11:21", "01:13:09", "01:14:15"]
  - course: cs312
    lecture: "07"
    timestamps: ["14:29", "15:36", "08:25"]
---
# Hyperball Optimizer

A wrapper around any base optimizer such as AdamW or Muon. It projects the update to unit norm, steps with size $\eta R$, and re-projects the weight onto a sphere of radius $R=\|W_0\|_F$, applied only to internal weights (not the output head, norm gains or embeddings). The norm and effective LR are fixed by construction, giving lower loss at scale and somewhat better hyperparameter transfer.

## Key Points from Sources

- **cs312 Lecture 05**
- **cs312 Lecture 07**

## Related Concepts

- [[Effective Learning Rate]] (uses) — Pins it by fixing the weight norm
- [[Hyperparameter Transfer]] (enables) — More robust across model sizes, though not perfect
- [[Muon Optimizer]] (composes) — Muon-H wraps Muon
- [[Learning Rate Transfer]] (related to) — Transfer penalty between muP and Adam
- [[Weight-Activation Alignment]] (uses) — Reasoned about via alignment of about 0.75
