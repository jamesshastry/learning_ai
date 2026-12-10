---
aliases: []
tags: [evaluation, code, benchmark, benchmarks, coding, coding-agents, swe-bench, software-engineering, theory]
type: concept
first_seen: cmu-agents-f26/06
sources:
  - course: cmu-agents-f26
    lecture: "06"
    timestamps: ["59:00", "01:00:03"]
  - course: cs329a
    lecture: "17"
    timestamps: ["26:02", "26:16", "1:08:52"]
  - course: cs329z
    lecture: "16"
    timestamps: ["05:37", "12:11", "30:20", "48:09"]
  - course: llm-agents-f24
    lecture: "06"
    timestamps: ["05:00", "08:00", "12:00"]
  - course: llm-agents-sp25
    lecture: "05"
    timestamps: []
---
# SWE-bench

A benchmark built from real GitHub issues in popular Python repositories (Jimenez et al., ICLR 2024). The model gets the issue and the code base and must write a patch. The patch passes if the repository's own tests from the fixing pull request pass. The best model scored 1.96% at launch. It became the standard coding-agent eval after Devin used it in March 2024, and the Verified and Multilingual versions are now close to saturated.

## Key Points from Sources

- **cmu-agents-f26 Lecture 06**
- **cs329a Lecture 17**
- **cs329z Lecture 16**
- **llm-agents-f24 Lecture 06**
- **llm-agents-sp25 Lecture 05**

## Related Concepts

- [[Execution-Based Code Evaluation]] (related to) — Repository tests serve as the benchmark verifier.
- [[AI Task Time Horizon]] (related to) — Used as a comparison for horizon trends
- [[Benchmark Contamination]] (related to) — Repository exposure biases estimates
- [[Issue-PR Pairs]] (related to) — The data source for every task
- [[Fail-to-Pass and Pass-to-Pass Tests]] (related to) — How a patch is graded
- [[SWE-bench Verified]] (prerequisite for) — Human-validated subset built later with OpenAI
- [[SWE-agent]] (prerequisite for) — Agent baseline built for the benchmark
- [[Terminal-Bench]] (prerequisite for) — Terminal-Bench drew heavily on SWE-bench's task format
- [[Agent-Computer Interface]] (evaluated by) — SWE-agent showed that ACI design dramatically impacts SWE-bench scores.
- [[OpenHands]] (evaluated on) — OpenHands is regularly evaluated on SWE-bench.
