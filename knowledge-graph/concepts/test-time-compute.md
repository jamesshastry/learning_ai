---
aliases: ["inference-time scaling", "reasoning scaling", "thinking longer", "test time compute", "token maxing", "test time compute era", "inference-time compute", "test time computer"]
tags: [inference, reasoning, scaling, optimization, reasoning-models, inference-scaling, self-correction, test-time-compute, reinforcement-learning, scaling-laws, chain-of-thought, serving, architecture]
type: concept
first_seen: cs294-agentic-f25/01
sources:
  - course: cs294-agentic-f25
    lecture: "01"
    timestamps: ["57:04"]
  - course: cs336
    lecture: "16"
    timestamps: ["15:00"]
  - course: agentic-ai-summit-2026
    lecture: "136"
    timestamps: ["03:28"]
  - course: agentic-ai-summit-2026
    lecture: "16"
    timestamps: ["03:08", "03:36"]
  - course: agentic-ai-summit-2026
    lecture: "19"
    timestamps: ["01:46"]
  - course: agentic-ai-summit-2026
    lecture: "60"
    timestamps: ["03:39", "03:52"]
---
# Test-Time Compute

The finding that a model's performance on a task improves the more thinking tokens it spends, so longer trajectories yield better results. The speaker calls this one of the most important mindset shifts in machine learning of recent years, arriving alongside log-linear gains from RL training compute.

## Key Points from Sources

- **cs294-agentic-f25 Lecture 01**
- **cs336 Lecture 16**
- **agentic-ai-summit-2026 Lecture 136**
- **agentic-ai-summit-2026 Lecture 16**
- **agentic-ai-summit-2026 Lecture 19**
- **agentic-ai-summit-2026 Lecture 60**

## Related Concepts

- [[Scaling Laws]] (extends) — Test-time compute provides a second axis of scaling beyond training compute
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
- [[Unit Distance Conjecture]] (enables) — one of two multiplied trends behind the discovery
- [[Long Horizon Agents]] (enables) — productive longer thinking is the mechanism behind rising task-horizon curves
- [[Post-training Scaling Law]] (contrasts with) — the third compute dimension, applied at serving rather than training
- [[Chain-of-Thought Prompting]] (instance of) — generating reasoning text is the concrete way test-time compute got spent
