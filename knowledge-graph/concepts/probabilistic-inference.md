---
aliases: ["Bayesian inference", "probabilistic querying"]
tags: [inference, probabilistic-models]
type: concept
first_seen: cs221/12
sources:
  - course: cs221
    lecture: "12"
    timestamps: ["21:54", "35:10", "57:49", "59:41"]
  - course: cs221
    lecture: "13"
    timestamps: ["06:10", "07:16", "09:46", "01:14:38"]
---
# Probabilistic Inference

Answering questions like P(query | evidence) on a joint distribution, analogous to SQL queries on a database. The exact recipe is condition on the evidence (slice), marginalize out other variables, compute P(evidence), and normalize. It is exponential in the number of variables, which motivates approximate sampling methods.

## Key Points from Sources

- **cs221 Lecture 12**
- **cs221 Lecture 13**

## Related Concepts

- [[Bayesian Network]] (uses) — Runs on the joint that the network defines
- [[Rejection Sampling]] (related to) — Generic approximate algorithm for it
- [[Bayesian Network]] (component of) — Inference is what we do with a network
- [[Rejection Sampling]] (enables) — Approximate way to answer queries
- [[Gibbs Sampling]] (enables) — Faster approximate way to answer queries
