---
aliases: ["Bootstrap Random Search", "Bootstrapped Demonstrations", "Self-Generated Demonstrations"]
tags: [few-shot, dspy, optimization, prompting]
type: concept
first_seen: cs329z/09
sources:
  - course: cs329z
    lecture: "09"
    timestamps: ["19:10", "19:59", "20:44", "28:44"]
  - course: llm-agents-f24
    lecture: "05"
    timestamps: ["32:11", "33:06", "43:01"]
---
# Bootstrap Few-Shot

Run the program on training inputs, score outputs with the metric, keep traces that score well as candidate demonstrations, and discard the rest (rejection sampling). Then randomly sample subsets of kept traces into the prompt and pick the subset with the best dev-set score. It works for bootstrapping reasoning or labels and beat human chain-of-thought in the DSPy results.

## Key Points from Sources

- **cs329z Lecture 09**
- **llm-agents-f24 Lecture 05**

## Related Concepts

- [[Self-Taught Reasoner]] (related to) — Same rejection-sampling idea, but STaR fine-tunes on the traces
- [[MIPROv2]] (component of) — Stage one of MIPROv2
- [[DSPy]] (part of) — An optimizer in DSPy
- [[Rejection Sampling]] (uses) — Keeps only traces that score well
- [[MePro Optimizer]] (component of) — Bootstrapped demonstrations are a key input to MePro's optimization.
- [[Self-Consistency]] (related to) — Both use multiple samples to find high-quality outputs.
