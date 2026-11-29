---
aliases: ["Zero-Shot Molecule Generation", "One-Shot Drug Design"]
tags: [drug-discovery, foundation-models, protein-design]
type: concept
first_seen: mse435/09
sources:
  - course: mse435
    lecture: "09"
    timestamps: ["03:46", "14:49", "18:49", "29:36"]
---
# Zero-Shot Drug Design

Chai Discovery's founding hypothesis that a model can output antibody or other molecules that are ready for patients straight from the computer, replacing the hit-then-optimize trial-and-error loop. Kauderer-Abrams notes full zero-shot is not strictly required — one-shot, where the model proposes candidates and a single round of testing confirms one, already compresses four years into weeks. Meier draws the analogy to code generation, which moved from iterative debugging to zero-shotting an entire app within about a year.

## Key Points from Sources

- **mse435 Lecture 09**

## Related Concepts

- [[Preclinical Time Compression]] (enables) — Zero- or one-shot design is the mechanism that collapses the four-year preclinical phase.
- [[LLM as Outer Loop]] (component of) — The generative model is the inner loop that the LLM iterates around.
