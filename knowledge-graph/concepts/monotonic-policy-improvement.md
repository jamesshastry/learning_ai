---
aliases: ["Policy Improvement Theorem", "monotonic improvement"]
tags: [theory, proof, reinforcement-learning, policy-search]
type: concept
first_seen: cs234/02
sources:
  - course: cs234
    lecture: "02"
    timestamps: ["31:20", "36:05"]
  - course: cs234
    lecture: "04"
    timestamps: ["12:45", "14:00"]
  - course: cs234
    lecture: "06"
    timestamps: ["42:02", "42:54", "43:00"]
---
# Monotonic Policy Improvement

The guarantee that each policy update gives a policy at least as good as before, as in tabular policy improvement. Vanilla policy gradient converges to a local optimum but can improve and then crash, so it lacks this guarantee. It matters for domains such as healthcare, and PPO only approximately aims for it.

## Key Points from Sources

- **cs234 Lecture 02**
- **cs234 Lecture 04**
- **cs234 Lecture 06**

## Related Concepts

- [[Policy Iteration]] (component of) — Guarantees improvement each round and the anytime property
- [[Q-Function]] (uses) — Argmax over Q^{pi_i}
- [[Epsilon-Greedy Exploration]] (uses) — Proof extended to epsilon-greedy policies
- [[Policy Iteration]] (part of) — The deterministic-case proof came from policy iteration
- [[Policy Iteration]] (related to) — Tabular policy improvement has the property
- [[Policy Gradient Step Size Problem]] (related to) — Overstepping violates it
- [[Performance Difference Lemma]] (prerequisite for) — The lemma underlies improvement bounds
