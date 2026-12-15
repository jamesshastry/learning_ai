---
aliases: ["deep search agent", "deep research"]
tags: [agents, retrieval, research, deep-research, agentic-ai, tool-use]
type: concept
first_seen: cmu-agents-f26/10
sources:
  - course: cmu-agents-f26
    lecture: "10"
    timestamps: ["02:08", "24:09"]
  - course: cs329a
    lecture: "01"
    timestamps: ["41:30", "44:08", "56:07"]
  - course: cs329a
    lecture: "08"
    timestamps: ["00:20", "46:49", "01:07:24"]
  - course: agentic-ai-summit-2026
    lecture: "106"
    timestamps: ["01:13"]
---
# Deep Research Agent

An agent built on a large reasoning model that iteratively issues searches, reads and condenses documents, and corrects itself over multiple turns to answer complex queries. Simple RAG or dumping fetched documents into the prompt is not enough, and relevant information must be identified at each step.

## Key Points from Sources

- **cmu-agents-f26 Lecture 10**
- **cs329a Lecture 01**
- **cs329a Lecture 08**
- **agentic-ai-summit-2026 Lecture 106**

## Related Concepts

- [[Reasoning-Aware Retrieval]] (related to) — Better search helps the agent find good documents in fewer calls.
- [[Function Calling]] (related to) — The agent needs search and browsing tools for every loop.
- [[Agentic Workflow]] (example of) — Parallelization and aggregation pattern
- [[AI Co-Scientist]] (prerequisite for) — Research agents extend toward scientific discovery
- [[Search-o1]] (uses) — Search-o1 is the lecture's recipe
- [[Large Reasoning Models]] (uses) — Base model
