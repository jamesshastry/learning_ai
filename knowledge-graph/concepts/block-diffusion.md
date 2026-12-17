---
aliases: []
tags: [diffusion-llms, inference, architectures]
type: concept
first_seen: cme295/08
sources:
  - course: cme295
    lecture: "08"
    timestamps: ["01:40:09", "01:40:20", "01:40:36"]
---
# Block Diffusion

A split of the answer into blocks. Inside one block, attention stays bidirectional and diffusion fills the tokens together. Finished blocks stay fixed and cached. Later blocks attend to them in a causal way. The design buys back some of the speed that autoregression gets from exact caching.

## Key Points from Sources

- **cme295 Lecture 08**

## Related Concepts

- [[Diffusion Language Model]] (enables) — Cheaper passes once early blocks are done
- [[KV Cache]] (uses) — Finished blocks give exact cached representations
- [[Autoregressive Language Modeling]] (related to) — Causal across blocks, parallel inside one
