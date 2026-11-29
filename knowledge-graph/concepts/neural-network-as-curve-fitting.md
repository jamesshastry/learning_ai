---
aliases: ["DL", "Representation Learning", "feature learning", "learned representations", "embedding learning", "deep learning", "neural net"]
tags: [theory, architecture, algorithm, perception, ml, neural-networks, curve-fitting]
type: concept
first_seen: MIT15.773/01
sources:
  - course: MIT15.773
    lecture: "01"
    timestamps: ["11:25", "12:01"]
  - course: cs4756
    lecture: "01"
    timestamps: []
  - course: scientific-computing
    lecture: "30"
    timestamps: ["00:08", "18:36"]
---
# Neural Network as Curve Fitting

Learning compact, structured representations of states, observations, or actions from raw sensor data. In robot learning, representation learning enables perception modules to extract task-relevant features from images, point clouds, or other modalities, which are then used by downstream control policies. Foundational to connecting the perception and control sub-problems. Can be unsupervised (autoencoders, VAEs), self-supervised, or supervised.

## Key Points from Sources

- **MIT15.773 Lecture 01**
- **cs4756 Lecture 01**
- **scientific-computing Lecture 30**

## Related Concepts

- [[Neural Network]] (enables) — Deep learning is implemented through neural networks with many layers
- [[Representation Engineering]] (contrasts with) — Deep learning replaces manual feature engineering with automatic representation learning
- [[Robot Perception]] (enables) — Representation learning produces the features that perception modules output
- [[Robot Learning]] (part of) — Representation learning is one of the ML technique families within robot learning
- [[Gradient Descent]] (related to) — Parameters are updated by walking downhill via gradient descent.
- [[Polynomial Interpolation]] (contrasts with) — A neural network is highly parameterized whereas a line fit is minimally parameterized.
