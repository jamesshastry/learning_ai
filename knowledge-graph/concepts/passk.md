---
aliases: ["pass at k", "pass@1", "pass@k", "coverage", "Pass At K Oracle"]
tags: [evaluation, metrics, code, math, reasoning, search, sampling, test-time-scaling, non-determinism, benchmarks]
type: concept
first_seen: cme295/07
sources:
  - course: cme295
    lecture: "07"
    timestamps: ["17:15", "18:18", "24:02", "25:20"]
  - course: cmu-agents-f26
    lecture: "06"
    timestamps: ["40:00"]
  - course: cmu-agents-f26
    lecture: "20"
    timestamps: ["05:14", "06:27", "09:13"]
  - course: cs329a
    lecture: "01"
    timestamps: ["22:43", "36:57", "52:06"]
  - course: cs329a
    lecture: "02"
    timestamps: ["07:50", "08:28", "01:01:34"]
  - course: cs329a
    lecture: "03"
    timestamps: ["15:41", "01:00:41"]
  - course: cs329a
    lecture: "06"
    timestamps: ["06:19", "52:56", "1:03:15"]
  - course: cs329a
    lecture: "08"
    timestamps: ["14:11", "17:37", "18:34"]
  - course: cs329z
    lecture: "15"
    timestamps: ["13:24", "01:15:57", "01:16:53"]
---
# Pass@k

The probability that at least one of k attempts succeeds, relevant when you can afford multiple attempts and have a verifier (e.g., test cases). Estimated without bias by sampling n >= k outputs with c correct: pass@k = 1 - C(n-c, k) / C(n, k), derived from drawing k failures without replacement. pass@1 reduces to c/n; pass@k rises with temperature up to a sweet spot (~0.8) and degrades past T~1.

## Key Points from Sources

- **cme295 Lecture 07**
- **cmu-agents-f26 Lecture 06**
- **cmu-agents-f26 Lecture 20**
- **cs329a Lecture 01**
- **cs329a Lecture 02**
- **cs329a Lecture 03**
- **cs329a Lecture 06**
- **cs329a Lecture 08**
- **cs329z Lecture 15**

## Related Concepts

- [[Self-Consistency]] (contrasts with) — consensus@k is used when no inference-time verifier exists
- [[Sampling Temperature]] (related to) — At T=0 pass@k is flat in k; higher T adds diversity until outputs degrade
- [[Execution-Based Code Evaluation]] (part of) — The metric depends on executable tests as its correctness oracle.
- [[Horizontal Scaling (Best-of-N)]] (prerequisite for) — Selection cannot beat coverage, so low pass at k calls for more diversity first.
- [[On-Policy Reinforcement Learning]] (related to) — It also shows how good the candidate set is that reinforcement learning samples from.
- [[Repeated Sampling]] (related to) — Coverage curves are plotted against number of samples
- [[Self-Improvement]] (related to) — Debate whether RL raises pass@1 only or also the underlying capability
- [[Long Tail of Hard Problems]] (related to) — Per-problem exponential plus long tail yields aggregate power law
- [[Generation-Verification Gap]] (related to) — The gap between this upper bound and actual selection accuracy
- [[Train-Time Scaling]] (related to) — Open question of why it does not raise pass@k
- [[n@k Metric]] (contrasts with) — pass@k allows unlimited attempts, while n@k limits submissions
- [[Test-Time Compute]] (related to) — Grows log-linearly with sampling budget
- [[Pass^k Reliability]] (contrasts with) — Reliability counterpart
- [[Non-Deterministic Agent Systems]] (related to) — Addresses variance across rollouts
