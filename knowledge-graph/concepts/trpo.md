---
aliases: ["Trust Region Policy Optimization"]
tags: [policy-gradients, algorithm, distribution-shift]
type: concept
first_seen: cs4756/08
sources:
  - course: cs4756
    lecture: "08"
    timestamps: []
---
# TRPO

Trust Region Policy Optimization (Schulman et al., 2015). Addresses distribution shift by constraining each policy update to keep the new policy close to the old one in KL-divergence:
  max_{Δθ} J(θ + Δθ)  s.t.  D_KL(π_{θ+} ‖ π_θ) ≤ ε.
TRPO enforces this constraint exactly using conjugate gradient methods and a line search. It has theoretical monotonic improvement guarantees but is complex to implement due to the second-order optimization. KL-divergence: D_KL(P‖Q) = ∫ p(x) log(p(x)/q(x)) dx.

## Key Points from Sources

- **cs4756 Lecture 08**

## Related Concepts

- [[PPO]] (simplified by) — PPO approximates TRPO's constraint with a simpler clipping objective
- [[On-Policy Learning]] (mitigates) — The KL constraint prevents excessive distribution shift between updates
