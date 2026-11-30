---
type: Lecture Notes
title: "Learning III"
course: CS221 Artificial Intelligence
university: Stanford
lecture_id: "04"
video: https://youtube.com/watch?v=89NND-Ca0yY
slide_url: https://stanford-cs221.github.io/autumn2025-lectures/?trace=deep_learning
tags: [deep-learning, neural-networks, pytorch, nonlinear-models, activation-functions, residual-connections, normalization, initialization, optimizers]
timestamp: 2025-10-01T00:00:00Z
---

# Learning III

**Course:** CS221 Artificial Intelligence: Principles and Techniques (Autumn 2025)
**Video:** [YouTube](https://youtube.com/watch?v=89NND-Ca0yY)
**Lecture material:** [Executable lecture: deep_learning](https://stanford-cs221.github.io/autumn2025-lectures/?trace=deep_learning)

## TL;DR
This lecture moves the course from linear to non-linear regression and classification, and from the hand-built computation graph library to PyTorch. A non-linear classifier can be written as a fixed feature map followed by a linear predictor. Deep learning makes that feature map learnable by stacking layers. Stacked linear layers collapse into one linear map, so each layer needs a non-linear activation such as ReLU. Deep networks are hard to train because every layer multiplies, so gradients and activations tend to vanish or explode. Residual connections, layer normalization, careful initialization and better optimizers (SGD with mini-batches, Adam) all keep these magnitudes close to 1.

## Key Takeaways
- **PyTorch is the same graph, with different conventions.** A `torch.tensor` is a node in a computation graph. Values are computed eagerly, `.backward()` runs backpropagation from the root, and `requires_grad=True` marks the nodes (normally parameters, not data) that should receive gradients.
- **A training step is forward, zero grad, backward, step.** A model maps inputs to logits, a loss maps logits and targets to a scalar, and an optimizer uses `.grad` to update parameters. These are the three design choices of any ML pipeline.
- **Non-linear predictors can be linear in a feature map.** The quadratic (circular) classifier is linear in $\phi(x)=[x_0,x_1,x_0^2+x_1^2]$. Deep learning's idea is to learn $\phi$ rather than hand-code it.
- **Depth without non-linearity buys nothing.** Two linear layers equal one linear layer, because matrix multiplication is associative. The activation function (ReLU) is what makes the network expressive.
- **Deep nets multiply, so they are fragile.** Multiplying a number below 1 twenty times vanishes, and multiplying one above 1 explodes. The only stable multiplier is about 1.
- **Four stabilizers keep magnitudes near 1.** These are residual connections ($x\to x+f(x)$), layer norm, scaled initialization ($1/\sqrt{d_{in}}$) and good optimizers. Activation choice also matters, to avoid dead neurons.
- **SGD is gradient descent on a random subset.** A mini-batch gradient is an unbiased estimate of the full gradient, and the SGD update rule is agnostic to where the gradient came from.

## Detailed Notes

### From NumPy and our own library to PyTorch [00:06–07:14]
- Agenda: PyTorch, motivation for non-linear methods, basic multi-layer networks, then the tricks needed for deep learning.
- Previously: NumPy tensors plus a hand-built computation graph with backpropagation. This was for understanding, not for practice. PyTorch (or JAX) is more efficient, more robust, and ships many common operations.
- Same example in both worlds: $x$ and $y$ are inputs, $z = x\cdot y$. In our library each node has a name, value and gradient. In PyTorch:
```python
x = torch.tensor([1., 2, 3], requires_grad=True)
y = torch.tensor([4., 5, 6], requires_grad=True)
z = x @ y
z.backward()          # fills x.grad and y.grad
```
- The `1.` matters: gradients exist only for floating-point tensors, so integer tensors raise an error.
- Torch tensors look like NumPy arrays, but think of them as graph nodes. Differences from our library:
  - Values are computed eagerly at construction (no separate forward call). Our library deferred it, which is how graph compilers in some frameworks can optimize before running.
  - `.backward()` is called on the root and recursively backpropagates to every node with `requires_grad=True`.
- Rule of thumb: put `requires_grad` on parameters, not data, unless you are optimizing the data itself (for example, adversarial examples).

### Node versus value: detach and no_grad [07:14–13:38]
- A node can be used directly, so gradients flow through it, or by value, so they do not. This is like pass-by-reference versus pass-by-value.
- Example: $x$, $y=x^2$, $z=y^2$. Building $L_2 = (\text{value of } y)^2 + u$ from a copied value of $y$ gives `u.grad` but no `x.grad`.
- PyTorch uses nodes directly as values, so by-value use is spelled `y.detach()`.
- `torch.no_grad()` is a context that computes forward values with no graph. It is used at test or serving time and reduces overhead. Calling `.backward()` on a result raises an error, since there is no `grad_fn` (the analogue of our dependency links).

### The PyTorch training loop for a linear classifier [13:48–26:17]
- Built-ins: `nn.Linear(4, 3)` (weight matrix plus bias, giving logits), `nn.CrossEntropyLoss`, and `torch.optim.SGD`.
- `CrossEntropyLoss` takes arguments in the flipped order from the usual math (logits first, then target distribution), and it takes raw logits, not the softmax.
- `loss.backward()` populates `.grad` on `model.weight` and `model.bias`. `optimizer.step()` reads those gradients and updates the weights.
- Full loop over a three-example dataset (4 features, 3 classes, one-hot targets, stacked into matrices for batching):
```python
for step in range(num_steps):
    logits = model(x)                 # forward
    loss = cross_entropy(logits, y)
    optimizer.zero_grad()             # must zero: grads accumulate
    loss.backward()                   # backward
    optimizer.step()                  # update
```
- PyTorch does not zero gradients automatically on purpose, so you can accumulate over several examples. Across training iterations you do not want that.
- Always monitor the loss. If it is not going down, you probably have a bug. The weights themselves are not interpretable.
- Memory aside (question): the gradients can be freed as you go, but the complexity is rarely worth it. Compute-constrained training uses tricks such as activation checkpointing, which discards activations and recomputes them.
- Modular recipe: model (inputs to logits), loss (logits and targets to scalar), optimizer. These correspond to the three questions of ML: the design space of predictors, the loss, and the optimizer.

### Why non-linear models, and the feature-map trick [26:36–34:24]
- A linear classifier's decision boundary is a straight cut. A linear regressor is a line. Some data clearly needs non-linear models. Options include decision trees, nearest neighbors and neural networks, but linear models can do it too.
- Quadratic classifier: $\text{logit}=(x_0-1)^2+(x_1-1)^2-2$, predicting $+1$ outside a circle and $-1$ inside.
  - $x=(1,1)$ gives $-2$, so $-1$. $x=(3,0)$ gives $4+1-2=3$, so $+1$.
- Rewrite with the feature map $\phi(x)=[x_0,\ x_1,\ x_0^2+x_1^2]$ and a linear predictor $-2\phi_0-2\phi_1+\phi_2$. Then $(1,1)\mapsto(1,1,2)\mapsto -2$ and $(3,0)\mapsto(3,0,9)\mapsto 3$. This agrees with the original classifier.
- **A linear classifier in a higher-dimensional feature space is a non-linear classifier in the original space.**
- A lazy recipe: preprocess $x\to\phi(x)$ and reuse all existing linear code. The instructor stresses that many people jump to deep nets when a simple non-linear transform would suffice.
- Limitation: $\phi$ is fixed, and designing it is not always obvious. Learning it matches the ML philosophy of not hand-coding what the algorithm can find.
- Aside: kernel methods use infinite-dimensional feature maps, with mathematical tricks that avoid infinite time or memory.

### Two linear layers collapse to one [34:26–40:07]
- Define a two-layer `LinearMLP` as `w1 = nn.Linear(input_dim, hidden_dim)` followed by `w2 = nn.Linear(hidden_dim, num_classes)`, with hidden dimension 5. The first layer plays the role of $\phi$, the second is the linear predictor.
- PyTorch builds a hierarchical parameter namespace automatically (`w1.weight`, `w1.bias`, `w2.weight`, `w2.bias`). "Hidden" means it is neither input nor output, so it is never observed.
- Training works and looks the same as the linear model, because it **is** a linear classifier. With $X\in\mathbb{R}^{n\times d}$, the logits are $(XW_1)W_2 = X(W_1W_2)$ by associativity. Their numeric example gives identical logits both ways.
- Caveat: equivalence needs the hidden dimension to be at least the input and output dimensions. Otherwise the product is restricted to low-rank matrices. Biases are omitted but behave the same way.
- Deep **linear** networks are still studied for their training dynamics, mostly for theory, but they are no more expressive.

### Adding ReLU: the multi-layer perceptron [40:11–48:32]
- An activation function is any function from a number to a number that is not linear. Choices include sigmoid, tanh, ReLU, GeLU and Swish.
- $\text{ReLU}(x)=\max(x,0)$, applied element-wise. It is the identity for $x>0$ and zero otherwise. The lecture uses it for simplicity, not because it is necessarily the best.
- Naming: the perceptron is Frank Rosenblatt's 1950s linear classifier. Stacking perceptrons into layers in the 60s to 80s gave multi-layer perceptrons, which are another name for neural networks.
- Forward pass: $\text{logits}=W_2\,\text{ReLU}(W_1x+b_1)+b_2$. The parameters are identical to the linear version. Only the ReLU is new, but it makes the model truly non-linear.
- Terminology: activations = hidden units = neurons, all meaning intermediate values of the forward pass.
- **Dead neurons:** ReLU has zero gradient for $x\le 0$. A zero gradient is usually fine, since the other side is non-zero. But if a neuron is zero for every example it stays zero, and that capacity is wasted.
- Fixes: leaky ReLU, GeLU, Swish, which bend or round the corner. **Near-zero** gradients are just as bad, for example the flat tails of the sigmoid.
- Design trade-off: linear pieces give good gradients (the identity has gradient 1), and non-linear pieces give expressivity. Using $y=x$ everywhere would bring back a linear model.
- The same `train_model` works unchanged for any `nn.Module`. Training is somewhat slower than for the linear model.

### Deep networks and what layers learn [48:36–51:50]
- A theorem says a two-layer network with enough hidden units can represent any function, but you may need very many units. Instead, stack several MLP layers.
- Story, empirical not rigorous: each layer learns more abstract features. In vision, early layers pick out edges, then object parts, then objects.
- This is how deep learning replaces hand-coded feature maps (common in vision and NLP) with learned ones.
- Model: $x\to\text{ReLU}(W_1x)\to\text{ReLU}(W_2h)\to W_3h'$. The loss falls more slowly at first. For decades, gradient descent on deep nets was thought essentially impractical.

### Vanishing and exploding gradients [51:50–54:50]
- One-dimensional model: $x=1$, $w=0.5$, 20 layers, so $x_{20}=w^{20}$.
  - With $w=0.5$ the activation is tiny and the gradient is very close to 0. Updates are negligible and nothing is learned (vanishing gradient).
  - With $w=2$ the values become enormous, and a gradient step overshoots and overflows (exploding gradient).
- Core issue: layers are multiplicative, and the only number you can multiply many times safely is 1. So you want $w\approx 1$. With 20 layers, 1.01 or 1.1 may be fine.
- For matrices, the same idea applies to the eigenvalues, which the instructor defers.
- Framing: deep learning pushes you to the edge of what is learnable, and the next four ideas keep training from falling off the cliff.

### Residual connections [55:26–59:09]
- A residual (skip or highway) connection changes a layer from $x\mapsto f(x)$ to $x\mapsto x+f(x)$. It addresses vanishing gradients, not exploding ones.
- History cited: LSTMs for sequence modeling, residual networks for vision, and the same idea in transformers.
- Why it works: the chain rule is multiplicative, so a zero-gradient $f$ would zero everything upstream. The skip path is an escape hatch through which gradients still flow.
- Scalar view: for $f(x)=wx$, each layer computes $(1+w)x$. Even if $w\approx 0$, the multiplier is near 1. It can still explode if $w$ is huge.
- In code it is a three-character change, `x = x + relu(self.w2(x))`, and training gets much faster. The loss curve looks very linear partly because the dataset is tiny (3 points, about 20 parameters).

### Layer normalization [59:14–1:02:52]
- Normalization keeps activations near scale 1. Batch norm (vision) is more annoying to use, so layer norm is the simpler idea.
- Basic version: $y=(x-\mu)/\sigma$. Inputs $[1,2,3]$ and $[100,200,300]$ give the same output.
- Real LayerNorm adds three things:
  - $\epsilon$ in $\sqrt{\sigma^2+\epsilon}$ to avoid dividing by zero (which gives infinity or NaN).
  - Learnable scale $\gamma$ (initialized to 1) and shift $\beta$ (initialized to 0), for extra expressivity.
  - In PyTorch these are called `weight` and `bias` in `nn.LayerNorm`.
- Where it is placed matters for transformers, but this is not covered. Layer norm keeps magnitudes away from zero and infinity.

### Initialization [1:02:56–1:05:36]
- Magnitudes should be sane at the start. Example: a $16384\times 32$ standard-normal weight matrix times a standard-normal input gives outputs in the hundreds.
- Each output sums about 16,000 standard-normal products, so its scale grows like $\sqrt{d_{in}}$, even for a linear model.
- Fix: scale by $1/\sqrt{d_{in}}$ so outputs are invariant to input dimension. This is, up to a constant, Xavier initialization (Glorot and Bengio 2010). For extra safety, truncate the normal to $[-3,3]$.

### Optimizers: SGD and Adam [1:05:54–1:11:37]
- Gradient descent averages gradients over all examples before one step, which is wasteful for millions of examples.
- A stochastic optimizer uses a random subset (mini-batch) per step. In expectation this is an unbiased estimate of the full gradient.
- Toy example: four per-example gradients $(1,2),(3,4),(5,6),(7,8)$ average to $(4,5)$. A batch of size 2 (indices 1 and 3) gives $(5,6)$, close to but not equal to $(4,5)$.
- Sampling with replacement may skip or duplicate examples. In practice, permute the data each epoch and take consecutive chunks, so the mean of the batch gradients is exactly the full gradient.
- `SGD` as an optimizer class does not care where gradients come from. Batch gradients give SGD, full-data gradients give GD.
- Adam was not covered in detail, but swapping SGD for Adam is a one-line change and usually (not always) gives faster loss decrease.
- Summary: PyTorch is NumPy plus autodiff plus modules. More non-linear layers give more expressivity. Avoid dead neurons, and use residuals, layer norm, initialization and better optimizers. Developing intuition takes time and experience.

## Notable Quotes
- "A linear classifier in this higher dimensional phi space... leads to a nonlinear classifier in the original space." [32:01]
- "You can think about this as the hidden is analog of phi from before." [37:08]
- "The only thing you can multiply a lot of times and not have things blow up or go to zero is what? One, right?" [54:02]
- "I'm just adding like three characters. And the result is that actually the training improves quite a bit." [58:17]
- "Whenever you're doing machine learning, you monitor the loss and make sure it's going down. If it's not going down, then you probably have a bug." [23:00]

## Concepts Introduced
- [[PyTorch]] — library giving NumPy-like tensors, automatic differentiation and prebuilt modules, losses and optimizers
- [[Computation Graph]] — DAG of tensor operations; PyTorch tensors are nodes and `.backward()` backpropagates through it
- [[Feature Map]] — transformation $\phi(x)$ after which a linear predictor yields a non-linear predictor in the original space
- [[Multi-Layer Perceptron]] — layers of linear maps with non-linear activations; learns its own feature map
- [[Activation Function]] — non-linear scalar function applied element-wise to hidden units
- [[ReLU]] — $\max(x,0)$, with zero gradient for $x\le 0$
- [[Dead Neurons]] — units that output zero for every example, so they get no gradient and waste capacity
- [[Exploding and Vanishing Gradient Problem]] — repeated multiplication across layers drives gradients and activations to 0 or infinity
- [[Residual Connection]] — $x\mapsto x+f(x)$, giving gradients a path that skips $f$
- [[Layer Normalization]] — standardize activations by mean and standard deviation, with learnable scale and shift
- [[Xavier Initialization]] — scale random weights by $1/\sqrt{d_{in}}$ so activation magnitude is independent of width
- [[Stochastic Gradient Descent]] — gradient steps on random mini-batches, an unbiased estimate of the full gradient
- [[Adam Optimizer]] — drop-in alternative to SGD that often trains faster and more stably
- [[Universal Approximation Theorem]] — a wide enough two-layer network can represent any function, but it may need many hidden units

## Connections to Other Lectures
- **Lecture 02 (Learning I):** this lecture builds on backpropagation and the hand-built computation graph (now PyTorch autodiff), and on linear regression.
- **Lecture 03 (Learning II):** the linear classifiers, logits and cross-entropy loss here are now wrapped as `nn.Linear` and `nn.CrossEntropyLoss`.
- **Lecture 08 (Reinforcement Learning) and 09 (Policy Gradient):** neural networks serve as function approximators, trained with the same loop. Compare the repo's cs224r (deep RL).
- **Lecture 17 (Language Models):** the transformer stacks the pieces seen here (residual connections, layer norm, scaled initialization). See also cme295 and cs336.
- **Other courses:** mit-6s191 covers the same deep-learning basics. cs4756 (robot learning) uses neural policies trained this way.

## Open Questions
- Why do deep networks learn progressively more abstract features? The instructor calls it an empirical story, not a rigorous result.
- How exactly should layer norm be placed inside transformer blocks? The instructor says it matters but skips it.
- What does the matrix version of the vanishing/exploding argument say about eigenvalues? This is deferred.
- How does Adam keep training stable? It is mentioned but not explained.
- Beyond the two-layer universal approximation result, how many hidden units are needed in practice?
