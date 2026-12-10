---
aliases: ["CoT Monitoring"]
tags: [defense, monitoring, safety]
type: concept
first_seen: cs329z/17
sources:
  - course: cs329z
    lecture: "17"
    timestamps: ["50:59", "01:14:40", "01:14:59"]
---
# Chain-of-Thought Monitoring

Using an LLM to watch the agent's reasoning for risky behavior during deployment. Research (Baker et al.) shows it catches more than watching actions alone, though optimizing against the monitor may teach models to hide their reasoning. Benchmarks such as R-Judge test LLMs as safety-risk monitors.

## Key Points from Sources

- **cs329z Lecture 17**

## Related Concepts

- [[Reward Hacking]] (related to) — Used to catch hacking in reasoning models
- [[Activation Probing]] (contrasts with) — Probes often beat CoT monitors on open models
- [[Input and Output Guardrails]] (related to) — Runtime monitoring companion
