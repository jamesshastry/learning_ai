---
aliases: ["Scaling Train-Time Compute"]
tags: [training, scaling, self-improvement]
type: concept
first_seen: cs329a/06
sources:
  - course: cs329a
    lecture: "06"
    timestamps: ["03:07", "05:34", "06:51"]
---
# Train-Time Scaling

Improving a model by spending compute on training it with its own outputs, filtered by a verifier, instead of only adding parameters or inference-time samples. The loop is sample, verify, filter, fine-tune, repeat. It works best in verifiable domains such as math and code.

## Key Points from Sources

- **cs329a Lecture 06**

## Related Concepts

- [[Test-Time Compute]] (contrasts with) — Test-time scaling only filters outputs at inference; train-time scaling feeds them back into the weights
- [[Reinforcement Learning with Verifiable Rewards]] (uses) — Verifiable correctness supplies the filter for the loop
- [[Self-Improvement]] (related to) — The loop is the basic mechanism of self-improving models
