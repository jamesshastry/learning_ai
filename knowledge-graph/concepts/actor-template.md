---
aliases: ["Actor", "Policy Network", "actor", "template", "Actor Network"]
tags: [actor-critic, policy-gradient, agent-infrastructure, sandboxing, abstraction]
type: concept
first_seen: cs4756/09
sources:
  - course: cs4756
    lecture: "09"
    timestamps: []
  - course: agentic-ai-summit-2026
    lecture: "75"
    timestamps: ["07:22"]
---
# Actor Template

The policy network pi_theta that is updated via the policy gradient in actor-critic methods. It maps states to actions (or action distributions). The actor is updated using advantage-weighted log-probabilities: grad_theta J = (1/N) sum_i grad_theta log pi_theta(a_i|s_i) * A^pi(s_i, a_i).

## Key Points from Sources

- **cs4756 Lecture 09**
- **agentic-ai-summit-2026 Lecture 75**

## Related Concepts

- [[Value Function]] (related to) — The critic provides advantage estimates to train the actor
- [[Advantage Function]] (related to) — The actor gradient is weighted by the advantage from the critic
- [[Agent Substrate]] (component of) — templates are the unit substrate admins create and the controller pre-warms
- [[Runtime Class]] (extends) — templates select sandbox tech the way Kubernetes runtime classes do
