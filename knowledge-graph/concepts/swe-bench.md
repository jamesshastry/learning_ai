---
aliases: ["SWE-bench Verified", "SWE-bench-v"]
tags: [evaluation, code, benchmark, benchmarks, software-engineering, coding, data-quality, coding-agents, theory]
type: concept
first_seen: cmu-agents-f26/06
sources:
  - course: cmu-agents-f26
    lecture: "06"
    timestamps: ["59:00", "01:00:03"]
  - course: cs294-agentic-f25
    lecture: "04"
    timestamps: ["01:18:37"]
  - course: cs329a
    lecture: "17"
    timestamps: ["26:02", "26:16", "1:08:52"]
  - course: cs329z
    lecture: "12"
    timestamps: ["15:00", "17:24", "21:13"]
  - course: llm-agents-f24
    lecture: "06"
    timestamps: ["05:00", "08:00", "12:00"]
  - course: llm-agents-sp25
    lecture: "05"
    timestamps: []
---
# SWE-bench

A benchmark for evaluating coding agents on real-world software engineering tasks, consisting of 2294 GitHub issues from 12 Python repositories where agents must generate patches that pass existing test suites — the gold standard for practical coding agent evaluation.

## Key Points from Sources

- **cmu-agents-f26 Lecture 06**
- **cs294-agentic-f25 Lecture 04**
- **cs329a Lecture 17**
- **cs329z Lecture 12**
- **llm-agents-f24 Lecture 06**
- **llm-agents-sp25 Lecture 05**

## Related Concepts

- [[Execution-Based Code Evaluation]] (related to) — Repository tests serve as the benchmark verifier.
- [[AI Task Time Horizon]] (related to) — Used as a comparison for horizon trends
- [[Benchmark Contamination]] (related to) — Repository exposure biases estimates
- [[Task Validity Filtering]] (example of) — Human-annotated validity filtering
- [[Agent-Computer Interface]] (evaluated by) — SWE-agent showed that ACI design dramatically impacts SWE-bench scores.
- [[OpenHands]] (evaluated on) — OpenHands is regularly evaluated on SWE-bench.
