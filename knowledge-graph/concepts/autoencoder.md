---
aliases: ["AE", "Self-Encoder", "autoencoder-decoder", "encoder-decoder"]
tags: [generative-models, representation-learning, reconstruction, architecture, unsupervised, autoencoders, neural-networks]
type: concept
first_seen: cs4756/24
sources:
  - course: cs4756
    lecture: "24"
    timestamps: []
  - course: mit-6s191
    lecture: "04"
    timestamps: ["11:58", "16:00"]
  - course: scientific-computing
    lecture: "86"
    timestamps: ["01:02", "01:27"]
---
# autoencoder

A neural network that compresses input x to a latent code z = f_phi(x) via an encoder, then reconstructs it as x_hat = g_theta(z). Trained with reconstruction loss L = ||x - x_hat||^2. Does not impose structure on the latent space, making sampling from arbitrary z unreliable.


## Key Points from Sources

- **cs4756 Lecture 24**
- **mit-6s191 Lecture 04**
- **scientific-computing Lecture 86**

## Related Concepts

- [[denoising_autoencoder]] (precursor to)
- [[VAE]] (precursor to)
- [[Variational Autoencoder]] (extended by) — VAEs add probabilistic sampling to the autoencoder framework.
- [[Latent Space]] (contains) — The bottleneck layer defines the latent space.
- [[Nonlinear SVD]] (example of) — An autoencoder is essentially a way to perform a nonlinear SVD.
- [[Latent Space]] (composes) — The autoencoder compresses data into and reconstructs from the latent space.
