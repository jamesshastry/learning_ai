---
aliases: []
tags: [image-generation, generative-models]
type: concept
first_seen: cme295/09
sources:
  - course: cme295
    lecture: "09"
    timestamps: ["50:43", "50:52", "51:10"]
---
# Score Matching

One of three image generation plans the lecture names, beside diffusion and flow matching. The images you want form a data distribution. You estimate a quantity called the score, then use it to move closer and closer to that distribution. Afshine notes that the three plans are equivalent in some form.

## Key Points from Sources

- **cme295 Lecture 09**

## Related Concepts

- [[Diffusion Models]] (related to) — Diffusion instead predicts noise to remove, step by step
- [[Flow Matching]] (contrasts with) — Flow matching learns a vector field between distributions
