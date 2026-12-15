---
aliases: ["rho", "probability ratio", "IS ratio", "importance sampling ratio", "importance weights", "importance sampling weights", "importance weight", "likelihood ratio reweighting"]
tags: [reinforcement-learning, efficiency, optimization, theory, statistics, off-policy, policy-search, policy-gradients]
type: concept
first_seen: cme295/04
sources:
  - course: cme295
    lecture: "04"
    timestamps: ["25:53", "29:46", "52:06"]
  - course: cmu-agents-f26
    lecture: "11"
    timestamps: ["28:33", "29:50", "35:43"]
  - course: cs224r
    lecture: "03"
    timestamps: ["56:29", "57:29", "1:00:41", "1:01:18"]
  - course: cs224r
    lecture: "04"
    timestamps: ["02:29", "03:05"]
  - course: cs224r
    lecture: "05"
    timestamps: ["07:40", "12:28", "24:00"]
  - course: cs234
    lecture: "06"
    timestamps: ["53:46", "54:56", "1:07:04"]
  - course: cs234
    lecture: "16"
    timestamps: ["02:47", "03:00"]
---
# Importance Sampling Ratio

To estimate an expectation under p using samples from a proposal q, weight each sample by p(x)/q(x). For policies the ratio is the new policy probability over the old policy probability. The proposal needs non-zero support wherever the target has mass, and it works best when the two distributions are similar. The full trajectory product of ratios explodes or vanishes over long horizons, so per-step ratios are used.

## Key Points from Sources

- **cme295 Lecture 04**
- **cmu-agents-f26 Lecture 11**
- **cs224r Lecture 03**
- **cs224r Lecture 04**
- **cs224r Lecture 05**
- **cs234 Lecture 06**
- **cs234 Lecture 16**

## Related Concepts

- [[PPO]] (component of) — PPO optimizes E[rho * A] over a batch from pi_old
- [[Clipped Surrogate Objective]] (related to) — Clipping bounds rho to [1-eps, 1+eps]
- [[On-Policy vs Off-Policy]] (enables) — Allows several gradient steps per batch
- [[KL Divergence]] (related to) — A KL constraint keeps the new policy close so the ratio stays reliable
- [[Off-Policy Actor-Critic]] (component of) — Enables multiple gradient steps per batch
- [[Importance-Weighted Surrogate Objective]] (component of) — The ratio multiplies the advantage in the surrogate
- [[Clipped Surrogate Objective]] (prerequisite for) — PPO clips this ratio
- [[Performance Difference Lemma]] (enables) — Lets the lemma be estimated from old-policy data
- [[On-Policy vs Off-Policy]] (related to) — Allows reuse of data from the previous policy
