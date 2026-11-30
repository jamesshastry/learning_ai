---
aliases: ["latent task variable", "task inference variable z", "task latent", "latent context"]
tags: [meta-learning, representation, meta-rl, representation-learning, latent-representation, multi-task-learning, task-specification]
type: concept
first_seen: cs224r/13
sources:
  - course: cs224r
    lecture: "13"
    timestamps: ["44:28", "49:01", "01:03:21"]
  - course: cs224r
    lecture: "14"
    timestamps: ["44:54", "45:43", "57:14"]
  - course: cs4756
    lecture: "23"
    timestamps: []
---
# Latent Task Representation

A continuous latent vector z used as the task specification: pi(a | s, z). Provides a compact continuous representation where similar tasks map to nearby embeddings, capturing inter-task geometry that discrete indices cannot. Can be jointly learned or pre-trained. Has low interpretability; expressiveness and grounding depend on data.


## Key Points from Sources

- **cs224r Lecture 13**
- **cs224r Lecture 14**
- **cs4756 Lecture 23**

## Related Concepts

- [[Meta-RL as POMDP]] (part of) — The hidden variable in the POMDP view
- [[Posterior Sampling]] (enables) — Sampling from q(z | D_tr) drives exploration
- [[Variational Information Bottleneck]] (uses) — The bottleneck is what compresses the identifier into z
- [[DREAM]] (component of) — The interface between execution and exploration policies
- [[Task Specification]] (type of)
- [[Task Identifier]] (related)
