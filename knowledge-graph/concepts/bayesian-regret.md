---
aliases: []
tags: [theory, bayesian]
type: concept
first_seen: cs234/12
sources:
  - course: cs234
    lecture: "12"
    timestamps: ["01:03:03", "01:03:32", "01:05:11"]
---
# Bayesian Regret

Regret in expectation over a prior on the parameters, $\mathbb{E}_{\theta\sim p_\theta,\tau}[\sum_t Q(a^*)-Q(a_t)]$, in contrast to frequentist regret at a fixed unknown $\theta$. Proofs mirror UCB analysis by bounding regret using upper confidence bounds that hold with some probability. Bayesian and frequentist bounds are not directly comparable.

## Key Points from Sources

- **cs234 Lecture 12**

## Related Concepts

- [[Cumulative Regret]] (related to) — Adds expectation over prior
- [[Posterior Sampling]] (related to) — Natural performance measure for Thompson sampling
