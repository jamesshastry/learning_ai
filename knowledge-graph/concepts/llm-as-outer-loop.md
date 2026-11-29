---
aliases: ["Outer Loop", "Complementary Loop Structure"]
tags: [foundation-models, agents, workflow]
type: concept
first_seen: mse435/09
sources:
  - course: mse435
    lecture: "09"
    timestamps: ["22:45", "22:57", "23:04", "18:38"]
---
# LLM as Outer Loop

Kauderer-Abrams' framing of how frontier LLMs and biological foundation models compose: the foundation model (e.g. Chai's) generates designs, and the LLM does what the human scientist used to do around it — reason about the candidates, run the wet-lab tests, and iterate. Two curves therefore compound: foundation models improve so fewer iterations are needed, and LLMs make each remaining iteration faster. Meier notes that speeding up the outer loop directly yields more shots on goal from the generative model.

## Key Points from Sources

- **mse435 Lecture 09**

## Related Concepts

- [[Zero-Shot Drug Design]] (composes) — The generative model forms the inner loop of this two-layer structure.
- [[AI-Native Wet Lab]] (enabled by) — The outer loop only closes if the model can actually commission physical experiments.
