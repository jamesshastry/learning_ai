---
aliases: []
tags: [architecture, training]
type: concept
first_seen: cs153/14
sources:
  - course: cs153
    lecture: "14"
    timestamps: ["08:27", "09:31", "09:45", "11:48"]
---
# Native Image Generation

Training image generation right inside the main language model, instead of using a separate media model. The hope is that general knowledge from text training helps the model understand media requests. Riachi says the focus was how well the model generalizes, not raw image quality.

## Key Points from Sources

- **cs153 Lecture 14**

## Related Concepts

- [[Nano Banana]] (enables) — The native image work led to Nano Banana and Nano Banana Pro.
- [[Multimodal Pre-Training]] (related to) — Native image meant changing Gemini pre-training itself, not adding a model later.
- [[Diffusion Models]] (contrasts with) — Riachi moved here from separate text-to-image and text-to-video media models.
