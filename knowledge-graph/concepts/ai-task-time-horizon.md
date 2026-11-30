---
aliases: ["X% time horizon", "50% time horizon", "METR time horizon", "time horizon", "task-completion time horizon", "model run time", "50% task completion horizon"]
tags: [agents, benchmarks, evaluation, long-horizon, metr, agentic-ai, capability-metrics, scaling-laws]
type: concept
first_seen: cme295/07
sources:
  - course: cme295
    lecture: "07"
    timestamps: ["01:11:29", "01:11:51"]
  - course: cs329a
    lecture: "17"
    timestamps: ["05:06", "07:14", "14:01"]
  - course: agentic-ai-summit-2026
    lecture: "72"
    timestamps: ["01:10"]
---
# AI Task Time Horizon

A METR (Model Evaluation & Threat Research) metric that ranks tasks by how long an expert takes (from answering a question to training a whole model) and finds the task length an agent completes at least 50% of the time. Plotted over model release dates, it shows the emergence of longer-horizon agent capabilities.

## Key Points from Sources

- **cme295 Lecture 07**
- **cs329a Lecture 17**
- **agentic-ai-summit-2026 Lecture 72**

## Related Concepts

- [[Agent Evaluation]] (part of) — Outcome-level proxy for agent resilience
- [[METR Task-Length Doubling]] (related to) — The trend of this metric over model release dates
- [[Human Baseline Time Calibration]] (uses) — Human completion times anchor the x-axis
- [[Reliability Gap]] (related to) — 50% versus 80% horizons differ greatly
- [[Strong Scaling]] (contrasts with) — rising task horizons create the compute demand that strong scaling must satisfy
