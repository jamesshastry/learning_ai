---
type: Lecture Notes
title: "Neural Networks as Curve Fitting"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "29"
video: https://youtube.com/watch?v=m1FOpstoNuQ
tags: [neural-networks, curve-fitting, gradient-descent, backpropagation, activation-functions, stochastic-gradient-descent, weights-biases]
timestamp: 2026-07-05T00:00:00Z
---

# Neural Networks as Curve Fitting

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=m1FOpstoNuQ)

## TL;DR
A neural network is nothing more than a very fancy curve fit — the same process used to fit a line to data, but with vastly more parameters. It is a compositional function that maps an input X through hidden layers connected by activation functions, with weights and biases to be learned. Training means minimizing a root-mean-square error via gradient descent, with backpropagation (the chain rule) supplying the gradients and stochastic gradient descent making it tractable at scale.

## Key Takeaways
- A neural network is a model F with parameters Theta that maps input data X to output Y — philosophically identical to fitting a line `ax + b`, except with many more parameters than the two that characterize a line.
- The architecture sends X through hidden layers Z1, Z2, ... Zp connected by transfer (activation) functions, so it is a compositional function F(P+1)(...F2(F1(X, Theta1), Theta2)...) that yields the approximation Y-tilda.
- Each layer's parameters split into a weight (which multiplies the previous layer's value) and a bias (a constant that raises or lowers it); training must find all the W_k and B_k, wrapped into Theta.
- The number of layers and their sizes are not known ahead of time — they are set by hyperparameter tuning, playing with layer count and size and cross-validating until the network works well.
- The loss function is just root-mean-square error, and training minimizes it by gradient descent: compute the gradient of the error, step downhill with learning rate Delta, and update the weights repeatedly.
- Backpropagation is simply the chain rule applied to the compositional function to compute the derivative of the error with respect to each parameter.
- Stochastic gradient descent computes the gradient on random subsamples (batches) rather than all the data, giving two big advantages: computational speed and the ability to escape local minima; one full pass over the data is called an epoch.
- Activation functions (linear, binary step, logistic, tanh, ReLU) are chosen to be trivial to differentiate analytically, because a network may have a billion parameters whose gradients must all be computed.

## Detailed Notes

### Neural Networks as a Fancy Line Fit [00:07-01:16]
The lecture continues the theme of neural networks as curve fits by explicitly constructing them and showing they use the same process as fitting a line to data — just with far more parameters than the two that characterize a line [00:07]. A neural network is a model that takes an input to an output: the data is X, mapped to Y, using a model F whose parameters are Theta [00:35]. The previous lecture's line fit picked `F = ax + b`, with Theta being A and B, and found the best line by minimizing the fit to the data [00:46]. Now that same idea becomes the neural-network curve fit [01:07].

### The Network Architecture and Expressibility [01:16-03:10]
Neural networks have dominated machine learning and AI in recent years, but the advocated view is that a network is "just a fancy line fit" — not a line, but functional forms strung together [01:16]. You start with an input layer (typically X, your data) and map to Y, but through a more sophisticated architecture that passes through hidden layers Z1, Z2, ... Zp, all connected by activation functions [01:33]. X maps to Z1, Z1 to Z2, and so on, with a set of parameters called weights — Theta1 into the first layer, Theta2 into the next — so the number of parameters becomes massive, with weights connecting all the nodes across the hidden layers to the output [01:49]. Unlike traditional line fitting, where n data points need only two parameters, here you can have a large amount of data and an even larger number of parameters [02:27]. This is a very different way of thinking about curve fitting, but it grants great expressibility power for the data [02:53].

### Transfer Functions, Weights, and Biases [03:10-04:51]
Going from one layer to the next is done with a transfer function that maps layer Z_(k-1) to Z_k using a function F_k with parameters Theta_k [03:10]. This is the basic building block of the fit: some function with parameters that walks from one layer to the next [03:36]. The first and last layers are slightly different — X enters as input to the first layer Z1, and the last layer Zp maps out to Y — but functions still parameterize each transfer, and each layer holds many parameters as vectors or matrices [03:45]. More explicitly, the parameters break into a weight and a bias: the weight multiplies the value at layer Z_(k-1), and the bias adds a constant that raises or lowers it [04:03]. Training must find, for every layer, all the weights W_k and biases B_k, all wrapped into Theta [04:14].

