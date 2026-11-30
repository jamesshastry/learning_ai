---
aliases: []
tags: [language-models, bayesian-networks]
type: concept
first_seen: cs221/12
sources:
  - course: cs221
    lecture: "12"
    timestamps: ["01:00:56", "01:02:28", "01:03:49"]
---
# Autoregressive Language Model as Bayesian Network

An autoregressive language model is a Bayesian network whose variables are tokens, with edges from all previous tokens to the current one. The local conditional p(x_t | x_<t) is given by a transformer and the joint is their product. Inference in the reverse direction, for example from a response to the prompt that produced it, is possible but exponentially hard in general.

## Key Points from Sources

- **cs221 Lecture 12**

## Related Concepts

- [[Bayesian Network]] (example of) — Fully connected token DAG
- [[Probabilistic Inference]] (related to) — Reverse inference example is jailbreaking
