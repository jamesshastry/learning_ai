---
aliases: ["action diffusion", "diffusion-based policy", "Diffusion Policy", "diffusion_policy"]
tags: [imitation-learning, generative-models, diffusion, policy-class, scaling, robot-learning, deep-learning, policy, behavior-cloning, action-generation]
type: concept
first_seen: cs224r/02
sources:
  - course: cs224r
    lecture: "02"
    timestamps: ["44:08", "48:29", "50:00"]
  - course: cs224r
    lecture: "18"
    timestamps: ["18:34", "18:48"]
  - course: cs4756
    lecture: "02"
    timestamps: []
  - course: cs4756
    lecture: "24"
    timestamps: []
---
# Diffusion Policy

A visuomotor robot policy (Chi et al. 2023) that applies diffusion model denoising to generate action sequences conditioned on observation history. At inference, iteratively denoises a random action sequence:
  a_H^(K) -> a_H^(K-1) -> ... -> a_H^(0)
Key design choices: (1) observation history o_{t-H_o+1:t} for partial observability and implicit velocity; (2) action chunking a_{t:t+H_a-1} for temporal correlation. Training loss: L = E_{a,epsilon,k,o}[||epsilon - epsilon_theta(o, a^(k), k)||^2].


## Key Points from Sources

- **cs224r Lecture 02**
- **cs224r Lecture 18**
- **cs4756 Lecture 02**
- **cs4756 Lecture 24**

## Related Concepts

- [[Vision-Language-Action Model]] (component of) — Used by pi0, GR00T N1 and Figure Helix
- [[Multimodal Action Distribution]] (uses) — Handles multi-human data well
- [[Batch Online Reinforcement Learning]] (component of) — Expressive policies give batch data breadth
- [[End-to-End Robot Learning]] (related to) — Diffusion Policy is a specific end-to-end policy architecture
- [[Transformer Policy]] (related to) — Both are large-capacity neural policy architectures for manipulation
- [[Diffusion Models]] (applies)
- [[action_chunking]] (uses)
- [[Observation History]] (uses)
- [[Multimodal Action Distribution]] (solves)
