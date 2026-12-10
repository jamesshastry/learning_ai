---
aliases: ["Activation Probes"]
tags: [defense, monitoring, interpretability]
type: concept
first_seen: cs329z/17
sources:
  - course: cs329z
    lecture: "17"
    timestamps: ["01:15:18", "01:15:26", "01:16:00"]
---
# Activation Probing

A probe is a small classifier trained on a model's internal activations to detect whether it is about to give a harmful answer. In the lecture's plots, probes mostly beat chain-of-thought monitors (Mirtaheri and Belkin), but they only work on small, open models because they need access to the model's internals.

## Key Points from Sources

- **cs329z Lecture 17**

## Related Concepts

- [[Chain-of-Thought Monitoring]] (contrasts with) — Reads internals instead of reasoning text
