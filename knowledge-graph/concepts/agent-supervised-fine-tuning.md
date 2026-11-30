---
aliases: ["agent SFT", "SFT for Agents"]
tags: [training, agents, imitation, weight-optimization, distillation]
type: concept
first_seen: cmu-agents-f26/08
sources:
  - course: cmu-agents-f26
    lecture: "08"
    timestamps: ["00:00", "05:21"]
  - course: cs329z
    lecture: "09"
    timestamps: ["52:47", "53:31", "54:34", "56:15", "57:06"]
---
# Agent Supervised Fine-Tuning

Roll out a strong teacher on diverse agentic tasks, optionally filter for success with a verifier, and fine-tune a student on the full trajectories. OpenThoughts-Agent shows the pipeline of task sourcing, teacher selection (not always the strongest), rollout, and filtering. FireAct fine-tuned Llama-2-13B on GPT-4 rollouts across ReAct, CoT, and Reflexion patterns.

## Key Points from Sources

- **cmu-agents-f26 Lecture 08**
- **cs329z Lecture 09**

## Related Concepts

- [[SFT Cold Start]] (enables) — SFT creates a policy competent enough for productive RL exploration.
- [[Supervised Fine-Tuning]] (uses) — Cross-entropy on teacher trajectories
- [[On-Policy Distillation]] (contrasts with) — Off-policy hard distillation vs. on-policy token-level signal
