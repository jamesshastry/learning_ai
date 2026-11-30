---
aliases: ["Feed-forward Network", "FFN", "MLP", "multilayer perceptron", "feedforward neural network", "customFN", "feed forward neural network", "feed forward network", "feedforward NN", "Multi-Layer Perceptron", "Feed-Forward Neural Network"]
tags: [architecture, neural-networks, pytorch, feed-forward-network]
type: concept
first_seen: MIT15.773/01
sources:
  - course: MIT15.773
    lecture: "01"
    timestamps: ["55:22"]
  - course: cs221
    lecture: "04"
    timestamps: ["34:44", "38:08", "42:06", "43:38", "47:49"]
  - course: scientific-computing
    lecture: "30"
    timestamps: ["10:15", "11:26"]
  - course: scientific-computing
    lecture: "43"
    timestamps: ["10:02", "10:25"]
---
# Feed-Forward Neural Network Architecture

A model with layers of the form linear, activation, linear, such as $W_2\,\text{ReLU}(W_1x+b_1)+b_2$. The first layer acts as a learned feature map and the last as the linear predictor. Without the non-linearity, stacked linear layers collapse into a single linear map.

## Key Points from Sources

- **MIT15.773 Lecture 01**
- **cs221 Lecture 04**
- **scientific-computing Lecture 30**
- **scientific-computing Lecture 43**

## Related Concepts

- [[Neural Network]] (part of) — Feedforward is the basic type of neural network architecture
- [[Transformer Architecture]] (related to) — Transformers have largely replaced recurrent networks and use feedforward components
- [[Activation Function]] (uses) — A non-linearity is what makes it more expressive than a linear model
- [[Neural Network]] (related to) — Another name for the same thing
- [[Perceptron]] (related to) — Stacks Rosenblatt-style perceptrons into layers
- [[Neural Network as Curve Fitting]] (example of) — A concrete architecture implementing the curve-fitting model.
- [[Normalization]] (prerequisite for) — Inputs are normalized before being passed into the network.
- [[Neural Network Time-Stepper]] (part of) — Serves as the model architecture for the learned time stepper.
