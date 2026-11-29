---
aliases: ["SCWM", "structural causal world models"]
tags: [causal-models, assurance, formal-methods, safety-engineering]
type: concept
first_seen: agentic-ai-summit-2026/100
sources:
  - course: agentic-ai-summit-2026
    lecture: "100"
    timestamps: ["03:35", "07:00", "11:00"]
---
# Structural Causal World Model

An explicitly engineered (not automatically learned) four-layer model of the operating world — an ontology of things that matter, a model of uncertainty, bounds on that uncertainty, and a formally verifiable algorithm layer — into which security is bound so that attacks can be analysed as interventions on a causal dependency graph.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 100**

## Related Concepts

- [[Safety Metric Deviation]] (enables) — propagating attack interventions through the causal graph yields deviations in safety metrics
- [[Physical Attack Surface]] (contrasts with) — SCWMs are the modelling response to attack surfaces that classical security analysis misses
