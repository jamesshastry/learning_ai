---
aliases: ["HMM"]
tags: [sequence-models, bayesian-networks, probabilistic-models, sequences, language-models, history]
type: concept
first_seen: cs221/12
sources:
  - course: cs221
    lecture: "12"
    timestamps: ["01:12:01", "01:12:47", "01:13:50"]
  - course: cs221
    lecture: "14"
    timestamps: ["37:51", "39:29", "41:56"]
  - course: cs221
    lecture: "20"
    timestamps: ["03:16", "03:26"]
---
# Hidden Markov Model

A Bayesian network with a Markov chain of hidden states H_t and an observation E_t per state. Its joint is p_start(h_1) p_emit(e_1|h_1) times p_trans(h_t|h_{t-1}) p_emit(e_t|h_t) for later steps, so only three tables are learned however long the sequence is. It is used in speech recognition, computational biology, and tracking.

## Key Points from Sources

- **cs221 Lecture 12**
- **cs221 Lecture 14**
- **cs221 Lecture 20**

## Related Concepts

- [[Bayesian Network]] (example of) — Chain-structured network with hidden and observed nodes
- [[Rejection Sampling]] (uses) — Inference demonstrated with it
- [[Parameter Sharing]] (uses) — Same transition and emission tables at every step
- [[Emergent Abilities]] (related to) — The word clusters were an early sign of emergence
- [[Maximum Likelihood Estimation]] (uses) — Trained by maximum likelihood
