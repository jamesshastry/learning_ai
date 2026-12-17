---
aliases: ["Variational Autoencoder", "variational autoencoder", "VAE"]
tags: [architecture, image-generation, latent-space, generative-models, VAE, ELBO, KL-divergence]
type: concept
first_seen: MIT15.773/11
sources:
  - course: MIT15.773
    lecture: "11"
    timestamps: ["00:00", "50:00"]
  - course: cme295
    lecture: "09"
    timestamps: ["53:09", "53:26", "53:32"]
  - course: cs4756
    lecture: "24"
    timestamps: []
  - course: mit-6s191
    lecture: "04"
    timestamps: ["18:11", "28:22"]
---
# VAE

A generative model that learns an approximate posterior q_phi(z|x) (encoder) alongside a decoder p_theta(x|z). Trained by maximizing the ELBO:
  log p_theta(x) >= E_{q_phi(z|x)}[log p_theta(x|z)] - D_KL(q_phi(z|x) || p(z))
The KL term regularizes the posterior toward the prior N(0,I), ensuring that sampling z ~ p(z) at test time produces realistic x. Uses the reparameterization trick z = mu_theta(x) + sigma_theta(x) * epsilon, epsilon ~ N(0,I) for gradients. Strengths: principled, diverse. Weaknesses: blurry samples due to MSE reconstruction.


## Key Points from Sources

- **MIT15.773 Lecture 11**
- **cme295 Lecture 09**
- **cs4756 Lecture 24**
- **mit-6s191 Lecture 04**

## Related Concepts

- [[Latent Diffusion]] (enables) — The VAE provides the compressed latent space where diffusion operates
- [[Diffusion Models]] (contrasts with) — VAEs were an earlier generative approach producing blurrier results than diffusion
- [[Latent Space]] (enables) — Generation works in the smaller space, not in pixels
- [[Autoencoder]] (variant of)
- [[Generative Adversarial Network]] (compared to)
- [[Diffusion Models]] (compared to)
- [[Reparameterization Trick]] (depends on) — The reparameterization trick enables backpropagation through sampling.
- [[KL Divergence]] (uses) — KL divergence regularizes the learned latent distributions.
