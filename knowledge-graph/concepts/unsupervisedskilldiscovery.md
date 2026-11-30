---
aliases: ["skill discovery", "DIAYN", "diversity is all you need"]
tags: [skills, exploration, reinforcement-learning, skill-discovery, unsupervised-learning, intrinsic-motivation, hierarchical-rl]
type: concept
first_seen: cs224r/15
sources:
  - course: cs224r
    lecture: "15"
    timestamps: ["01:08:17", "01:08:58"]
  - course: cs4756
    lecture: "26"
    timestamps: []
---
# unsupervised_skill_discovery

Learning a library of diverse, controllable skills without any task reward, before the downstream task is known. Skills are indexed by a latent variable z ~ p(z); the skill-conditioned policy π(a|s,z) is trained to maximize mutual information I(S;Z) between visited states and skill codes. DIAYN (Eysenbach et al.) implements this via a discriminator q_φ(z|s) with intrinsic reward r_z(s) = log q_φ(z|s) - log p(z). Desired properties: diverse, controllable, persistent, reusable.


## Key Points from Sources

- **cs224r Lecture 15**
- **cs4756 Lecture 26**

## Related Concepts

- [[hierarchical_reinforcement_learning]] (enables) — Provides skills for the low level without supervision
- [[skill_modularity]] (related to)
- [[hierarchical_decision_making]] (related to)
- [[diayn_objective]] (related to)
