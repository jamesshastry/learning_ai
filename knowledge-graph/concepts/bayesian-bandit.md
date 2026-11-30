---
aliases: ["Bayesian multi-armed bandit"]
tags: [bandits, bayesian]
type: concept
first_seen: cs234/12
sources:
  - course: cs234
    lecture: "12"
    timestamps: ["37:08", "38:29", "47:36"]
---
# Bayesian Bandit

A bandit setting where prior knowledge of the reward distribution $p[R]$ is used and a posterior $p[R\mid h_t]$ over reward parameters is maintained from the history. The posterior guides exploration through Bayesian UCB or probability matching (Thompson sampling). Performance is better if the prior is accurate.

## Key Points from Sources

- **cs234 Lecture 12**

## Related Concepts

- [[Multi-Armed Bandit]] (related to) — Adds a prior over parameters
- [[Posterior Sampling]] (enables) — Posterior is the object sampled
