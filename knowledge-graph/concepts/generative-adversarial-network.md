---
aliases: ["GAN", "Generative Adversarial Network", "generative adversarial network"]
tags: [generative-models, adversarial-training, GAN, architecture]
type: concept
first_seen: cs224r/08
sources:
  - course: cs224r
    lecture: "08"
    timestamps: ["40:06", "42:44", "43:03"]
  - course: cs4756
    lecture: "24"
    timestamps: []
  - course: mit-6s191
    lecture: "04"
    timestamps: ["34:52", "40:02"]
---
# Generative Adversarial Network

A generative model with two competing networks: a generator G_theta(z) that maps noise z ~ N(0,I) to fake samples, and a discriminator D_phi(x) that predicts real vs. fake. Trained via minimax:
  min_theta max_phi E_{x~p(x)}[log D_phi(x)] + E_{z~p(z)}[log(1 - D_phi(G_theta(z)))]
Strengths: sharp, high-quality samples. Weaknesses: training instability, mode collapse.


## Key Points from Sources

- **cs224r Lecture 08**
- **cs4756 Lecture 24**
- **mit-6s191 Lecture 04**

## Related Concepts

- [[Adversarial Reward Classifier]] (related to) — Same classifier-versus-generator structure
- [[VAE]] (compared to)
- [[Diffusion Models]] (compared to)
- [[CycleGAN]] (extended by) — CycleGANs extend GANs for unpaired domain-to-domain translation.
