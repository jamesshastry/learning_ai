---
aliases: ["EAV"]
tags: [data-modeling, anti-pattern, databases]
type: concept
first_seen: agentic-ai-summit-2026/159
sources:
  - course: agentic-ai-summit-2026
    lecture: "159"
    timestamps: ["03:03"]
---
# Entity-Attribute-Value Model

A highly generic schema design in which facts are stored as entity/attribute/value triples rather than typed columns. Sett found it in a Genentech data mart and identifies it as not conducive to running agents on top of, since the semantics an agent needs are not visible in the schema.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 159**

## Related Concepts

- [[Structural Readiness]] (contrasts with) — cited as a concrete failure of structural readiness
