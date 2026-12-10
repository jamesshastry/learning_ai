---
aliases: ["Dual-Agent Architecture", "Coco"]
tags: [architecture, on-device, personalization]
type: concept
first_seen: cs329z/19
sources:
  - course: cs329z
    lecture: "19"
    timestamps: ["50:59", "51:27", "52:15", "53:01", "58:46"]
---
# Observer-Executor Architecture

The design of Coco (Shao et al., "Deep Personalization"). An always-on observer agent runs locally, watches across apps for days, and learns when to trigger help. An execution agent, possibly on a server, runs on demand. User reactions and workflow heuristics (repeating an operation, getting stuck) train the observer. In a 1-week study with 10 users, the timing F1 proxy rose from 0.199 to 0.515. One local GPU can both run and train the observer.

## Key Points from Sources

- **cs329z Lecture 19**

## Related Concepts

- [[Invisible Ambient Agent]] (related to) — The observer is always on
- [[Contextual Integrity]] (related to) — Local capture limits data exposure
