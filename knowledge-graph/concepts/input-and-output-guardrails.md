---
aliases: ["gateway", "containment layer", "guardrails", "guardrail", "AI firewall"]
tags: [guardrails, ai-safety, agent-infrastructure, trustworthy-ai, safety, patient-safety, runtime-protection, agent-security]
type: concept
first_seen: agentic-ai-summit-2026/41
sources:
  - course: agentic-ai-summit-2026
    lecture: "41"
    timestamps: ["10:56", "16:49", "22:42"]
  - course: agentic-ai-summit-2026
    lecture: "93"
    timestamps: ["08:22"]
  - course: agentic-ai-summit-2026
    lecture: "97"
    timestamps: ["05:43"]
---
# Input and Output Guardrails

Application-side controls that mediate what an agent can reach — a gateway an agent must pass through to talk to the outside world, plus classifiers, ACLs, and human-in-the-loop checkpoints on key decisions. Panelists argued these belong to whoever ships the application, not to the model parameters.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 41**
- **agentic-ai-summit-2026 Lecture 93**
- **agentic-ai-summit-2026 Lecture 97**

## Related Concepts

- [[Agent Harness]] (component of) — containment is how a harness is made safe in production
- [[Fundamental Protection]] (contrasts with) — Guardrails wrap the deployed system; fundamental protection changes the model itself.
