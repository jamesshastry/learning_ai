---
aliases: ["parameter initialization"]
tags: [training, optimization, initialization, scaling, signal-propagation, stability]
type: concept
first_seen: MIT15.773/02
sources:
  - course: MIT15.773
    lecture: "02"
    timestamps: ["01:01:57", "01:02:22"]
  - course: cs312
    lecture: "02"
    timestamps: []
  - course: cs312
    lecture: "03"
    timestamps: ["42:39", "43:01", "01:03:13", "01:04:36"]
  - course: cs312
    lecture: "06"
    timestamps: ["21:39", "22:10", "22:34"]
---
# Weight Initialization

Random initialization that breaks symmetry, since all-zero parameters have zero gradients and never move. Glorot or Xavier uses a uniform range scaled by $\sqrt{6/(D_{in}+D_{out})}$, and He uses a Gaussian with variance scaled by fan-in. Glorot and Bengio chose scales so activations and back-propagated gradients stay roughly unit across layers.

## Key Points from Sources

- **MIT15.773 Lecture 02**
- **cs312 Lecture 02**
- **cs312 Lecture 03**
- **cs312 Lecture 06**

## Related Concepts

- [[Vanishing Gradient Problem]] (contrasts with) — Proper initialization helps prevent vanishing and exploding gradients
- [[Embedding Layer]] (related to) — Special embedding and unembedding scales
- [[Activation and Cotangent Monitoring]] (example of) — The Xavier analysis is built on layer-wise activation statistics
- [[Training Randomness Sources]] (related to) — Initial randomness is a source of seed variance
- [[Activation Stability]] (example of) — Kaiming init meets the init-time stability constraints
- [[ABC Parametrization]] (example of) — One choice of b with a=0
