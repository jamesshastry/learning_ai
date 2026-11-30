---
aliases: ["RL environment", "RL task", "agent sandbox task", "reinforcement learning environment", "agentic environment", "training environment", "RL simulation", "agentic training environment", "Post-Training Environment"]
tags: [agent-data, rl, reinforcement-learning, rl-environments, agent-training, simulation, product-alignment, agentic-data, post-training, evals]
type: concept
first_seen: cs329z/11
sources:
  - course: cs329z
    lecture: "11"
    timestamps: ["16:38", "18:22", "22:49"]
  - course: agentic-ai-summit-2026
    lecture: "116"
    timestamps: ["06:47", "07:29"]
  - course: agentic-ai-summit-2026
    lecture: "19"
    timestamps: ["03:15"]
  - course: own-your-intelligence-2026
    lecture: "03"
    timestamps: ["02:58"]
---
# RL Environment

A training and evaluation artifact composed of three parts: worlds (the messages, emails, slides, docs and sheets of a realistic project), apps (high-fidelity clones of Salesforce, ServiceNow, Microsoft 365 driven via MCP, CLI, or computer use), and tasks (prompts plus verifiers, where verifiers are rubrics or unit tests usable for eval or training).

## Key Points from Sources

- **cs329z Lecture 11**
- **agentic-ai-summit-2026 Lecture 116**
- **agentic-ai-summit-2026 Lecture 19**
- **own-your-intelligence-2026 Lecture 03**

## Related Concepts

- [[Verifier]] (uses) — Every task needs a checker for reward
- [[Reinforcement Learning]] (enables) — Environments are where RL practice happens
- [[Capability Cycle]] (component of) — environments are the representation step that carries a capability into training
- [[Synthetic Data]] (enables) — the environment is the generator of training trajectories
- [[Distributional Coverage Problem]] (constrained by) — the hard part is covering all worlds x apps x tasks in the economy
- [[Verifier]] (component of) — the scoring half of a task
- [[Data Room]] (instance of) — the concrete realization of a "world" in the legal environment
