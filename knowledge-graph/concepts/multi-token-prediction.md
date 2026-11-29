---
aliases: ["MTP", "multiple prediction heads"]
tags: [inference, decoding, architecture]
type: concept
first_seen: cme295/05
sources:
  - course: cme295
    lecture: "05"
    timestamps: ["01:45:26", "01:45:40", "01:45:46"]
---
# Multi-Token Prediction

Training an LLM with k linear+softmax output heads instead of one, each predicting a token further ahead. For speculative decoding, the extra heads act as the draft and the first (standard next-token) head acts as the verifier, so a single model fills both roles.

## Key Points from Sources

- **cme295 Lecture 05**

## Related Concepts

- [[Speculative Decoding]] (enables) — Provides drafts without a separate model
- [[Next-Token Prediction]] (contrasts with) — Predicts several future tokens rather than one
