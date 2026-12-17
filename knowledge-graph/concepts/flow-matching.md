---
aliases: []
tags: [image-generation, generative-models]
type: concept
first_seen: cme295/09
sources:
  - course: cme295
    lecture: "09"
    timestamps: ["51:13", "51:36", "51:44"]
---
# Flow Matching

An image generation plan framed as a transport problem. Noise comes from a distribution you know, while the image distribution is the hard one you do not know. You estimate a vector field that carries samples from the first distribution to the second. Images need such plans because pixels have no natural one-dimensional order.

## Key Points from Sources

- **cme295 Lecture 09**

## Related Concepts

- [[Diffusion Models]] (related to) — One of three plans the lecture lists for image output
- [[Diffusion Transformer]] (related to) — The generation plan still needs an encoder-like architecture
