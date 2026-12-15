---
aliases: ["levels of freedom", "autonomy level", "degree of autonomy", "Robot Autonomy"]
tags: [trust, agents, human-agent-interaction, taxonomy, autonomy, control]
type: concept
first_seen: cmu-agents-f26/22
sources:
  - course: cmu-agents-f26
    lecture: "22"
    timestamps: ["45:40", "46:03"]
  - course: cs4756
    lecture: "01"
    timestamps: []
---
# Autonomy Levels

The degree to which a robot can act without human intervention. Classified on a spectrum from autonomy purist (must be general-purpose and fully autonomous) to autonomy neutral (at least somewhat intelligent) to autonomy rebel (manual control is acceptable). Combined with morphology, forms a 3x3 taxonomy: e.g., Terminator (humanoid + fully autonomous), Atlas (humanoid + autonomy neutral), Gundam (humanoid + manual control), Wall-E (manipulator + fully autonomous), L5 Vehicle (any DoFs + fully autonomous), Chopsticks (any DoFs + manual).

## Key Points from Sources

- **cmu-agents-f26 Lecture 22**
- **cs4756 Lecture 01**

## Related Concepts

- [[Calibrated Trust]] (related to) — Each level should depend on checks that show the agent can handle that much freedom.
- [[Robot]] (part of) — Autonomy level is the second axis in robot classification alongside morphology
- [[Generalizability]] (related to) — Higher generalizability enables greater autonomy across varied situations
