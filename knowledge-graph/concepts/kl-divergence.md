---
aliases: ["Kullback-Leibler divergence", "KL penalty", "Kullback-Leibler Divergence", "Distributional Distance"]
tags: [math, reinforcement-learning, regularization, probability, training, information-theory, rlhf, theory, optimization, compression, loss, generative-models]
type: concept
first_seen: cme295/04
sources:
  - course: cme295
    lecture: "04"
    timestamps: ["57:55", "58:45", "01:30:53"]
  - course: cme295
    lecture: "08"
    timestamps: ["01:09:40", "01:10:22", "01:11:09"]
  - course: cs224r
    lecture: "03"
    timestamps: ["1:01:51"]
  - course: cs224r
    lecture: "05"
    timestamps: ["21:47", "26:11", "28:18"]
  - course: cs224r
    lecture: "09"
    timestamps: ["30:20", "31:07", "34:48", "49:15"]
  - course: cs234
    lecture: "06"
    timestamps: ["59:20", "1:00:13", "1:00:40"]
  - course: cs234
    lecture: "09"
    timestamps: ["22:03", "27:43", "1:06:46"]
  - course: cs312
    lecture: "17"
    timestamps: []
  - course: mit-6s191
    lecture: "04"
    timestamps: ["22:20", "23:03"]
---
# KL Divergence

Divergence between action distributions, used here as a penalty beta * KL(pi_theta' || pi_theta) added to the surrogate to keep the policy near the old one. It needs the old parameters or cached probabilities in memory, and beta needs tuning only to within an order of magnitude. It is common in preference optimization for language models.

## Key Points from Sources

- **cme295 Lecture 04**
- **cme295 Lecture 08**
- **cs224r Lecture 03**
- **cs224r Lecture 05**
- **cs224r Lecture 09**
- **cs234 Lecture 06**
- **cs234 Lecture 09**
- **cs312 Lecture 17**
- **mit-6s191 Lecture 04**

## Related Concepts

- [[Reverse KL Divergence]] (related to) — Swapping arguments gives the mode-seeking reverse KL
- [[DPO]] (related to) — DPO's beta equals the KL-penalty coefficient
- [[ELBO]] (component of) — Each computable piece of the bound is a KL term
- [[Importance Sampling Ratio]] (related to) — Keeps old and new policies similar
- [[Clipped Surrogate Objective]] (contrasts with) — Penalty versus removing the incentive to move
- [[Reward Model Over-Optimization]] (related to) — Constrains exploitation of an imperfect reward model
- [[Performance Difference Lemma]] (related to) — Bounds the surrogate approximation error
- [[Adaptive KL Penalty PPO]] (component of) — Penalty term of the PPO objective
- [[Reward-KL Frontier]] (related to) — The x-axis used to compare optimizers
- [[Cross-Entropy Loss]] (related to) — Difference between cross-entropy and entropy
- [[Solomonoff Induction]] (related to) — Error is measured as KL to the mixture
- [[VAE]] (part of) — KL divergence is the regularization term in the VAE loss function.
