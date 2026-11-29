---
aliases: ["automated red teaming", "automatic attack generation loop"]
tags: [red-teaming, evaluation, optimization, agent-security]
type: concept
first_seen: agentic-ai-summit-2026/14
sources:
  - course: agentic-ai-summit-2026
    lecture: "14"
    timestamps: ["06:34", "07:33"]
---
# Automatic Red Teaming

An optimization loop for attacking agentic systems: a generator produces attack candidates, they are launched in the environment the target agent operates in, feedback returns, and the generator is updated. Generators may use search, evolutionary/genetic algorithms, gradient-based methods, or RL, and the framework can itself be agentic.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 14**

## Related Concepts

- [[Super Red]] (instance of) — SuperRed is the open-source ecosystem realization of this loop
- [[Agentic AI Attack Surface]] (benchmark for) — red teaming is how the attack surface is empirically measured
