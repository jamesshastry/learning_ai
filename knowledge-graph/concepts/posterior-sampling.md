---
aliases: ["Thompson sampling", "posterior sampling for reinforcement learning", "probability matching", "Thompson Sampling", "Probability Matching", "PSRL"]
tags: [exploration, bayesian, bandits, model-based]
type: concept
first_seen: cs224r/13
sources:
  - course: cs224r
    lecture: "13"
    timestamps: ["01:02:57", "01:03:38", "01:07:01"]
  - course: cs224r
    lecture: "14"
    timestamps: ["23:15", "29:22"]
  - course: cs234
    lecture: "12"
    timestamps: ["48:58", "50:11", "01:12:20"]
  - course: cs234
    lecture: "13"
    timestamps: ["38:00", "41:46"]
  - course: cs234
    lecture: "13"
    timestamps: ["34:45", "36:49"]
---
# Posterior Sampling

Implements probability matching, i.e. choosing each action with the posterior probability that it is optimal. Maintain a posterior over each arm, sample a reward distribution (parameter) for each arm, play the arm with the highest sampled value, observe the reward, and update the posterior by Bayes' rule; old samples are discarded each round. It selects arms exactly with the probability they are optimal under the posterior. It needs no initial pull of each arm and explores even without new feedback.

## Key Points from Sources

- **cs224r Lecture 13**
- **cs224r Lecture 14**
- **cs234 Lecture 12**
- **cs234 Lecture 13**
- **cs234 Lecture 13**

## Related Concepts

- [[PEARL]] (example of) — PEARL uses posterior sampling
- [[Latent Task Representation]] (uses) — Samples from the distribution over z
- [[Upper Confidence Bound]] (contrasts with) — Samples a model instead of adding an optimism bonus
- [[PEARL]] (prerequisite for) — PEARL applies posterior sampling to meta-RL
- [[Batch Bandit with Delayed Outcomes]] (related to) — Robust to delayed feedback
- [[Dirichlet-Multinomial Model]] (uses) — Posterior over dynamics
- [[Model-Based Planning]] (uses) — Solves each sampled MDP
- [[Optimism Under Uncertainty]] (contrasts with) — Randomized rather than bound-based
