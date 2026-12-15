---
aliases: ["RL with evolving rubrics", "online rubrics", "evolving rubrics", "Online Rubric Evolution"]
tags: [training, reinforcement-learning, evaluation, rubrics, feedback, post-training, self-improvement]
type: concept
first_seen: cmu-agents-f26/10
sources:
  - course: cmu-agents-f26
    lecture: "10"
    timestamps: ["36:16", "37:08", "38:00"]
  - course: cmu-agents-f26
    lecture: "17"
    timestamps: ["38:15", "39:18"]
  - course: agentic-ai-summit-2026
    lecture: "154"
    timestamps: ["04:54"]
---
# Evolving Rubrics

Regenerating rubrics during RL training by comparing a fixed reference policy with the continually improving current policy, identifying what the current reward fails to capture, and folding new rubrics back into the reward model.

## Key Points from Sources

- **cmu-agents-f26 Lecture 10**
- **cmu-agents-f26 Lecture 17**
- **agentic-ai-summit-2026 Lecture 154**

## Related Concepts

- [[Rubric-Based Evaluation]] (part of) — It turns evaluation criteria into a reward that adapts with the policy.
- [[Rubric-Based RL]] (extends) — makes the rubric set adaptive rather than fixed at the start of training
