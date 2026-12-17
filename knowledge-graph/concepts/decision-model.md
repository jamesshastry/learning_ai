---
aliases: []
tags: [decision-models, classification, calibration]
type: concept
first_seen: cme295/09
sources:
  - course: cme295
    lecture: "09"
    timestamps: ["54:25", "01:00:10", "01:00:37", "01:05:00", "01:05:24"]
---
# Decision Model

A model for decision-like tasks such as classification, which returns how certain it is about a response instead of generating text. LLMs give a class through structured output, but their stated confidence runs overconfident, repeated asking costs too much, and closed providers do not expose logits. Jev came out in mid-September and is cheaper and faster with similar results, but it was closed source as of December 4, 2026. The lecture therefore only guesses at ingredients, starting from BERT. The name may yet become judgment model, because code still makes the full decision.

## Key Points from Sources

- **cme295 Lecture 09**

## Related Concepts

- [[BERT]] (related to) — BERT is the guessed starting point, with three limits to fix
- [[Model Calibration]] (uses) — The probability has to mean something
- [[Grammar-Constrained Decoding]] (contrasts with) — Structured output gives a class with no confidence
