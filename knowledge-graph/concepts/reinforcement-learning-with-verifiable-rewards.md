---
aliases: ["RLVR", "verifiable rewards", "reinforcement learning with verifiable rewards", "non-verifiable RL", "verifiable reward signal", "verifiable task", "clean reward signal"]
tags: [reasoning, rl, post-training, reinforcement-learning, training, theory, rlhf, evaluation, coding-agents, reward-design]
type: concept
first_seen: cme295/03
sources:
  - course: cme295
    lecture: "03"
    timestamps: ["01:19:18", "01:20:06", "01:22:52"]
  - course: cme295
    lecture: "04"
    timestamps: ["11:10", "11:57"]
  - course: cs336
    lecture: "16"
    timestamps: ["15:00"]
  - course: cs336
    lecture: "16"
    timestamps: ["15:00"]
  - course: llm-agents-sp25
    lecture: "02"
    timestamps: []
  - course: agentic-ai-summit-2026
    lecture: "121"
    timestamps: ["09:31", "10:35", "10:53"]
  - course: agentic-ai-summit-2026
    lecture: "39"
    timestamps: ["00:26"]
  - course: agentic-ai-summit-2026
    lecture: "62"
    timestamps: ["10:58", "12:24"]
  - course: agentic-ai-summit-2026
    lecture: "88"
    timestamps: ["03:53", "05:43"]
---
# Reinforcement Learning with Verifiable Rewards

RL for reasoning where the reward is computed by checking the final answer (math answer vs ground truth, code vs test cases), often combined with a term requiring a reasoning chain to be present. No learned reward model is needed. Training this way raises accuracy and lengthens reasoning chains over RL steps.

## Key Points from Sources

- **cme295 Lecture 03**
- **cme295 Lecture 04**
- **cs336 Lecture 16**
- **cs336 Lecture 16**
- **llm-agents-sp25 Lecture 02**
- **agentic-ai-summit-2026 Lecture 121**
- **agentic-ai-summit-2026 Lecture 39**
- **agentic-ai-summit-2026 Lecture 62**
- **agentic-ai-summit-2026 Lecture 88**

## Related Concepts

- [[Group Relative Policy Optimization]] (uses) — GRPO is the popular optimizer for RLVR
- [[Chain of Thought]] (related to) — Trains the model to produce reasoning chains unprompted
- [[RLHF]] (contrasts with) — RLHF uses a learned Bradley-Terry reward model for subjective quality
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
- [[Reliability Gap]] (component of) — careless non-verifiable RL raises approval while degrading factual accuracy
- [[Personal AI]] (contrasts with) — the personal AI domain lacks the clean verifiable signal coding enjoys
- [[Reward Hacking]] (enables) — Rewarding only a verifier's output creates the incentive to satisfy the verifier without doing the task.
- [[Group Relative Policy Optimization]] (enabled by) — GRPO is the credit-assignment algorithm used to make outcome-only rewards trainable.
