---
aliases: ["GD", "Batch Gradient Descent", "Full-Batch Gradient Descent", "Optimization", "steepest descent", "gradient descent", "walking downhill", "gradient-based methods", "derivative methods", "gradient descent algorithm", "grading descent", "gradient descent optimization", "large-scale optimization", "Adam optimizer", "nonlinear optimization"]
tags: [optimization, training, gradient-descent, derivative-based, gradients]
type: concept
first_seen: MIT15.773/02
sources:
  - course: MIT15.773
    lecture: "02"
    timestamps: ["40:17", "41:40"]
  - course: cs4756
    lecture: "04"
    timestamps: []
  - course: mit-6s191
    lecture: "01"
    timestamps: ["37:37", "38:42"]
  - course: scientific-computing
    lecture: "11"
    timestamps: ["00:07", "09:33"]
  - course: scientific-computing
    lecture: "14"
    timestamps: ["03:44", "10:42"]
  - course: scientific-computing
    lecture: "19"
    timestamps: ["13:15", "17:44"]
  - course: scientific-computing
    lecture: "23"
    timestamps: ["04:45", "18:36"]
  - course: scientific-computing
    lecture: "24"
    timestamps: ["00:45", "05:48", "10:53"]
  - course: scientific-computing
    lecture: "27"
    timestamps: ["09:20"]
  - course: scientific-computing
    lecture: "28"
    timestamps: ["05:51"]
  - course: scientific-computing
    lecture: "29"
    timestamps: ["06:13", "08:09"]
  - course: scientific-computing
    lecture: "30"
    timestamps: ["12:00"]
---
# Gradient Descent

An iterative optimization algorithm that updates parameters W in the direction of the negative gradient of the loss: W := W - eta * grad_W L(W). The learning rate eta controls step size. Full-batch GD computes the true gradient over all N training examples per update, which is exact but expensive. In practice replaced by SGD or minibatch SGD.

## Key Points from Sources

- **MIT15.773 Lecture 02**
- **cs4756 Lecture 04**
- **mit-6s191 Lecture 01**
- **scientific-computing Lecture 11**
- **scientific-computing Lecture 14**
- **scientific-computing Lecture 19**
- **scientific-computing Lecture 23**
- **scientific-computing Lecture 24**
- **scientific-computing Lecture 27**
- **scientific-computing Lecture 28**
- **scientific-computing Lecture 29**
- **scientific-computing Lecture 30**

## Related Concepts

- [[Stochastic Gradient Descent]] (related to) — SGD is a more practical variant that uses mini-batches
- [[Learning Rate]] (related to) — Learning rate controls the step size in gradient descent
- [[Stochastic Gradient Descent]] (contrasts with) — SGD approximates the full gradient using a minibatch, trading accuracy for speed
- [[Saddle Point]] (related to) — Gradient descent can stall at saddle points where the gradient is near zero
- [[Backpropagation]] (depends on) — Gradient descent requires backpropagation to compute gradients.
- [[Learning Rate]] (depends on) — The learning rate controls the step size in gradient descent.
- [[Quadratic Form]] (related to) — Applied to the quadratic form of Ax = b to walk downhill to the solution.
- [[Solving Ax = b]] (example of) — Provides a new iteration paradigm for solving the linear system Ax = b.
- [[Gradient Descent Update Rule]] (composes) — The algorithm is built from repeated application of the update rule.
- [[Jacobian]] (related to) — The gradient (Jacobian) supplies the downhill direction for each step.
- [[fsolve]] (related to) — fsolve and many advanced optimizers are permutations of gradient descent.
- [[Nonlinear System of Equations]] (related to) — Solves nonlinear fitting problems where no direct solve exists.
- [[Machine Learning]] (prerequisite for) — Neural network training relies on gradient descent for nonlinear fitting.
- [[Derivative-Free Methods]] (contrasts with) — Relies on derivatives unlike the golden search and parabolic methods.
- [[Gradient]] (composes) — Uses the gradient at each point to determine the downhill step direction.
- [[Step Size (tau)]] (composes) — Multiplies the gradient by a step size to set how far each iteration moves.
- [[Newton-Raphson Iteration]] (related to) — Both take a step along the derivative direction to converge on a solution.
- [[Genetic Algorithm]] (contrasts with) — Unlike a genetic algorithm, it uses the gradient of the objective landscape.
- [[Objective Function]] (related to) — Used to minimize the objective function during training.
- [[Training Procedure]] (part of) — Provides the mechanism for updating parameters in training.
- [[Loss Function]] (related to) — It minimizes the root-mean-square error loss with respect to the weights.
- [[Hyperparameters]] (related to) — Its learning rate and epoch count are tunable hyperparameters.
