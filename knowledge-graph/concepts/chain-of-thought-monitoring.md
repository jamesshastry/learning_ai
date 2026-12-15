---
aliases: ["reasoning monitoring", "CoT Monitoring"]
tags: [safety, monitoring, agents, defense]
type: concept
first_seen: cmu-agents-f26/13
sources:
  - course: cmu-agents-f26
    lecture: "13"
    timestamps: ["47:52", "49:56"]
  - course: cs329z
    lecture: "17"
    timestamps: ["50:59", "01:14:40", "01:14:59"]
---
# Chain-of-Thought Monitoring

Using an LLM to watch the agent's reasoning for risky behavior during deployment. Research (Baker et al.) shows it catches more than watching actions alone, though optimizing against the monitor may teach models to hide their reasoning. Benchmarks such as R-Judge test LLMs as safety-risk monitors.

## Key Points from Sources

- **cmu-agents-f26 Lecture 13**
- **cs329z Lecture 17**

## Related Concepts

- [[Reward Hacking]] (related to) — RL pressure on visible reasoning may teach models to hide cheating.
- [[Activation Probing]] (contrasts with) — Probes often beat CoT monitors on open models
- [[Input and Output Guardrails]] (related to) — Runtime monitoring companion
