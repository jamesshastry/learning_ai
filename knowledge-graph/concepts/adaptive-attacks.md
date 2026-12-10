---
aliases: ["Adaptive Attacker"]
tags: [attack, evaluation, red-teaming]
type: concept
first_seen: cs329z/17
sources:
  - course: cs329z
    lecture: "17"
    timestamps: ["01:07:02", "01:07:23", "01:07:58"]
---
# Adaptive Attacks

Attacks designed by someone who knows the defense. Nasr et al. (2025) run a loop: propose candidate attacks, score them, keep the best, update. The attacker can use gradients (white box), RL, search, or creative humans. Against 12 published defenses in four groups (prompting, training, filter models, secret knowledge), adaptive attacks reached 71-100% success where static attacks reached 0-62%.

## Key Points from Sources

- **cs329z Lecture 17**

## Related Concepts

- [[Input and Output Guardrails]] (contrasts with) — Filter and guard models were broken
- [[Action-Selector Pattern]] (related to) — Motivates defenses by design
