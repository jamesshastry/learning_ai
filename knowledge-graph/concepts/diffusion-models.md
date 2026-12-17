---
aliases: ["Denoising Diffusion", "DDPM", "denoising diffusion probabilistic model", "score-based generative model", "Score-Based Model", "diffusion_model", "Diffusion Model"]
tags: [architecture, theory, diffusion, computer-vision, generation, generative-models, denoising, DDPM]
type: concept
first_seen: MIT15.773/11
sources:
  - course: MIT15.773
    lecture: "11"
    timestamps: ["10:00"]
  - course: cme295
    lecture: "08"
    timestamps: ["13:12", "24:10", "25:44"]
  - course: cs4756
    lecture: "24"
    timestamps: []
  - course: mit-6s191
    lecture: "06"
    timestamps: ["29:01", "31:13"]
---
# Diffusion Models

A generative model that learns to reverse a gradual noising process. The forward process adds Gaussian noise over K steps: q(x_k|x_{k-1}) = N(sqrt(1-beta_k)*x_{k-1}, beta_k*I). A closed-form marginal allows direct sampling at any noise level:
  x_k = sqrt(alpha_bar_k)*x_0 + sqrt(1 - alpha_bar_k)*epsilon, epsilon ~ N(0,I)
where alpha_k = 1 - beta_k, alpha_bar_k = prod_{s=1}^k alpha_s. The reverse process p_theta(x_{k-1}|x_k) is learned by training a noise predictor epsilon_theta(x_k, k) with MSE loss: L = E[||epsilon - epsilon_theta(x_k, k)||^2]. Strengths: stable training, diverse high-quality samples. Weakness: slow sampling.


## Key Points from Sources

- **MIT15.773 Lecture 11**
- **cme295 Lecture 08**
- **cs4756 Lecture 24**
- **mit-6s191 Lecture 06**

## Related Concepts

- [[Latent Diffusion]] (prerequisite for) — Latent diffusion extends pixel-space diffusion by operating in compressed latent space
- [[U-Net]] (related to) — U-Net is the neural network architecture trained to perform the denoising
- [[Continuous Text Diffusion]] (prerequisite for) — Text work first copied this embedding-space setup
- [[Diffusion Language Model]] (related to) — Same clean-the-whole-output idea, moved to text
- [[VAE]] (compared to)
- [[Generative Adversarial Network]] (compared to)
- [[Diffusion Policy]] (applied as)
- [[Generative Adversarial Network]] (alternative to) — Diffusion models address GAN training instability while achieving superior sample quality.
