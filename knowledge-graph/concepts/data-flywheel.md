---
aliases: ["data flywheel effect", "virtuous data cycle", "data network effect", "continuous improvement recipe", "hill-climbing machine"]
tags: [data, scaling, ml-vs-robot-learning, feedback-loops, evals, traces, continuous-improvement]
type: concept
first_seen: cs4756/01
sources:
  - course: cs4756
    lecture: "01"
    timestamps: []
  - course: own-your-intelligence-2026
    lecture: "02"
    timestamps: ["14:39", "15:01"]
---
# Data Flywheel

A self-reinforcing feedback loop in ML systems: more users generate more training data, which improves model performance, which attracts more users, which generates more data. The engine behind internet-scale ML successes (search, recommendation, LLMs). Robot learning critically lacks this flywheel because collecting robot experience requires costly physical hardware, real time, and human supervision — making data collection slow and expensive compared to digital ML domains where data is a free byproduct of product use.

## Key Points from Sources

- **cs4756 Lecture 01**
- **own-your-intelligence-2026 Lecture 02**

## Related Concepts

- [[Robot Learning]] (related to) — The absence of a natural data flywheel is a defining bottleneck distinguishing robot learning from standard ML
- [[Generalizability]] (prerequisite for) — Achieving broad generalization requires the data scale that a flywheel would provide
- [[Feedback Acquisition]] (depends on) — curation is impossible without a feedback signal on traces
- [[Three-Way Update Loop]] (culminates in) — the curated data feeds updates to harness, model, or context
