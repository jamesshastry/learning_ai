---
aliases: ["generative policy", "distributional policy"]
tags: [robot-learning, policy, generative-models, multimodal]
type: concept
first_seen: cs4756/24
sources:
  - course: cs4756
    lecture: "24"
    timestamps: []
---
# stochastic_policy

A policy modeled as a conditional generative model over actions:
  a ~ pi_theta(a | o)
Input is an observation o (plus optional task specification c); output is a sampled action a. Captures multimodal action distributions and supports stochastic exploration. Contrasts with deterministic policies that output a single mean action.


## Key Points from Sources

- **cs4756 Lecture 24**

## Related Concepts

- [[diffusion_policy]] (instantiated by)
- [[VAE]] (instantiated by)
- [[GAN]] (instantiated by)
- [[multimodal_action_distribution]] (solves)
