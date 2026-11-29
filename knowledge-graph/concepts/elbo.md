---
aliases: ["Evidence Lower Bound", "evidence lower bound", "variational lower bound"]
tags: [VAE, variational-inference, ELBO]
type: concept
first_seen: cs4756/24
sources:
  - course: cs4756
    lecture: "24"
    timestamps: []
---
# ELBO

A tractable lower bound on the log-likelihood log p_theta(x) used to train VAEs:
  ELBO = E_{q_phi(z|x)}[log p_theta(x|z)] - D_KL(q_phi(z|x) || p(z))
Consists of a reconstruction term (can decode x well from z) and a KL regularization term (posterior stays close to the prior). Maximizing the ELBO is equivalent to minimizing an upper bound on the true negative log-likelihood.


## Key Points from Sources

- **cs4756 Lecture 24**

## Related Concepts

- [[VAE]] (used in)
