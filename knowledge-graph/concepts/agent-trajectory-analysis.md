---
aliases: ["trajectory analysis", "verifier accuracy checking", "rubric-human alignment"]
tags: [agent-observability, evals, debugging, verifiers, quality-control, methodology]
type: concept
first_seen: agentic-ai-summit-2026/32
sources:
  - course: agentic-ai-summit-2026
    lecture: "32"
    timestamps: ["03:32", "05:13"]
  - course: own-your-intelligence-2026
    lecture: "03"
    timestamps: ["15:23", "16:16"]
---
# Agent Trajectory Analysis

The quality-control process for verifiers: roll out about ten trajectories of the model being improved, score them all, then use agentic quality control combined with human review to confirm the rubric's ranking matches how humans would stack-rank the same trajectories.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 32**
- **own-your-intelligence-2026 Lecture 03**

## Related Concepts

- [[Verifier]] (validates) — the check that rubric scores are trustworthy enough to train on
- [[Data Quality]] (component of) — the verifier-accuracy half of quality
