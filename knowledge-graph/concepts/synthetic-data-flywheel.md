---
aliases: ["AI-Generated Training Data"]
tags: [synthetic-data, self-improvement, rl, training, data, optimization]
type: concept
first_seen: cs329a/20
sources:
  - course: cs329a
    lecture: "20"
    timestamps: ["31:52", "32:34", "52:29", "53:19"]
  - course: mse435
    lecture: "06"
    timestamps: ["22:08", "22:10", "46:01", "46:21"]
---
# Synthetic Data Flywheel

Models generate their own training data, filter it with verifiers, and train on it, producing improvements that transfer beyond the generating task. The lecture ties together SWiRL and Absolute Zero as showing transfer and a larger-model advantage. Open questions cover why it works and how best to distill successful trajectories back into the model.

## Key Points from Sources

- **cs329a Lecture 20**
- **mse435 Lecture 06**

## Related Concepts

- [[Continual Learning]] (prerequisite for) — Lecture frames the flywheel as a clear segue to continual learning
- [[Test-Time Compute]] (related to) — Repeated sampling produces the correct trajectories that get distilled
- [[Pre-Training Data Wall]] (contrasts with) — Synthetic data helps overcome natural data scarcity.
- [[RLVR (RL with Verifiable Rewards)]] (enables) — Synthetic data can generate the tasks and environments needed for RLVR training.
