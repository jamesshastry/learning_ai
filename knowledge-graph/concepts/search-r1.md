---
aliases: []
tags: [agentic-rag, reinforcement-learning]
type: concept
first_seen: cs329z/03
sources:
  - course: cs329z
    lecture: "03"
    timestamps: ["01:12:08", "01:13:40", "01:13:54"]
---
# Search-R1

Training an LLM with RL (PPO or GRPO) to interleave reasoning with search calls, instead of hand-designing the retrieval loop. During rollout, emitted queries hit a search engine and results re-enter the context as information tokens. The reward is outcome-only, and it beat R1, SFT and plain RAG baselines.

## Key Points from Sources

- **cs329z Lecture 03**

## Related Concepts

- [[Agentic RAG]] (example of) — Learns the search policy end to end
- [[RAG]] (related to) — Compared against standard RAG
