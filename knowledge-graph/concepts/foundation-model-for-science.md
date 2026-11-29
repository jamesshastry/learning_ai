---
aliases: ["Scientific Foundation Model", "domain foundation model", "scientific foundation model"]
tags: [architecture, ai-for-science, foundation-models, transformers, scientific-machine-learning]
type: concept
first_seen: mit-6s191/08
sources:
  - course: mit-6s191
    lecture: "08"
    timestamps: ["21:33", "22:06"]
  - course: scientific-computing
    lecture: "116"
    timestamps: ["01:14", "01:47", "02:37"]
---
# Foundation Model for Science

A large neural network trained on diverse scientific simulation data across multiple domains, scales, and resolutions, then fine-tuned for specific applications. Analogous to LLM foundation models but for scientific prediction. Example: Earth system model trained on diverse weather data.

## Key Points from Sources

- **mit-6s191 Lecture 08**
- **scientific-computing Lecture 116**

## Related Concepts

- [[Deep Learning Emulator]] (extends) — Foundation models generalize the emulator concept across scientific domains.
- [[Transformer Architecture with Attention]] (instance of) — Uses the same architecture shown for large language models, unchanged.
- [[Refinement Tuning]] (enabled by) — A raw foundation model needs refinement tuning to work well on a target application.
- [[Specialty Data]] (enabled by) — Owning a large domain-specific corpus is what makes a domain foundation model possible.
