---
aliases: ["answer checker", "Learned Verifier", "Solution Verifier", "reward source", "rubric", "unit test", "auto-grader"]
tags: [language-models, evaluation, verification, feedback, test-time-scaling, agent-evaluation, reward, verifiers, rubrics, reward-hacking, evals]
type: concept
first_seen: cs221/05
sources:
  - course: cs221
    lecture: "05"
    timestamps: ["1:12:37", "1:15:04"]
  - course: cs329a
    lecture: "01"
    timestamps: ["21:35", "47:10", "51:04"]
  - course: cs329a
    lecture: "02"
    timestamps: ["12:23", "13:06", "20:36", "26:25"]
  - course: cs329a
    lecture: "03"
    timestamps: ["03:23", "05:08", "20:52"]
  - course: cs329z
    lecture: "10"
    timestamps: ["27:19", "37:04", "37:42"]
  - course: cs329z
    lecture: "11"
    timestamps: ["19:08", "20:36", "01:20:36"]
  - course: own-your-intelligence-2026
    lecture: "03"
    timestamps: ["05:38", "07:56"]
---
# Verifier

The logic that scores an agent's trial, best viewed as a classifier over the final environment state with false positives and false negatives. It should map one-to-one to requirements in the instruction. It can be programmatic or based on LLM or agent judges, and it is the hardest and most valuable part of an eval.

## Key Points from Sources

- **cs221 Lecture 05**
- **cs329a Lecture 01**
- **cs329a Lecture 02**
- **cs329a Lecture 03**
- **cs329z Lecture 10**
- **cs329z Lecture 11**
- **own-your-intelligence-2026 Lecture 03**

## Related Concepts

- [[Test-Time Compute]] (component of) — Selecting among many samples needs a way to check them
- [[Generator-Verifier Gap]] (related to) — Verification is the bottleneck for improvement
- [[Agentic Workflow]] (component of) — A standard building block
- [[Generation-Verification Gap]] (related to) — Imperfect verifiers cause the gap
- [[Unit Test Generation and Evaluation]] (related to) — LLM-generated tests as a verification mechanism
- [[GSM8K]] (uses) — First trained on GSM8K solutions labeled by final-answer match
- [[Outcome Reward Model]] (related to) — The 2021 verifier scores whole solutions like an ORM
- [[Instruction-Verifier Alignment]] (related to)
- [[Reward Hacking]] (related to) — Weak verifiers are what agents exploit
- [[LLM-as-Judge]] (uses) — Judges handle fuzzy criteria at the cost of stochasticity
- [[RL Environment]] (component of) — Third piece of the task/sandbox/verifier triad
- [[Agent Trajectory Analysis]] (validated by) — how verifier accuracy is actually checked
- [[Experts Measure the Frontier]] (depends on) — authorship requires someone who can judge frontier work
