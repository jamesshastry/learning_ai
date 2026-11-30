---
aliases: ["program world model", "CWM"]
tags: [models, code, planning, coding-agents, data-curation, trajectories]
type: concept
first_seen: cmu-agents-f26/06
sources:
  - course: cmu-agents-f26
    lecture: "06"
    timestamps: ["01:16:00"]
  - course: cs329z
    lecture: "12"
    timestamps: ["06:06", "07:18"]
---
# Code World Model

Meta FAIR's end-to-end study of training a coding agent. It generated 3M agent trajectories from 10.2k Docker images across 3.15k repos, dropped near-duplicates (pairwise Jaccard similarity below 0.5 within a repo) and kept failed attempts, since the goal was a world model of code environments.

## Key Points from Sources

- **cmu-agents-f26 Lecture 06**
- **cs329z Lecture 12**

## Related Concepts

- [[Localize-Edit-Verify Loop]] (related to) — Predicted effects can prioritize edits before costly real execution.
- [[Rejection Sampling]] (contrasts with) — CWM does not filter by success, which would bias toward what the teacher solves
- [[Negative-Aware Training]] (related to) — Keeping failures motivates later work on learning from failed runs
