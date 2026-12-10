---
aliases: ["Shostack's Four Steps", "Agent Threat Model"]
tags: [safety, security, methodology]
type: concept
first_seen: cs329z/17
sources:
  - course: cs329z
    lecture: "17"
    timestamps: ["01:10", "11:02", "11:57"]
---
# Threat Modeling

A written plan of what to defend, made before any safety evaluation. Shostack's four steps ask: what are you building, what can go wrong, what do you do about it, and did you do a decent job. For agents, the lecture adds three questions: who attacks (an outside user, a third party who controls content, a compromised tool or agent, or the model itself), through what channel (direct prompt, retrieved content, tool outputs, memory, training data), and to what end (leak data, hijack actions, harmful output). You cannot judge an agent safe until you list its tools, data and inputs.

## Key Points from Sources

- **cs329z Lecture 17**

## Related Concepts

- [[STRIDE]] (related to) — STRIDE is the checklist used to find threats
- [[Prompt Injection]] (related to) — A main attack channel in the agent threat model
- [[Agentic Misalignment]] (related to) — The model itself can be the attacker
