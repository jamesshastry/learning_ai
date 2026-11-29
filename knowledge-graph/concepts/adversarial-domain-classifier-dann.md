---
aliases: ["domain adversarial neural network", "DANN", "gradient reversal", "feature alignment"]
tags: [domain-adaptation, adversarial-training, sim-to-real, feature-alignment, robotics]
type: concept
first_seen: cs4756/22
sources:
  - course: cs4756
    lecture: "22"
    timestamps: []
---
# Adversarial Domain Classifier (DANN)

A domain adaptation algorithm (Ganin et al., JMLR 2015) that trains a shared feature encoder f_θ(x), a label classifier g_{θ_g}(y|f(x)), and a domain classifier c_φ(d=source|f(x)). The encoder minimizes label prediction error while maximizing domain confusion via gradient reversal. Algorithm:
  (1) Update domain classifier: min_φ L_c = -E_{x~D_S}[log c_φ(f(x))] - E_{x~D_T}[1 - log c_φ(f(x))]
  (2) Update encoder + label classifier: min_{θ,θ_g} E_{(x,y)~D_S}[L(g_{θ_g}(f_θ(x)),y)] - λL_c
The -λ(dL_c/dθ) term reverses the domain classifier gradient, implementing the adversarial game in a single backward pass.

## Key Points from Sources

- **cs4756 Lecture 22**

## Related Concepts

- [[Sim-to-Real Transfer]] (part of) — DANN is the canonical approach to feature-alignment-based unsupervised domain adaptation.
- [[Sim-to-Real Transfer]] (enables) — DANN has been applied to sim-to-real robotic grasping (Bousmalis et al., ICRA 2018).
