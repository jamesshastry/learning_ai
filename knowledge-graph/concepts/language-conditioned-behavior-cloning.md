---
aliases: ["LCBC"]
tags: [language-conditioned, behavior-cloning]
type: concept
first_seen: cs4756/23
sources:
  - course: cs4756
    lecture: "23"
    timestamps: []
---
# Language-Conditioned Behavior Cloning

Trains a language-conditioned policy pi_theta(a_t | s_t, l) by maximizing log-likelihood: theta* = argmax_theta E_{(l,s,a)}[log pi_theta(a | s, l)]. Compared to GCBC, relabeling is much harder because generating a new language description for an achieved state requires an LLM or human annotator.


## Key Points from Sources

- **cs4756 Lecture 23**

## Related Concepts

- [[Imitation Learning]] (type of)
- [[Language-Conditioned Policy]] (trains)
- [[Goal-Conditioned Behavior Cloning]] (contrast)
