---
aliases: ["unified compute layer", "SkyPilot"]
tags: [compute-orchestration, kubernetes, slurm, infrastructure]
type: concept
first_seen: agentic-ai-summit-2026/116
sources:
  - course: agentic-ai-summit-2026
    lecture: "116"
    timestamps: ["44:55", "50:04", "50:51"]
---
# Open Compute Layer

A bring-your-own-compute orchestration tier sitting between workloads and GPUs, above Kubernetes and Slurm rather than replacing them, that unifies neocloud reservations, on-demand instances, on-prem and regional clusters, and CPU sandbox fleets behind one declarative interface.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 116**

## Related Concepts

- [[Open Agentic Stack]] (instance of) — the compute layer of the open agentic stack
- [[Miles]] (enables) — RL jobs split into trainer, rollout server, and sandbox tiers need cross-cluster scheduling
