---
aliases: ["inference-time scaling", "inference-time compute", "test-time scaling", "reasoning scaling", "inference scaling", "Inference Scaling", "Test-Time Scaling", "Inference-Time Scaling", "thinking longer", "test time compute", "token maxing", "test time compute era", "test time computer", "Inference-Time Compute Scaling", "Test-Time Compute Scaling"]
tags: [search, inference, agents, language-models, reasoning, thinking-models, scaling, inference-scaling, test-time-compute, optimization, theory, reasoning-models, self-correction, reinforcement-learning, scaling-laws, chain-of-thought, serving, architecture]
type: concept
first_seen: cmu-agents-f26/20
sources:
  - course: cmu-agents-f26
    lecture: "20"
    timestamps: ["06:38", "12:54", "29:02"]
  - course: cs221
    lecture: "05"
    timestamps: ["04:03", "1:13:15", "1:14:20"]
  - course: cs221
    lecture: "20"
    timestamps: ["30:36", "30:46"]
  - course: cs224r
    lecture: "10"
    timestamps: ["01:09:21", "01:09:38"]
  - course: cs294-agentic-f25
    lecture: "01"
    timestamps: ["57:04"]
  - course: cs329a
    lecture: "01"
    timestamps: ["19:35", "23:54", "30:54"]
  - course: cs329a
    lecture: "02"
    timestamps: ["00:00", "11:20", "45:12"]
  - course: cs329a
    lecture: "06"
    timestamps: ["04:51", "06:37", "12:43"]
  - course: cs329a
    lecture: "08"
    timestamps: ["14:03", "35:32", "41:41"]
  - course: cs329z
    lecture: "02"
    timestamps: ["59:57", "01:00:37", "01:02:07", "01:02:35", "01:03:11"]
  - course: cs336
    lecture: "16"
    timestamps: ["15:00"]
  - course: llm-agents-sp25
    lecture: "01"
    timestamps: []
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

Improving accuracy by spending more tokens at inference: chain-of-thought prompting, reasoning LLMs trained to reason at length and self-correct, reasoning-effort settings (GPT-OSS low/medium/high), and repeated sampling. Unlike weight scaling, it is controlled by the user per task. Effort control is trained via token-length penalties (Inkling) or budget-aware rewards with multi-teacher distillation (Kimi K3).

## Key Points from Sources

- **cmu-agents-f26 Lecture 20**
- **cs221 Lecture 05**
- **cs221 Lecture 20**
- **cs224r Lecture 10**
- **cs294-agentic-f25 Lecture 01**
- **cs329a Lecture 01**
- **cs329a Lecture 02**
- **cs329a Lecture 06**
- **cs329a Lecture 08**
- **cs329z Lecture 02**
- **cs336 Lecture 16**
- **llm-agents-sp25 Lecture 01**
- **agentic-ai-summit-2026 Lecture 136**
- **agentic-ai-summit-2026 Lecture 16**
- **agentic-ai-summit-2026 Lecture 19**
- **agentic-ai-summit-2026 Lecture 60**

## Related Concepts

- [[Pass@k]] (related to) — Pass at k shows the coverage that extra sampling can reach.
- [[Horizontal Scaling (Best-of-N)]] (uses) — A simple test-time compute strategy
- [[Verifier]] (uses) — A verifier decides which sampled responses are correct
- [[Markov Decision Process]] (related to) — Both reframe classical CS221 topics for LLMs
- [[Large Language Model]] (component of) — Applied on top of a trained model
- [[Macro Actions in Thinking Models]] (related to) — Macro actions are how the extra budget is spent
- [[Scaling Laws]] (extends) — Test-time compute provides a second axis of scaling beyond training compute
- [[Self-Improvement]] (enables) — Generated traces feed back into fine-tuning and RL
- [[Large Reasoning Models]] (enables) — Thinking models are built on test-time scaling plus fine-tuning
- [[Repeated Sampling]] (composes) — Simplest form of test-time scaling
- [[Parallel vs Sequential Test-Time Scaling]] (composes) — The two basic ways to spend inference compute
- [[Scaling Laws]] (related to) — Inference analogue of pretraining scaling laws
- [[Train-Time Scaling]] (contrasts with) — Compare compute placed at inference versus training
- [[Large-Scale Sampling]] (composes) — Parallel search at scale
- [[Chain-of-Thought Prompting]] (uses) — Simplest form of spending more compute at inference
- [[Self-Consistency]] (uses) — Verifier-free way to aggregate samples
- [[Large Reasoning Models]] (related to) — Models trained to reason at length
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
- [[Unit Distance Conjecture]] (enables) — one of two multiplied trends behind the discovery
- [[Long Horizon Agents]] (enables) — productive longer thinking is the mechanism behind rising task-horizon curves
- [[Post-training Scaling Law]] (contrasts with) — the third compute dimension, applied at serving rather than training
- [[Chain-of-Thought Prompting]] (instance of) — generating reasoning text is the concrete way test-time compute got spent
