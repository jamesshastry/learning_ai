---
aliases: ["compaction", "compaction strategy", "context compression", "history compaction", "context compaction"]
tags: [agents, long-context, memory, optimization, context, middleware, context-window]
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
  - course: own-your-intelligence-2026
    lecture: "02"
    timestamps: ["04:47"]
---
# Summarization Middleware

Strategies for when the context window fills up. Delete tool outputs that were needed only for the next turn, keep a sliding window of recent turns, or (most popular) summarize everything so far into predefined buckets such as current progress and remaining work, then continue from the summary. The strategies can be combined. Raw reasoning traces mostly don't survive.

## Key Points from Sources

- **cme295 Lecture 06**
- **cmu-agents-f26 Lecture 01**
- **cmu-agents-f26 Lecture 03**
- **own-your-intelligence-2026 Lecture 02**

## Related Concepts

- [[Summarization Middleware]] (related to) — Structured summarization is the most popular compaction strategy
- [[Memory Systems (Agentic Systems)]] (contrasts with) — Compaction is conversation-level; memory persists across conversations
- [[Agent-Environment Loop]] (enables) — Compaction permits longer trajectories but may discard critical instructions.
- [[Prefix Caching]] (contrasts with) — Caching reduces repeated computation without shortening visible history; compaction shortens the history itself.
- [[Middleware]] (component of) — the canonical before-model-call hook
