---
aliases: ["Identify-Evaluate-Update", "identify evaluate update"]
tags: [prompting, rule-encoding, design-qa]
type: concept
first_seen: config-2026/18
sources:
  - course: config-2026
    lecture: "18"
    timestamps: ["10:50", "10:53", "11:01", "13:09", "17:17"]
---
# IEU Framework

A three-step method for correcting an agent that misreads intent. Identify the heuristic by asking the AI why it made the choice, evaluate the gap between its reasoning and the exact design standard, then update the rules engine so the mistake never recurs. Framed as mentoring a junior assistant you only have to correct once.

## Key Points from Sources

- **config-2026 Lecture 18**

## Related Concepts

- [[Metacognitive Prompt]] (enables) — IEU is the structure of a metacognitive prompt
- [[Committed Rule Learning]] (prerequisite for) — the Update step produces the rule that gets committed
- [[Metacognition]] (uses) — forces the model to reflect on its own mistake
