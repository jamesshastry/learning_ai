---
aliases: []
tags: [workflows, case-study, writing]
type: concept
first_seen: cs329z/06
sources:
  - course: cs329z
    lecture: "06"
    timestamps: ["15:18", "18:41", "24:16"]
---
# STORM

A workflow system that turns a topic into a full Wikipedia-style article with citations. It surveys related articles, identifies perspectives, runs question-and-answer conversations between perspective askers and a search-backed expert, builds an outline from them (in parallel with a direct draft outline), then writes the article. It composes orchestrator-workers, evaluator-optimizer-like loops, prompt chaining and parallelization, and beat RAG baselines on similarity to human articles and rubric scores.

## Key Points from Sources

- **cs329z Lecture 06**

## Related Concepts

- [[Orchestrator-Worker Pattern]] (uses) — LLM decides how many perspectives to generate
- [[Prompt Chaining]] (uses) — Topic to survey to outline to article
- [[Parallelization]] (uses) — Two outline branches run in parallel and merge
