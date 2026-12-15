---
aliases: ["mixed-initiative user interfaces", "Mixed Initiative", "Mixed-Initiative Systems"]
tags: [human-agent-interaction, hci, interaction-design, history, decision-theory, interaction, human-centered-ai, autonomy]
type: concept
first_seen: cmu-agents-f26/19
sources:
  - course: cmu-agents-f26
    lecture: "19"
    timestamps: ["08:43", "09:23", "15:37"]
  - course: cs329z
    lecture: "19"
    timestamps: ["07:24", "08:28", "22:45"]
  - course: cs347
    lecture: "10"
    timestamps: []
---
# Mixed-Initiative Interaction

Horvitz's 1999 framework for systems where both user and agent can take the lead. It scores each case of "agent acts or not" against "user has the goal or not" with a utility, using p(G | E), the chance the goal is real given the evidence. Its 12 design principles stress uncertainty, attention and timing, the cost of poor guesses, and learning by observing.

## Key Points from Sources

- **cmu-agents-f26 Lecture 19**
- **cs329z Lecture 19**
- **cs347 Lecture 10**

## Related Concepts

- [[Proactive Assistance]] (enables) — Its guidelines on goals and timing still shape how agents should intervene.
- [[Expected Utility of Interruption]] (prerequisite for) — GUMBO's trigger rule comes from this framework
- [[Proactive Agent]] (prerequisite for) — Early design principles still apply
- [[Expected Utility of Action]] (uses) — Formalizes act, ask, or do nothing
- [[Direct Manipulation]] (related to) — Resolves the debate between the two poles
- [[Interface Agents]] (related to) — Resolves the debate between the two poles