### Compositional Structure and Hyperparameter Tuning [04:51-06:13]
The overall architecture is a compositional function: X goes to the first layer F1 with parameters Theta1, whose output feeds F2 with Theta2, then F3, F4, all the way to the last layer F_(P+1) with Theta_(P+1), which maps back to Y-tilda, the approximation [04:51]. This is the curve fit, with many functions to specify and many weights to determine [05:24]. Open questions — how many functions, how many layers, how big the layers should be — are important practical considerations determined by hyperparameter tuning: you don't know the sizes ahead of time, so you play with both layer size and count and cross-validate until it works well [05:31].

### Training: Gradient Descent and Backpropagation [06:13-08:09]
The objective is to learn (fit the best) weights, done through gradient descent, already introduced as an optimization strategy in the curve-fitting section [06:13]. For a nonlinear curve fit like this, you compute the gradient and take steps — but now at massive scale, updating a huge number of weights [06:25]. Two key things enable training: gradient descent and backpropagation, where backpropagation is just the chain rule [06:46]. Because the network is a compositional function through multiple layers, minimizing the error as a function of the parameters means taking the derivative of the error with respect to each parameter and setting it to zero — basic calculus with big implications for a compositional function [07:04]. The network output Y-tilda is matched to the real data using a least-squares fit, so the loss function is just root-mean-square error, minimized as a function of the weights Theta [07:36].

### The Gradient Descent Update and Its Scale [08:09-09:33]
Gradient descent starts with some initial values, takes the gradient of the error, and steps downhill with a learning rate Delta to give new weight values [08:09]. You find which direction is downhill (toward smaller errors), step in that direction by Delta, update the weights, and repeat again and again [08:28]. This is a massive optimization problem — potentially a billion parameters to find and optimize — but the optimization is handled on the back end by modern tools like PyTorch or JAX [08:45]. The core idea remains basic: gradient descent with a root-mean-square error, exactly what was done in curve fitting, except the "curve" is now a compositional function with a ton of parameters, forcing you to think about large-scale optimization [09:07].

### Stochastic Gradient Descent, Batches, and Epochs [09:33-11:46]
To make the problem tractable, the gradient is not computed on all the data at once — instead stochastic gradient descent picks random subsets of K points (subsampling), computes the gradient on them, and takes a step [09:33]. This has two massive advantages. First, computational speed: with a small batch size (e.g., 100 out of a million points), the gradient is far cheaper to compute [10:06]. Second, using smaller random subsets to decide the downhill direction helps escape local minima — other data points nudge you out toward the global minimum [10:32]. This was a critically enabling step for training neural networks, since gradients could not be computed over all the data at the scales involved [10:56]. As steps are taken, different random subsets are used; once all the data has been covered, that is called one epoch [11:26].

### Worked Example, Chain Rule, and Activation Functions [11:46-17:49]
A simple network illustrates the mechanics: input X goes to one hidden layer with two nodes (Z1, Z2) and then to the output, with functions F1, F2, F3, F4 [11:46]. The output is a linear combination of Z1 and Z2 — alpha1 times F3 plus alpha2 times F4 — with weights in front, and since F3 depends on F1 and F4 on F2, the compositional structure is visible [12:01]. Each function has two parameters, a weight and a bias (like a line fit), so this small model already has about 10 parameters to find [12:56]. To minimize the error, take the derivative of the least-square error with respect to each parameter (e.g., A1); because A1 sits far back in the network, the chain rule (backpropagation) carries the derivative through — the 2 cancels the half, leaving `(Y - Y-tilda)` times `dY-tilda/dZ1 · dZ1/dA1` [13:15]. The goal is to pick activation functions that are easy to differentiate analytically; standard ones include linear, binary step, logistic, tanh, and ReLU (which is zero for negative values and x for positive) [15:01]. Simplicity matters because with a billion parameters you must compute a billion gradient directions, so having derivatives written down analytically — rather than computed numerically — is essential [15:46]. The overall message: you are doing the same process as a basic line fit, just at much bigger scale, computing the gradient and walking downhill to update parameters — the two key aspects being optimization (gradient descent) and getting to pick the curve, a highly parameterized compositional structure of simple activation functions whose weights and biases are updated during the training stage [16:17].
