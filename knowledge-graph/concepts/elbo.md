---
aliases: ["evidence lower bound", "Evidence Lower Bound", "variational lower bound"]
tags: [probability, training, diffusion-llms, VAE, variational-inference, ELBO]
type: concept
first_seen: cme295/08
sources:
  - course: cme295
    lecture: "08"
    timestamps: ["01:02:03", "01:07:41", "01:10:06", "01:18:01"]
  - course: cs4756
    lecture: "24"
    timestamps: []
---
# ELBO

A lower bound on log likelihood that you can compute when the likelihood itself is not tractable. Here the sum over masking trajectories is far too large. So the derivation brings in the known forward process q and applies Jensen's inequality to the log. The bound then breaks into KL terms. One key term is (1 - alpha_{t-1}) / (1 - alpha_t), the chance a masked token was already masked. The captions garble the exact weight on the final log term.

## Key Points from Sources

- **cme295 Lecture 08**
- **cs4756 Lecture 24**

## Related Concepts

- [[KL Divergence]] (uses) — The bound breaks into KL terms between q and p_theta
- [[Maximum Likelihood Estimation]] (related to) — Raising the bound stands in for raising the likelihood
- [[Markov Assumption]] (uses) — Each reverse step depends only on the noisier state
- [[VAE]] (used in)
