---
aliases: ["LR warmup", "warmup"]
tags: [optimization, learning-rate, stability]
type: concept
first_seen: cs312/04
sources:
  - course: cs312
    lecture: "04"
    timestamps: ["10:01", "15:43", "16:29", "17:19"]
---
# Learning Rate Warmup

A ramp-up of the LR at the start of training. In the course setup it raises the optimal peak LR (about 5e-3 with 30% warmup versus 1e-3 to 2e-3 with almost none) and smooths the LR sweep. The best fraction was 20-30%, not the 1% default, and may be better thought of as a fixed step count. Skipping it costs about 0.1 loss and spikes the activation norm.

## Key Points from Sources

- **cs312 Lecture 04**

## Related Concepts

- [[Learning Rate]] (related to) — Increases tolerance to high peak LR
- [[QK Norm]] (related to) — Both are stabilizers studied by Wortsman et al. 2023
