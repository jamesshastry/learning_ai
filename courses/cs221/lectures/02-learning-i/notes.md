---
type: Lecture Notes
title: "Learning I"
course: CS221 Artificial Intelligence
university: Stanford
lecture_id: "02"
video: https://youtube.com/watch?v=ypZJaTqrNdk
slide_url: https://stanford-cs221.github.io/autumn2025-lectures/?trace=backpropagation
tags: [backpropagation, computation-graphs, automatic-differentiation, einsum, gradients, linear-regression, gradient-descent, supervised-learning]
timestamp: 2025-09-24T00:00:00Z
---

# Learning I

**Course:** CS221 Artificial Intelligence: Principles and Techniques (Autumn 2025)
**Video:** [YouTube](https://youtube.com/watch?v=ypZJaTqrNdk)
**Lecture material:** [Backpropagation (executable lecture)](https://stanford-cs221.github.io/autumn2025-lectures/?trace=backpropagation)

## TL;DR
The lecture has two halves. The first reviews tensors and `einsum`, then builds up from derivatives and gradients to computation graphs and the backpropagation algorithm. The class implements a "mini PyTorch" in which each node has a `value` and a `grad`, `forward` fills the values from leaves to root, and `backward` pushes credit and blame from the root back to the leaves with the chain rule. The second half uses that machinery for the first full supervised-learning pipeline, linear regression. Every learning problem is framed as a hypothesis class (which predictors are allowed), a loss function (how good a predictor is) and an optimization algorithm (how to find the best one). Gradient descent is the optimizer, and the lecture traces it by hand on a three-point dataset.

## Key Takeaways
- **`einsum` is one "meta operation".** Name the axes of each input tensor. For every assignment of the input axes, multiply the matching elements and accumulate them into the output element. Output axes must be a subset of the input axes, and any axis left off the output is summed out. Identity, sum, dot product, outer product, transpose, row and column sums and matrix products are all special cases, with no explicit transposes.
- **The gradient is the local "what happens if I nudge this" tensor.** For a scalar-valued function of a tensor, the partial derivatives form a gradient with the same shape as the input. It points in the direction of steepest increase, and its magnitude is the change per unit of movement. Moving against it decreases the function the fastest.
- **Computation graphs turn calculus into bookkeeping.** Any function is composed of a few primitives (add, multiply, exp, log, and so on). A graph with leaf (input) nodes and operation nodes lets a generic algorithm compute gradients, so the chain rule never has to be applied by hand.
- **Backpropagation is a forward sweep then a backward sweep.** Topologically sort the graph, call `forward` on each node leaves-to-root, set every `grad` to zero except root = 1, then call `backward` in reverse order. Each `backward` does `dep.grad += (local derivative) * self.grad`. `node.grad` always means "how much does the root change per unit change here".
- **Supervised learning is a three-part recipe.** The hypothesis class, the loss function and the optimization algorithm are the template for nearly every ML problem the course will cover.
- **Gradient descent is "run downhill".** Compute the training loss gradient, then update $\theta \leftarrow \theta - \eta\nabla L(\theta)$. A learning rate that is too large diverges. Convergence to the global minimum is guaranteed only for convex objectives, which deep learning objectives are not.
- **Parameters are just a collection of tensors.** A hypothesis class is the same thing as a model architecture, and a predictor is a model (architecture plus weights), even for something as large as DeepSeek-V3.

## Detailed Notes

### Review of tensors and einsum basics [00:00–11:05]
- Recap: tensors are the "atoms" of modern ML, representing data, parameters and intermediate computations. The instructor says he went through `einops` quickly last time and slows down here.
- A tensor has an **order** (the instructor avoids "rank" because it clashes with matrix rank). Order 0 is a scalar, order 1 a vector, order 2 a matrix. For a matrix, axis 0 is rows and axis 1 is columns.
- In `einops` each axis is named after what it represents, like a variable name (for example `example` and `feature` for a dataset matrix). The program runs regardless of the name.
- The notation `einsum(x, "i -> i")` has input axis names to the left of the arrow and output axis names to the right, like a routing string. The output's named axes determine its order. Examples with `x = [0, 1, 10]`:
  - Identity `"i -> i"` and sum `"i ->"` (output order 0, result 11).
  - Elementwise product `"i, i -> i"` (a comma means two input tensors; order matters).
  - Dot product `"i, i ->"`, outer product `"i, j -> i j"` (no transpose needed), triple elementwise product `"i, i, i -> i"` (elementwise cube) and triple outer product `"i, j, k -> i j k"` (an order-3 tensor).
- The instructor's point: dot product, elementwise product and outer product look like distinct operations but are special cases of one meta operation.

### Einsum on matrices and the general rule [11:05–17:16]
- With a matrix $M$: sum of all entries `"i j ->"`, row sums `"i j -> i"`, column sums `"i j -> j"`, and transpose `"i j -> j i"` (that is, $y_{ji}=M_{ij}$).
- Matrix-vector product `"i j, j -> i"`: $y_i \mathrel{+}= M_{ij}x_j$.
- $MM^\top$ is `"i k, j k -> i j"` and $M^\top M$ is `"k i, k j -> i j"`. Because $k$ is absent from the output, every $(i,j)$ entry receives one term per $k$ and they are summed ("sum out $k$").
- **General rule:** the input is a list of tensors with named, possibly overlapping axes, and the output axes are a subset of the input axes. Loop over all assignments of the input axes, multiply the indexed elements and add the product into the output element. "It's all just additions and multiplications with bookkeeping."
- Why `+=` rather than `=`: it is used for uniformity. It matters only when output axes are a strict subset of input axes, since `y` is initialized to zero and accumulated into.

### From tensors to objectives: the linear regression motivating example [17:16–22:20]
- The unit is about gradients. Objective functions map tensors to (usually) a scalar. Their gradients tell us how to improve them, and computation graphs let us compute those gradients efficiently, which leads directly to backpropagation.
- Example (details deferred to the second half): $X$ is $2\times3$ (two 3-D data points), $y$ is a 2-vector of targets, $w$ is a 3-vector of weights, with $X$ with rows $(1,2,0)$ and $(0,-1,1)$, $y=[0,3]$, $w=[1,0,1]$.
- Build tensors by operations: predictions $Xw=[1,1]$, residuals $Xw-y=[1,-2]$, elementwise square $[1,4]$, and a sum giving the total loss 5.
- Pull $w$ out as an input and this is an objective, $\text{objective}(w)=\sum((Xw-y)^2)$. It gives 5 at $w=(1,0,1)$ and 17 at $w=(1,0,-1)$.
- The goal is to find $w$ that minimizes the objective, but for now the lecture settles for local improvement from a given $w$.

### Derivatives, partial derivatives and gradients [22:20–32:45]
- The gradient of a multivariate function is the direction that increases it the most, and the negative gradient is the direction that decreases it the most. Optimization is useful beyond fitting parameters. Examples given: **adversarial examples** (optimize input perturbations that maximize a model's error, so a panda image is classified as a school bus) and optimizing the mixing proportions of several datasets.
- **1D:** $f(x)=x^2$. At $x=1$ with $dx=10^{-4}$, the finite difference $\frac{f(x+dx)-f(x)}{dx}\approx 2$, matching the analytic $f'(x)=2x$. The instructor's emphasis is that the derivative is the tangent slope but also "if I take a small step, how much does my function value change".
- **2D:** $f(x_1,x_2)=(x_1+x_2)^2$. Then $\partial f/\partial x_1=2(x_1+x_2)\cdot1$ and likewise for $x_2$. At $(1,2)$, $f=9$ and both partials are 6, so moving along $(6,6)$ increases $f$ the most and $(-6,-6)$ decreases it the most.
- **Vector form:** $f(x)=(\sum_i x_i)^2$ has $\nabla f = 2\sum_i x_i\cdot\mathbf{1}$ (`ones_like`). At $(1,2)$ the gradient is $(6,6)$. For the 4-D input $(1,3,0,-1)$, $f=9$ and the gradient is $(6,6,6,6)$.
- Summary: a function takes an input tensor to a scalar, a partial derivative measures the change in the output when one input element changes, and the gradient is the tensor of all partials, **the same shape as the input** (a $2\times3\times4$ input has a $2\times3\times4$ gradient). This is a useful shape sanity check.

### Computation graphs and autodiff [32:45–42:05]
- Computing a gradient by hand is possible but "tedious and error-prone", and nobody would write out the partial derivative of every parameter of a transformer. Even the most complex functions are composed of a handful of primitives (add, multiply, exp, log, maybe division and subtraction).
- The solution is **reverse mode automatic differentiation** (autodiff). The lecture links Werbos's PhD thesis (1974) and says the idea was independently developed several times and popularized by Rumelhart and Hinton in the 1980s. The instructor still recommends doing manual derivations for intuition, instead of only calling `x.backward()` in PyTorch.
- Libraries named: PyTorch and JAX, plus the earlier TensorFlow and Theano. This lecture builds a "mini PyTorch" to show how it works underneath.
- A `Node` stores a name (for display only), its **dependencies** (other nodes), a `value` and a `grad`. `Input` is a leaf with a fixed value and no `grad` yet. `Add` and `Squared` are subclasses of `Node`.
- Example $y=(x_1+x_2)^2$ with $x_1=2$, $x_2=3$. Constructing `sum = Add("sum", x1, x2)` only builds the expression, with value `None` (like a symbol). `sum.forward()` fills in 5, then `y = Squared("y", sum)` and `y.forward()` gives 25.
- Terminology: input nodes are leaves, non-input nodes are primitive operations over their dependencies, and the result is at the root. Edges point from a node to its dependencies, by convention.

### The backward pass and the chain rule [42:05–50:30]
- Chain rule refresher: for $C=B^2$ with $B=A^2$, $\frac{\partial C}{\partial A}=\frac{\partial C}{\partial B}\frac{\partial B}{\partial A}=2B\cdot 2A=4A^3$.
- Each node's `grad` is defined as "if I change this node's value by $\epsilon$, the root changes by `grad`$\cdot\epsilon$". The root's grad is initialized to 1 (changing the root by $\epsilon$ changes the root by $\epsilon$), and all others to 0 because they will accumulate.
- `Squared.backward`: `x.grad += 2 * x.value * self.grad`. At $y$, this gives $2\cdot5\cdot1=10$ added to `sum.grad`, so changing `sum` by $\epsilon$ changes the root by $10\epsilon$.
- `Add.backward`: `x.grad += self.grad; y.grad += self.grad`. If $x_1$ changes by $\epsilon$, `sum` changes by $\epsilon$, so the root changes by $10\epsilon$. Both inputs end with gradient 10. (The slide code also defines `Subtract`, `Multiply` (matrix multiply) and `DotProduct`.)
- Student question on `self.grad`: it is always relative to the root, while `self` is the node whose `backward` is running. The root never changes. `node.backward()` updates the gradients of its dependencies and assumes its own `grad` and all values are already computed. The instructor describes it as "pushing credit or blame" to dependencies.

### The general backpropagation algorithm [50:30–56:15]
```python
def backpropagation(root):
    nodes = topological_sort(root)   # dependencies before dependents
    for n in nodes: n.forward()      # leaves -> root
    for n in nodes: n.grad = zeros_like(n.value)
    root.grad = ones_like(root.value)
    for n in reversed(nodes): n.backward()   # root -> leaves
```
- On the example the order is $x_1, x_2$, sum, $y$. Values are computed forward (5, then 25), gradients are initialized, and the backward pass writes 10 into sum's grad and then 10 into both leaves. Calling `backward` on a leaf does nothing. Final reading: changing a leaf by $\epsilon$ changes the root by $10\epsilon$, consistent with $\partial y/\partial x_1 = 2(x_1+x_2)=10$. (The instructor says "2 epsilon" aloud at one point, which appears to be a slip, since the computed gradient is 10.)
- Value and gradient always have the same dimensionality.
- The lecture also builds the linear regression objective as a graph: `predictions = Multiply(x, w)`, `residuals = Subtract(predictions, y)`, `losses = Squared(residuals)`, and a `Multiply` with a row of ones to sum the losses into `total_loss`.
- Why topological sort instead of naive traversal: the examples shown are trees, but in general it is a **graph**, and the same input can appear in several places, so ordering ensures correct accumulation.
- Why the root's gradient is 1: changing the root directly has the same effect on the root.
- Takeaways: computation graphs represent any function with primitives, they are needed only if you want gradients as well as values (otherwise use plain NumPy), the chain rule is the key mathematical property, and "this is basically what PyTorch does", minus many bells and whistles. The instructor also notes there is a clean `einsum` counterpart in the backward pass, but that is more advanced.

### Supervised learning setup: predictors and training data [56:15–59:15]
- The lecture moves to the machine-learning setting, starting with supervised learning. Example task: predict an exam score from hours studied, with input a number and output a score.
- A **predictor** is a function from input to output, for example $f(x)=2x+1$. It gives 3 at 1 and 5 at 2. This one is not a good predictor, since scores will not scale linearly with hours.
- The ML problem begins with **training data**, a set of (input, output) pairs: $(1,4)$, $(2,6)$, $(4,7)$. A **learning algorithm** maps training data to a predictor.
- Three questions: which predictors are possible (hypothesis class), how good is a predictor (loss function), and how to find the best one (optimization algorithm).

### Hypothesis class [59:15–01:02:35]
- The point of ML as opposed to handcrafted rule-based systems: do not micromanage the predictor. Define a space of predictors and let the learning algorithm pick the best from data.
- **Parameters** for a linear predictor are a weight (vector, scalar in the 1-D example) and a bias, represented as a dataclass `Parameters1D(weight, bias)`. The predictor is $f_\theta(x)=wx+b$. $(w,b)=(3,1)$ gives 4 at $x=1$, and $(2,0.2)$ gives 2.2.
- The **hypothesis class** is all predictors reachable by choosing parameters: infinitely many, but all linear ("you can't have squiggly lines").
- Deep learning terms: hypothesis class is **model architecture**, a specific predictor is a **model** (architecture plus weights). Parameters are in general a collection of tensors, and the DeepSeek-V3 parameter listing (shown last lecture) is "a crazy number of very large tensors" but conceptually just a set of tensors.

### Loss function [01:02:35–01:06:45]
- A **loss function** measures how unhappy one training point is with the parameters. For linear regression it is the **squared loss**: residual $=f_\theta(x)-y$, loss $=\text{residual}^2$. The residual is the (vertical) distance from the prediction to the point.
- Example with $(w,b)=(2,1)$: example 1 gives prediction 3, residual $-1$, loss 1. Example 2 gives loss 1 and example 3 gives loss 4. The **training loss** is the average over examples, here $(1+1+4)/3=2$.
- The predictor $(1,1)$ has training loss about 5.6, so it is worse. "Loss is bad," so we want to minimize training loss. The loss acts as an oracle: given any parameter vector it says how good it is on the data.

### Optimization with gradient descent [01:06:45–01:12:25]
- Finding the global minimum of an arbitrary function is "like finding a needle in a haystack", so the lecture uses local methods like gradient descent that solve the problem approximately.
- At $(w,b)=(0,1)$ the training loss is about 23. The per-example gradient (given as the answer, with calculus skipped) is $2\cdot\text{residual}\cdot[x,1]$, and the batch gradient is the mean over the three examples.
- Update with learning rate $\eta=0.01$: $\theta\leftarrow\theta-\eta\nabla L_{\text{train}}(\theta)$, which moves $(0,1)$ to about $(0.24,1.09)$ and lowers the training loss. Repeating this is gradient descent.
```python
for step in range(10):
    loss = train_loss(params, data)
    grad = grad_train_loss(params, data)
    params = (w - lr * grad[0], b - lr * grad[1])
```
- Loss falls each step and the gradient shrinks in norm, since it is zero at an optimum.
- **Learning rate** is like driving speed. Faster gets you there sooner, but too high a rate crashes (diverges).
- Gradient descent works (is guaranteed) for convex functions, but deep learning objectives are not convex, so there is no global-minimum guarantee, although it works well in practice. Other optimizers named: stochastic gradient descent and Adam (the transcript writes "Atom"), to come later.
- Closing summary: hypothesis class, loss function and optimization algorithm is a template "you'll see over and over again".

## Notable Quotes
- "It's all just additions and multiplications with bookkeeping." [about `einsum`, 16:24]
- "Now you will never have to apply the chain rule manually again." [on autodiff, 35:07]
- "The gradient is just the slope at the tangent line, but also importantly, if I take a small step, how much is my function value going to change?" [26:19]
- "This is basically what PyTorch does, right? It's not that complicated." [54:35]
- "With driving, there's a trade-off between getting to your destination faster versus not getting to your destination at all because you crashed." [01:10:28, on learning rate]

## Concepts Introduced
- [[Einsum]] — one meta operation that generalizes dot products, outer products, transposes, reductions and matrix multiplication through named axes
- [[Tensor]] — the order-$k$ array that represents data, parameters and intermediate values, recapped with order and axes
- [[Gradient]] — the tensor of partial derivatives with the same shape as the input, pointing toward steepest increase
- [[Partial Derivative]] — how much a scalar function changes when one input element is nudged
- [[Chain Rule]] — the calculus fact that multiplies local derivatives along a path, and the basis of backpropagation
- [[Computation Graph]] — a DAG of leaf (input) nodes and primitive-operation nodes, each with a value and a grad
- [[Automatic Differentiation]] — reverse-mode autodiff, computing exact gradients by traversing the computation graph
- [[Backpropagation]] — forward pass in topological order then backward pass from the root with `grad += local * self.grad`
- [[Topological Sort]] — ordering nodes so every node follows its dependencies, which makes accumulation correct on general graphs
- [[Supervised Learning]] — learning a predictor from training (input, output) pairs
- [[Hypothesis Class]] — the set of predictors reachable by choosing parameters, also called the model architecture
- [[Linear Regression]] — linear predictors $wx+b$ fit by minimizing average squared loss
- [[Loss Function]] — a measure of how badly a predictor fits an example, such as squared residual, averaged into the training loss
- [[Gradient Descent]] — repeatedly stepping against the gradient of the training loss
- [[Learning Rate]] — the step size in gradient descent, trading speed against divergence

## Connections to Other Lectures
- **Lecture 01 (Course Overview and AI Foundations):** introduced tensors and `einops`, which this lecture reviews and builds on.
- **Lecture 03 (Learning II):** extends the hypothesis-class, loss and optimizer template to linear classification.
- **Lecture 04 (Learning III):** deep learning, where backpropagation is applied to neural networks with non-convex objectives.
- **Lectures 08 and 09 (RL, Policy Gradient):** gradient-based optimization of policies reuses autodiff to differentiate objectives.
- **cs224r:** policy gradients rely on backprop through the log-probability of actions.
- **cs336 and cme295:** training large language models is the same loss, backprop and optimizer loop at scale.
- **cs4756 and mit-6s191:** neural network training uses the same autodiff machinery.

## Open Questions
- How does the einsum view of the backward pass work? The instructor calls it "a very nice way" but "more advanced" and does not derive it.
- How are batches of examples handled when the gradient is averaged over a very large dataset (the lecture previews stochastic gradient descent)?
- How should the learning rate be chosen and adapted, and what does Adam do differently?
- Since deep learning objectives are not convex, why does gradient descent work well in practice? The instructor offers no explanation.
