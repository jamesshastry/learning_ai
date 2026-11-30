---
aliases: []
tags: [moe, routing]
type: concept
first_seen: cs312/15
sources:
  - course: cs312
    lecture: "15"
    timestamps: []
---
# Frozen and Random Routing

Two baseline routers. A random router assigns tokens uniformly, so experts cannot specialize and the model does worse than dense (3.08). A frozen random router matrix ties with a learned router (2.8917 vs 2.8916), probably because the model adapts its embeddings to the router, as in Hash layers.

## Key Points from Sources

- **cs312 Lecture 15**

## Related Concepts

- [[Mixture of Experts]] (component of) — router design choice
