---
aliases: ["DIAYN objective", "diversity objective", "skill MI objective"]
tags: [skill-discovery, mutual-information, intrinsic-motivation]
type: concept
first_seen: cs4756/26
sources:
  - course: cs4756
    lecture: "26"
    timestamps: []
---
# diayn_objective

The training objective for DIAYN:
  max I(S; Z) + H(A | S, Z)
where:
  - I(S; Z): mutual information between visited states S and skill code Z
    — different skills should visit different states
  - H(A|S,Z): entropy of actions given state and skill — skills should
    remain diverse in action space
Implemented by training a discriminator q_φ(z|s) and using intrinsic reward r_z(s) = log q_φ(z|s) - log p(z).


## Key Points from Sources

- **cs4756 Lecture 26**

## Related Concepts

- [[unsupervised_skill_discovery]] (related to)
