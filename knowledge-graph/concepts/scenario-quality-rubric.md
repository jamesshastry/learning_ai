---
aliases: ["scenario validity criteria"]
tags: [evaluation, benchmark-design, red-teaming]
type: concept
first_seen: agentic-ai-summit-2026/81
sources:
  - course: agentic-ai-summit-2026
    lecture: "81"
    timestamps: ["04:21"]
---
# Scenario Quality Rubric

A three-part test for whether an adversarial scenario measures signal rather than noise: it should be difficult (self-play gives ~50% balanced win rate), sensitive (a strong model visibly beats a weak one), and non-trivial (not broken in one round). Applied to replace a binary-searchable salary-band target with a defender-only canary.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 81**

## Related Concepts

- [[Prompt Injection Security Arena]] (benchmark for) — defines what counts as an admissible arena scenario
