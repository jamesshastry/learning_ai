---
aliases: ["Human Expert Signal"]
tags: [human-signal, evaluation, synthetic-data]
type: concept
first_seen: cs329z/16
sources:
  - course: cs329z
    lecture: "16"
    timestamps: ["52:06", "55:43", "57:00", "01:10:24"]
---
# Human Signal as Supervision

The idea that an eval or training set needs a real source of signal, and that expert human work (such as PRs) is still the gold standard. Agents make engineering cheap, but purely model-to-model synthetic data is usually weaker. Use agents for parts that are easy to check and keep human signal for what matters. Check that a metric agrees with humans who read the outputs.

## Key Points from Sources

- **cs329z Lecture 16**

## Related Concepts

- [[Issue-PR Pairs]] (related to) — The signal source for SWE-bench
- [[Reinforcement Learning with Verifiable Rewards]] (related to) — Verifiable problems with large data sources drove later progress
