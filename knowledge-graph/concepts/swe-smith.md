---
aliases: ["programmatic bug generation", "SWE-smith", "SWE-Smith", "R2E-Gym", "Synthetic Bug Injection", "Bug Injection Task Synthesis"]
tags: [training, code, data, agent-training, synthetic-data, coding-agents, code-agents, training-data, synthetic-tasks]
type: concept
first_seen: cmu-agents-f26/06
sources:
  - course: cmu-agents-f26
    lecture: "06"
    timestamps: ["01:05:03"]
  - course: cs329z
    lecture: "02"
    timestamps: ["47:40", "48:32", "50:06"]
  - course: cs329z
    lecture: "11"
    timestamps: ["01:06:35", "01:10:23"]
  - course: cs329z
    lecture: "16"
    timestamps: ["22:01", "37:44", "01:13:54"]
---
# SWE-smith

A pipeline for scaling agent training data for software engineering. An agent installs a GitHub repo into a Docker image, bugs are procedurally injected (reverting PRs with an LLM, deliberately breaking functions), and a task description is generated, with the test suite as the reward. The lecture reports it lifting Qwen 2.5 32B from about 9% to about 40% on SWE-bench Verified.

## Key Points from Sources

- **cmu-agents-f26 Lecture 06**
- **cs329z Lecture 02**
- **cs329z Lecture 11**
- **cs329z Lecture 16**

## Related Concepts

- [[SWE-bench]] (related to) — It scales issue-like training data beyond naturally occurring pull requests.
- [[Reinforcement Learning with Verifiable Rewards]] (uses) — Test cases serve as verifiable rewards
- [[RL Environment]] (enables) — Mass-produces sandbox+task+tests
- [[Verifier]] (uses) — Tests that fail before and pass after the fix
- [[Execution Environment Construction]] (related to) — Automates what was done by hand
