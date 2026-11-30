---
aliases: ["Gibbs sampler"]
tags: [sampling, mcmc, inference]
type: concept
first_seen: cs221/13
sources:
  - course: cs221
    lecture: "13"
    timestamps: ["16:41", "22:28", "34:04", "38:09", "55:12"]
---
# Gibbs Sampling

Start with an arbitrary assignment satisfying the evidence and repeatedly resample one non-evidence variable at a time from its conditional distribution given all the others, computed by scoring each value with the joint and normalizing. Nothing is rejected, but samples are correlated, and it can get stuck when variables are highly correlated. Cost is iterations times variables times domain size times the cost of scoring an assignment.

## Key Points from Sources

- **cs221 Lecture 13**

## Related Concepts

- [[Markov Chain Monte Carlo]] (example of) — Special case of MCMC
- [[Markov Blanket]] (uses) — Only the blanket's local conditionals are needed per update
- [[Rejection Sampling]] (contrasts with) — Complementary strengths and weaknesses
