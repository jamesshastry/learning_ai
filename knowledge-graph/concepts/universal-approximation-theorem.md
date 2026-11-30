---
aliases: ["universal approximation", "Universal Approximation", "Universal Function Approximators", "UAT"]
tags: [neural-networks, theory, architecture, fundamentals]
type: concept
first_seen: cs221/04
sources:
  - course: cs221
    lecture: "04"
    timestamps: ["48:46", "48:57"]
  - course: cs312
    lecture: "14"
    timestamps: []
  - course: mit-6s191
    lecture: "06"
    timestamps: ["09:09", "10:03"]
---
# Universal Approximation Theorem

A one-hidden-layer network with any non-polynomial activation can approximate any continuous function on a compact set. For ReLU the proof sums hinges to build a 1-D interpolant, then uses Weierstrass polynomials to reach d inputs. It needs a grid of (L/eps)^d units, so it says little about practical size.

## Key Points from Sources

- **cs221 Lecture 04**
- **cs312 Lecture 14**
- **mit-6s191 Lecture 06**

## Related Concepts

- [[Feed-Forward Neural Network Architecture]] (related to) — Statement about two-layer networks
- [[Expressivity]] (example of) — Classic representability result
- [[Depth Separation]] (contrasts with) — Depth results quantify the size needed
- [[Overfitting]] (relates to) — The theorem shows networks can fit any function but says nothing about generalization.
