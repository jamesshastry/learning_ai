---
aliases: ["gated residual"]
tags: [architecture, gating, residual-stream]
type: concept
first_seen: cs312/13
sources:
  - course: cs312
    lecture: "13"
    timestamps: ["25:10", "25:27"]
---
# Gated Residual Connection

A residual whose update is scaled by a learned gate. In recurrent nets the gate is what makes a residual across time work, which is how GRUs and LSTMs came about. Transformer researchers now try gated residuals across depth for the same reason.

## Key Points from Sources

- **cs312 Lecture 13**

## Related Concepts

- [[Residual Connection]] (related to) — Adds a gate to the identity path
- [[Gated Recurrent Unit]] (related to) — The recurrent origin of the idea
