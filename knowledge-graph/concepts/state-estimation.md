---
aliases: ["perception", "state estimation module", "state inference"]
tags: [perception, sensing, pipeline, state-estimation, robot-learning, probabilistic-inference]
type: concept
first_seen: cs4756/02
sources:
  - course: cs4756
    lecture: "02"
    timestamps: []
  - course: cs4756
    lecture: "18"
    timestamps: []
---
# State Estimation

The process of computing a compact, structured, Markovian representation of the world (the "state") from raw, noisy, high-dimensional sensor observations. It is the first stage of the robotic pipeline (Sensors → State Estimation → Modeling & Prediction → Planning → Control) and bridges the gap between perception and action. Formally it involves computing either the single-frame posterior p(s_t | o_t) or the temporal posterior p(s_t | o_{0:t}).

## Key Points from Sources

- **cs4756 Lecture 02**
- **cs4756 Lecture 18**

## Related Concepts

- [[Staged Robotic Pipeline]] (part of) — State estimation is the first stage of the classical pipeline
- [[Modeling and Prediction]] (enables) — State estimates are passed to modeling and prediction
- [[Perception-Action Loop]] (related to) — State estimation is the perception half of the loop
- [[Probabilistic State Estimation]] (part of) — State estimation is framed as Bayesian inference over a hidden Markov model.
- [[Markov Assumption]] (enables) — A good state estimate restores the Markov property so downstream modules need not retain full observation history.
- [[Filtering]] (related to) — Filtering is the temporal variant of state estimation, combining predict and update steps.
