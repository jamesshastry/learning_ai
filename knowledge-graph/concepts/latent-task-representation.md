---
aliases: ["task latent", "latent task variable", "latent context"]
tags: [latent-representation, multi-task-learning, task-specification]
type: concept
first_seen: cs4756/23
sources:
  - course: cs4756
    lecture: "23"
    timestamps: []
---
# Latent Task Representation

A continuous latent vector z used as the task specification: pi(a | s, z). Provides a compact continuous representation where similar tasks map to nearby embeddings, capturing inter-task geometry that discrete indices cannot. Can be jointly learned or pre-trained. Has low interpretability; expressiveness and grounding depend on data.


## Key Points from Sources

- **cs4756 Lecture 23**

## Related Concepts

- [[Task Specification]] (type of)
- [[Task Index]] (related)
