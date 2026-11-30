---
aliases: ["LCBC"]
tags: [imitation-learning, robotics, language, language-conditioned, behavior-cloning]
type: concept
first_seen: cs224r/15
sources:
  - course: cs224r
    lecture: "15"
    timestamps: ["49:09", "49:34"]
  - course: cs4756
    lecture: "23"
    timestamps: []
---
# Language-Conditioned Behavior Cloning

Trains a language-conditioned policy pi_theta(a_t | s_t, l) by maximizing log-likelihood: theta* = argmax_theta E_{(l,s,a)}[log pi_theta(a | s, l)]. Compared to GCBC, relabeling is much harder because generating a new language description for an achieved state requires an LLM or human annotator.


## Key Points from Sources

- **cs224r Lecture 15**
- **cs4756 Lecture 23**

## Related Concepts

- [[Low-Level Policy]] (example of) — A language-conditioned low level
- [[Imitation Learning]] (type of)
- [[Language-Conditioned Policy]] (trains)
- [[Goal-Conditioned Behavior Cloning]] (contrast)
