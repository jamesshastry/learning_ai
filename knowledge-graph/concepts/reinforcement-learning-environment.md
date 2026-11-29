---
aliases: ["reinforcement learning environment", "agentic environment", "training environment", "RL simulation", "RLE", "environment service", "agent sandbox runtime", "agentic training environment"]
tags: [reinforcement-learning, rl-environments, agent-training, simulation, product-alignment, sandbox, infrastructure, open-source, agentic-data, post-training, evals]
type: concept
first_seen: agentic-ai-summit-2026/116
sources:
  - course: agentic-ai-summit-2026
    lecture: "116"
    timestamps: ["06:47", "07:29"]
  - course: agentic-ai-summit-2026
    lecture: "19"
    timestamps: ["03:15"]
  - course: agentic-ai-summit-2026
    lecture: "58"
    timestamps: ["05:04", "09:37", "10:54"]
  - course: own-your-intelligence-2026
    lecture: "03"
    timestamps: ["02:58"]
---
# Reinforcement Learning Environment

A training and evaluation artifact composed of three parts: worlds (the messages, emails, slides, docs and sheets of a realistic project), apps (high-fidelity clones of Salesforce, ServiceNow, Microsoft 365 driven via MCP, CLI, or computer use), and tasks (prompts plus verifiers, where verifiers are rubrics or unit tests usable for eval or training).

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 116**
- **agentic-ai-summit-2026 Lecture 19**
- **agentic-ai-summit-2026 Lecture 58**
- **own-your-intelligence-2026 Lecture 03**

## Related Concepts

- [[Capability Cycle]] (component of) — environments are the representation step that carries a capability into training
- [[Synthetic Data]] (enables) — the environment is the generator of training trajectories
- [[Agentic Modeling]] (enables) — environments are the source of agentic training data, unlike scraped web text
- [[Agent Harness]] (contrasts with) — community infrastructure work targeted harnesses, leaving environments as the gap
- [[Distributional Coverage Problem]] (constrained by) — the hard part is covering all worlds x apps x tasks in the economy
- [[Verifier]] (component of) — the scoring half of a task
- [[Data Room]] (instance of) — the concrete realization of a "world" in the legal environment
