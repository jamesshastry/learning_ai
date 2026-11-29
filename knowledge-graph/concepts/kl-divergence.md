---
aliases: ["Kullback-Leibler divergence", "KL penalty", "Kullback-Leibler Divergence", "Distributional Distance"]
tags: [math, reinforcement-learning, regularization, loss, generative-models, probability]
type: concept
first_seen: cme295/04
sources:
  - course: cme295
    lecture: "04"
    timestamps: ["57:55", "58:45", "01:30:53"]
  - course: mit-6s191
    lecture: "04"
    timestamps: ["22:20", "23:03"]
---
# KL Divergence

KL(p||q) = sum_x p(x) log(p(x)/q(x)), an asymmetric measure of how bad it is to approximate p with q in a world governed by p. In RL fine-tuning, beta * KL(pi_theta || pi_ref) penalizes drift from the fixed SFT reference. This beta is the same beta that appears in DPO. Full KL over the vocabulary is expensive, so estimators are used.

## Key Points from Sources

- **cme295 Lecture 04**
- **mit-6s191 Lecture 04**

## Related Concepts

- [[Reverse KL Divergence]] (related to) — Swapping arguments gives the mode-seeking reverse KL
- [[DPO]] (related to) — DPO's beta equals the KL-penalty coefficient
- [[Variational Autoencoder]] (part of) — KL divergence is the regularization term in the VAE loss function.
