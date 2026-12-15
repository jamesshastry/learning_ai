---
aliases: ["user policy", "simulated user", "user simulator"]
tags: [human-agent-interaction, training, evaluation, simulation, customer-service]
type: concept
first_seen: cmu-agents-f26/18
sources:
  - course: cmu-agents-f26
    lecture: "18"
    timestamps: ["38:53", "40:56"]
  - course: cmu-agents-f26
    lecture: "22"
    timestamps: ["24:25", "55:11", "57:23"]
  - course: cs329z
    lecture: "11"
    timestamps: ["01:13:29", "01:14:01"]
---
# User Simulator

An LLM that plays the human in an agent environment (requests, follow-ups, reactions) so the agent practices interactive tasks. tau-bench grades by comparing final database state, and APIGen-MT turns vetted blueprints into multi-turn trajectories. Personas add dynamism such as hostility or mid-dialogue changes.

## Key Points from Sources

- **cmu-agents-f26 Lecture 18**
- **cmu-agents-f26 Lecture 22**
- **cs329z Lecture 11**

## Related Concepts

- [[Simulator Collapse]] (related to) — Training against one simulator can make the agent fit only that user.
- [[Human-Agent Interaction]] (related to) — The simulator must cover personas and failure modes, and it needs checks of its own.
- [[Environment Simulator]] (related to) — Both replace real people or systems with LLMs
