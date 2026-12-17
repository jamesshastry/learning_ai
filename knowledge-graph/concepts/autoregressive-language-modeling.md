---
aliases: ["autoregression"]
tags: [generation, architectures, language-models, decoding]
type: concept
first_seen: cme295/08
sources:
  - course: cme295
    lecture: "08"
    timestamps: ["03:45", "05:08", "08:25", "52:35"]
  - course: cs221
    lecture: "17"
    timestamps: ["13:12", "14:05", "17:05"]
---
# Autoregressive Language Modeling

Generation that makes one token at a time. Each new token depends on the tokens before it, and a decoder uses causal attention. The chain rule over tokens gives cross-entropy training. The lecture lists three limits. Long answers are slow, the model sees only the past, and past errors stay fixed.

## Key Points from Sources

- **cme295 Lecture 08**
- **cs221 Lecture 17**

## Related Concepts

- [[Cross-Entropy Loss]] (uses) — Chain rule over tokens gives a direct training loss
- [[Teacher Forcing]] (uses) — Every true token in one pass, so the signal is strong
- [[Diffusion Language Model]] (contrasts with) — Step count grows with answer length
- [[Next-Token Prediction]] (uses) — each step samples from the next-token distribution
- [[Markov Assumption]] (related to) — n-grams truncate the conditioning context
