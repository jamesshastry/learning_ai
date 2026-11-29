---
aliases: ["decoder", "feed-forward decoder", "spatial pipe", "SDN"]
tags: [recurrent-decoder, decoder-only, shallow-decoder, neural-networks]
type: concept
first_seen: scientific-computing/87
sources:
  - course: scientific-computing
    lecture: "87"
    timestamps: ["02:35", "18:11"]
  - course: scientific-computing
    lecture: "88"
    timestamps: ["04:53", "05:23"]
---
# Shallow Decoder Network

A feed-forward neural network trained to map sparse sensor measurements y directly to the high-dimensional state x, giving a static nonlinear reconstruction with more flexibility than linear methods.

## Key Points from Sources

- **scientific-computing Lecture 87**
- **scientific-computing Lecture 88**

## Related Concepts

- [[SHRED]] (part of) — Serves as the spatial pipe within the SHRED architecture.
- [[Decoder-Only Strategy]] (example of) — Realizes the decoder-only mapping that avoids inverse pairs.
- [[Linear Data-Driven Reconstruction]] (contrasts with) — Nonlinear decoder handles strongly nonlinear systems better.
