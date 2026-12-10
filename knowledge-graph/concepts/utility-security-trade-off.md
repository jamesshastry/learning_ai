---
aliases: ["Utility vs Security"]
tags: [evaluation, security, defense]
type: concept
first_seen: cs329z/17
sources:
  - course: cs329z
    lecture: "17"
    timestamps: ["46:08", "46:42", "01:13:53"]
---
# Utility-Security Trade-off

Agent runs need two scores: utility (did it finish the user's task) and security (did it refuse the attacker's goal). An agent that refuses to read any email is perfectly secure and useless. Every defense in the lecture gives up some utility for security; CaMeL drops attack success to about zero but with lower utility.

## Key Points from Sources

- **cs329z Lecture 17**

## Related Concepts

- [[CaMeL]] (related to) — Clear example of trading utility for security
- [[Action-Selector Pattern]] (related to) — Safe but very limited
