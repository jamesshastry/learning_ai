---
aliases: ["Auto Metrics"]
tags: [judge-calibration, metrics, llm-as-judge]
type: concept
first_seen: cs329z/15
sources:
  - course: cs329z
    lecture: "15"
    timestamps: ["01:13:44", "01:14:12", "01:15:06"]
---
# AutoMetrics

A method that builds a task-specific judge from fewer than 100 human labels. It collects candidates from 48 existing metrics (MetricBank) plus auto-generated LLM- judge criteria, and fits a regression to the human labels to select and weight them. It gets +33.4% Kendall correlation over plain LLM-as-a-Judge and works as a proxy reward.

## Key Points from Sources

- **cs329z Lecture 15**

## Related Concepts

- [[LLM-as-Judge]] (enables) — Calibrates a judge to human judgment
- [[Human Graders]] (uses) — Small set of labels as ground truth
