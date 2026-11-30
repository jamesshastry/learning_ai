---
aliases: ["Chinchilla scaling", "compute-optimal scaling", "chinchilla scaling", "compute-optimal training", "Chinchilla scaling laws", "Hoffmann scaling laws", "Chinchilla-optimal", "compute efficiency", "Chinchilla Optimal"]
tags: [scaling, training, compute, optimization, theory]
type: concept
first_seen: cme295/02
sources:
  - course: cme295
    lecture: "02"
    timestamps: ["23:36", "24:39", "25:04"]
  - course: cs294-agentic-f25
    lecture: "01"
    timestamps: ["46:47"]
  - course: cs336
    lecture: "09"
    timestamps: ["30:00"]
  - course: cs336
    lecture: "09"
    timestamps: ["01:00:00"]
---
# Compute-Optimal Training

The 2022 finding that, for a fixed compute budget, there is a sweet spot between model size and training tokens of roughly 20 tokens per parameter, and that most models of the time were undertrained. A ~70B model trained on 1.4T tokens beat a 200B+ model trained with the same compute. It ignores inference cost, which favors smaller models.

## Key Points from Sources

- **cme295 Lecture 02**
- **cs294-agentic-f25 Lecture 01**
- **cs336 Lecture 09**
- **cs336 Lecture 09**

## Related Concepts

- [[Scaling Laws]] (related to) — extends scaling laws to budget allocation between parameters and data
- [[Scaling Laws]] (instance of) — Chinchilla is a specific application of scaling law analysis
- [[IsoFLOP Curves]] (related to) — Chinchilla used isoFLOP methodology to derive optimal model size
- [[Scaling Recipe]] (part of) — Chinchilla scaling is one component of a complete scaling recipe
- [[Inference-Optimal Scaling]] (contrasts with) — Production models are often over-trained relative to compute-optimal
