---
aliases: ["lifelong learning", "sequential task learning", "Online Learning", "Production Learning Loop", "continuous learning", "continual training", "in-loop model updates"]
tags: [continual-learning, catastrophic-forgetting, transfer-learning, training, application, theory, agents, learning-algorithms, open-problem, long-horizon]
type: concept
first_seen: cs4756/22
sources:
  - course: cs4756
    lecture: "22"
    timestamps: []
  - course: mse435
    lecture: "06"
    timestamps: ["36:03", "36:07", "37:17", "37:45"]
  - course: agentic-ai-summit-2026
    lecture: "113"
    timestamps: ["08:04", "08:20", "09:44"]
  - course: agentic-ai-summit-2026
    lecture: "16"
    timestamps: ["11:09"]
---
# Continual Learning

The emerging capability for AI models to learn from production interactions with sparse, implicit reward signals — such as whether a user accepted or reverted a code suggestion. Represented by Cursor's composer model (online training from user behavior) and Applied Compute's context basing (offline agents extracting learnings from traces). The "holy grail" and next major bottleneck in AI development.

## Key Points from Sources

- **cs4756 Lecture 22**
- **mse435 Lecture 06**
- **agentic-ai-summit-2026 Lecture 113**
- **agentic-ai-summit-2026 Lecture 16**

## Related Concepts

- [[Catastrophic Forgetting]] (part of) — Catastrophic forgetting is the primary failure mode that continual learning methods address.
- [[Transfer Learning]] (related to) — Continual learning is the sequential multi-task variant of transfer learning.
- [[Multi-Task Learning]] (contrasts with) — Multi-task learning sees all data simultaneously; continual learning sees it incrementally.
- [[RLVR (RL with Verifiable Rewards)]] (extends) — Continual learning extends RL to production settings with sparse rather than dense rewards.
- [[Enterprise Model Specialization]] (enables) — Continual learning allows specialized models to improve over time from actual enterprise usage.
- [[Expertise]] (enables) — the continual learning algorithm sets the slope of expertise growth
- [[Long Horizon Agents]] (enables) — proposed route to human-like multi-year goal pursuit without multi-year rollouts
- [[Agent Harness]] (contrasts with) — a trained, back-propagated alternative to untrained scaffolding
