---
aliases: ["Stitching Compute", "Multicloud Compute Abstraction"]
tags: [infrastructure, compute, architecture]
type: concept
first_seen: mse435/07
sources:
  - course: mse435
    lecture: "07"
    timestamps: ["29:57", "30:02", "30:16", "30:37"]
---
# GPU Fungibility

Baseten's core technology of taking GPUs from many different clouds and clusters (20 clouds, 87 clusters) and stitching them together into one abstracted pool, making GPUs interchangeable. It is driven by access (GPUs are very hard to find, harder with cloud constraints) and by abstracting the underlying provider away from customers, enabling fault-tolerant, resilient cross-cloud inference.

## Key Points from Sources

- **mse435 Lecture 07**

## Related Concepts

- [[Compute Scarcity Never Normalizes]] (related to) — Fungibility is a direct response to scarce, hard-to-source GPUs.
- [[Rent vs. Own Compute]] (related to) — Fungibility currently relies on renting across clouds before shifting toward ownership.
