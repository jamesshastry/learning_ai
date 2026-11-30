---
aliases: ["autoregressive decoding", "causal generation", "autoregressive paradigm", "sequential decoding", "AR LLM", "Autoregressive Generation"]
tags: [transformer, generation, sequence-modeling, autoregressive, inference-efficiency, llm-architecture]
type: concept
first_seen: cs4756/25
sources:
  - course: cs4756
    lecture: "25"
    timestamps: []
  - course: agentic-ai-summit-2026
    lecture: "61"
    timestamps: ["03:44"]
---
# autoregressive_generation

The paradigm used by practically all of today's language models, in which tokens are generated one at a time conditioned on prior tokens. Grover frames it as the last remaining serial bottleneck in a field otherwise built on parallelization.

## Key Points from Sources

- **cs4756 Lecture 25**
- **agentic-ai-summit-2026 Lecture 61**

## Related Concepts

- [[masking]] (enabled by)
- [[decision_transformer]] (used in)
- [[Parallelization as AI's Driving Principle]] (contrasts with) — The one major component of the stack that has not yet been parallelized.
