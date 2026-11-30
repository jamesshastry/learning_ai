---
aliases: ["temporal action abstraction", "action sequence prediction", "Action Chunking with Transformers", "action chunking", "ACT"]
tags: [robot-learning, action-generation, temporal-abstraction, imitation-learning, transformer, manipulation, CVAE]
type: concept
first_seen: cs4756/24
sources:
  - course: cs4756
    lecture: "24"
    timestamps: []
  - course: cs4756
    lecture: "25"
    timestamps: []
---
# action_chunking

An imitation learning policy (Zhao et al., RSS 2023) for dexterous bimanual manipulation. Trained as a Conditional VAE (CVAE):
  - CVAE encoder: takes [CLS] + joint states + action sequence,
    outputs style latent z.
  - CVAE decoder (policy): takes camera observations (CNN features),
    joint states, and z; uses a transformer encoder and transformer
    decoder to autoregressively predict a chunk of k future actions.
At inference z=0. Action chunking reduces effective decision frequency and smooths execution.


## Key Points from Sources

- **cs4756 Lecture 24**
- **cs4756 Lecture 25**

## Related Concepts

- [[Diffusion Policy]] (used in)
- [[Transformer Policy]] (is a)
- [[cls_token]] (uses)
- [[CVAE]] (uses)
- [[zhao2023]] (reference)
