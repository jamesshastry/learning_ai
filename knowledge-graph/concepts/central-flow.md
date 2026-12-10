---
aliases: ["central flows"]
tags: [optimization, theory, edge-of-stability]
type: concept
first_seen: cs312/09
sources:
  - course: cs312
    lecture: "09"
    timestamps: ["13:15", "16:29", "18:30", "23:44"]
---
# Central Flow

An equation for the time-averaged weights of gradient descent at the Edge of Stability, $\dot w=-\eta[\nabla L+\tfrac12\sigma^2(t)\nabla S]$. Averaging cancels the oscillation term. The oscillation size $\sigma^2(t)$ is the only choice that keeps $dS/dt=0$. It predicts the averaged loss, all top eigenvalues, and single-example outputs, and it follows the river floor of the river-valley picture. Versions exist for Scalar RMSProp and RMSProp.

## Key Points from Sources

- **cs312 Lecture 09**

## Related Concepts

- [[Gradient Flow]] (contrasts with) — Stays correct past the EoS threshold
- [[Self-Stabilization]] (related to) — Uses the implicit sharpness penalty term
- [[River Valley Loss Landscape]] (related to) — Tracks progress along the river direction
- [[Effective Sharpness]] (prerequisite for) — Extended to RMSProp through effective sharpness
