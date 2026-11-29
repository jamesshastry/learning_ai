---
aliases: ["sandboxed execution", "Agent Sandbox", "Fundamental Compute Unit of Agents", "sandbox", "microVM sandbox", "isolated compute environment"]
tags: [agents, safety, infrastructure, compute, security, agent-training, sandboxing]
type: concept
first_seen: cmu-agents-f26/01
sources:
  - course: cmu-agents-f26
    lecture: "01"
    timestamps: ["49:38", "52:38", "55:12"]
  - course: mse435
    lecture: "08"
    timestamps: ["19:19", "19:32", "20:03", "20:43"]
  - course: agentic-ai-summit-2026
    lecture: "62"
    timestamps: ["19:17", "22:14", "31:01"]
---
# Sandbox as EC2 of Agents

Vercel's Sandbox is the fundamental compute unit for agents, analogous to EC2 for the old cloud. Giving an agent a computer extracts more "IQ points" from a model — in post-training, models are handed Docker containers to "cut their teeth" before they see the world, much like giving a new knowledge worker a laptop. This introduces new attack surfaces (data exfiltration, phishing) requiring agent-specific cybersecurity.

## Key Points from Sources

- **cmu-agents-f26 Lecture 01**
- **mse435 Lecture 08**
- **agentic-ai-summit-2026 Lecture 62**

## Related Concepts

- [[Agent Harness]] (part of) — Production harnesses execute risky actions inside controlled sandboxes.
- [[Dogfooding Rocket Engine]] (example of) — Sandbox reuses the same virtualization primitive that powers every Vercel deployment.
- [[Agentic Infrastructure Triangle]] (part of) — Sandbox is core compute for the infrastructure agents run on.
- [[Reinforcement Learning with Verifiable Rewards]] (component of) — Provides the environment where verifiable coding tasks are executed and graded.
