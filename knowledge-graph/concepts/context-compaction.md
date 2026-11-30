---
aliases: ["compaction", "compaction strategy", "context compression", "history compaction", "context summarization", "context compaction", "Summarization Middleware"]
tags: [agents, long-context, memory, optimization, context, long-horizon, context-engineering, failure-modes, middleware, context-window]
type: concept
first_seen: cme295/06
sources:
  - course: cme295
    lecture: "06"
    timestamps: ["01:29:24", "01:29:56", "01:30:15", "01:30:43"]
  - course: cmu-agents-f26
    lecture: "01"
    timestamps: ["03:14", "44:12"]
  - course: cmu-agents-f26
    lecture: "03"
    timestamps: ["01:06:00", "01:10:15"]
  - course: cs329a
    lecture: "17"
    timestamps: ["17:05", "17:48"]
  - course: cs329z
    lecture: "02"
    timestamps: ["01:15:15", "01:15:32", "01:15:53"]
  - course: own-your-intelligence-2026
    lecture: "02"
    timestamps: ["04:47"]
---
# Context Compaction

Strategies for when the context window fills up. Delete tool outputs that were needed only for the next turn, keep a sliding window of recent turns, or (most popular) summarize everything so far into predefined buckets such as current progress and remaining work, then continue from the summary. The strategies can be combined. Raw reasoning traces mostly don't survive.

## Key Points from Sources

- **cme295 Lecture 06**
- **cmu-agents-f26 Lecture 01**
- **cmu-agents-f26 Lecture 03**
- **cs329a Lecture 17**
- **cs329z Lecture 02**
- **own-your-intelligence-2026 Lecture 02**

## Related Concepts

- [[Memory Systems (Agentic Systems)]] (contrasts with) — Compaction is conversation-level; memory persists across conversations
- [[Perception-Action Loop]] (enables) — Compaction permits longer trajectories but may discard critical instructions.
- [[Prompt Caching]] (contrasts with) — Caching reduces repeated computation without shortening visible history; compaction shortens the history itself.
- [[Context Engineering]] (part of) — One mechanism for managing long contexts
- [[Recursive Language Models]] (contrasts with) — RLMs aim to avoid compaction altogether
- [[Middleware]] (component of) — the canonical before-model-call hook
