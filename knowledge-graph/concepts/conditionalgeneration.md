---
aliases: ["conditional generative model", "class-conditional generation"]
tags: [generative-models, conditional-generation, context-conditioning]
type: concept
first_seen: cs4756/24
sources:
  - course: cs4756
    lecture: "24"
    timestamps: []
---
# conditional_generation

Extending any generative model to sample data conditioned on a context signal c:
  x ~ p_theta(x | c)
The context c can be a text prompt, image, pose, segmentation map, depth map, etc. In robotics, conditioning on observations o yields a policy; conditioning on (s_t, a_t) yields a dynamics model.


## Key Points from Sources

- **cs4756 Lecture 24**

## Related Concepts

- [[Stochastic Policy]] (enables)
- [[Dynamics Model]] (enables)
- [[Diffusion Policy]] (enables)
