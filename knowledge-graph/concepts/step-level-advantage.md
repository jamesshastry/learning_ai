---
aliases: ["per-step advantage", "step advantage"]
tags: [reinforcement-learning, credit-assignment]
type: concept
first_seen: cs224r/10
sources:
  - course: cs224r
    lecture: "10"
    timestamps: ["40:42", "41:14", "42:17"]
---
# Step-Level Advantage

The change in rollout-based Q-value from prefix i-1 to prefix i, which is the advantage in a deterministic MDP where the state is the concatenation of steps. Positive means the step helped eventually succeed; low or negative flags a bad or spurious step that should not be learned from.

## Key Points from Sources

- **cs224r Lecture 10**

## Related Concepts

- [[Advantage Function]] (example of) — Q(s_i, a_i) minus Q(s_{i-1}, a_{i-1}) instead of Q minus V
- [[Advantage-Filtered Fine-Tuning]] (enables) — Used to select which steps to imitate
- [[Step-Level DPO]] (enables) — Motivates building preference pairs from shared prefixes
