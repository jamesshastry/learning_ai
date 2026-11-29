---
aliases: ["consensus@k", "majority voting", "cons@k", "Majority Voting", "Marginal Inference"]
tags: [evaluation, metrics, decoding, reasoning, optimization, theory]
type: concept
first_seen: cme295/07
sources:
  - course: cme295
    lecture: "07"
    timestamps: ["28:28", "51:55"]
  - course: llm-agents-f24
    lecture: "01"
    timestamps: ["46:25", "47:07", "48:06", "49:54"]
---
# Self-Consistency

A decoding strategy that samples multiple reasoning paths from an LLM and selects the most frequent final answer via majority vote, grounded in the machine learning principle of maximum marginal inference over latent reasoning paths.

## Key Points from Sources

- **cme295 Lecture 07**
- **llm-agents-f24 Lecture 01**

## Related Concepts

- [[Pass@k]] (contrasts with) — Majority vote needs no verifier, unlike pass@k
- [[LLM-as-a-Judge]] (enables) — Majority vote over several judgments reduces judge noise
- [[Chain-of-Thought Prompting]] (requires) — Self-consistency requires intermediate reasoning steps to generate diverse paths.
- [[Chain-of-Thought Decoding]] (related to) — Both leverage multiple generation paths; CoT decoding explores via top-k tokens.
