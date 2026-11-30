---
aliases: ["Artificial Neural Network", "ANN", "DNN", "Multilayer Perceptron", "MLP", "Deep Neural Network", "neural net", "deep network", "Neural Networks"]
tags: [architecture, deep-learning, neural-networks, curve-fitting]
type: concept
first_seen: MIT15.773/01
sources:
  - course: MIT15.773
    lecture: "01"
    timestamps: ["36:16", "24:47"]
  - course: cs4756
    lecture: "04"
    timestamps: []
  - course: scientific-computing
    lecture: "29"
    timestamps: ["00:35", "01:16"]
---
# Neural Network

A parametric function that composes multiple linear transformations with non-linear activation functions. A two-layer net: f = W_2 max(0, W_1 x) where x in R^D, W_1 in R^{H x D}, W_2 in R^{C x H}. Each additional hidden layer increases expressive capacity. Universal approximation theorem: a network with one hidden layer of sufficient width can approximate any continuous function. More layers typically generalize better with less width.

## Key Points from Sources

- **MIT15.773 Lecture 01**
- **cs4756 Lecture 04**
- **scientific-computing Lecture 29**

## Related Concepts

- [[Neural Network as Curve Fitting]] (part of) — Neural networks are the mechanism through which deep learning operates
- [[Logistic Regression]] (related to) — Logistic regression is a neural network with zero hidden layers
- [[Backpropagation]] (related to) — Backpropagation is the algorithm used to train neural networks via gradient computation
- [[ReLU]] (related to) — ReLU is the standard non-linearity used in hidden layers of neural networks
- [[Linear Classifier]] (contrasts with) — Neural networks extend linear classifiers with non-linear feature transformations
- [[Curve Fitting]] (example of) — A neural network is a fancy curve fit with many more parameters than a line.
- [[Compositional Function]] (composes) — Its architecture is built as a composition of layer functions.
