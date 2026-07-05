---
type: Lecture Notes
title: "Gradient Descent for Solving Ax = b"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "11"
video: https://youtube.com/watch?v=m6qOcgTl_ps
tags: [gradient-descent, quadratic-form, optimization, step-size, learning-rate, convergence, ax-equals-b, convex]
timestamp: 2026-07-05T00:00:00Z
---

# Gradient Descent for Solving Ax = b

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=m6qOcgTl_ps)

## TL;DR
Gradient descent is a flexible, broadly applicable optimization framework that here is repurposed as yet another iteration scheme for solving the linear system Ax = b (alongside Gaussian elimination, LU decomposition, and Jacobi/Gauss-Seidel iterations). The trick is to rewrite Ax = b as a quadratic form F(x) whose gradient equals Ax − b, so that minimizing this convex "bowl" (finding where the gradient is zero) recovers the solution. Starting from an initial guess, you repeatedly step downhill in the negative-gradient direction by a step size (tau/learning rate), which can either be computed optimally at each step or fixed as a hyperparameter. The method is not the fastest, but it is one of the most heavily used, and it foreshadows how machine learning models are later trained.

## Key Takeaways
- Gradient descent is a generic optimization algorithm used everywhere, including as one of the classic methods for training machine learning models; here it becomes a new iteration scheme for Ax = b.
- Instead of solving Ax = b directly, you reformulate it as a quadratic form F(x) = ½ xᵀAx − bᵀx + C, whose gradient is Ax − b when A is symmetric — so the gradient being zero recovers Ax = b.
- The general gradient of the quadratic form is ½(Aᵀ + A)x − b; assuming A is symmetric (Aᵀ = A) collapses this to Ax − b, and setting it to zero gives Ax = b.
- Geometrically, a convex (parabola/bowl) quadratic surface is ideal: the gradient points uphill, so walking in the negative-gradient direction leads to the bottom of the bowl, which is the solution.
- Not all quadratic forms are advantageous: convex bowls are easy (minimize or negate to maximize), but saddle shapes are problematic because a downhill iteration approaches the saddle and then falls off.
- The update rule is x_new = x_current − tau · ∇F(x), where tau is the step size taken downhill along the fastest-descent (negative gradient) direction.
- The optimal step size tau can be computed by treating F as a function of tau and setting dF/dtau = 0 (done in code via fmin); in practice tau is often just fixed as a hyperparameter (e.g., 0.1) because the extra optimization is expensive.
- Convergence is checked by comparing successive function values and stopping when they agree to within a tolerance (10⁻⁵); optimal step sizes converge in about three or four iterations, while a fixed step size converges more slowly.

## Detailed Notes

### Why Gradient Descent [00:07-01:24]
The lecture introduces gradient descent as a very important, generic optimization algorithm with broad applications [00:07]. It is used everywhere throughout optimization tasks and is one of the classic methods for training machine learning models [00:24]. Here it is applied to solving Ax = b: having already learned iteration schemes for this linear system, the goal is now to build a gradient-descent iteration scheme to find solutions [00:32]. It is described as a quite flexible optimization framework that everyone should know across many application areas [00:49].

### Reformulating Ax = b as a Quadratic Form [01:37-03:30]
Gradient descent is set up as a different iteration schema for solving Ax = b, with all code available on a GitHub link and further notes on the instructor's website [02:02]. Ax = b is a linear system already solvable by Gaussian elimination, LU decomposition, and Jacobi/Gauss-Seidel iterations [02:21]. The key move is to change its formulation and write it in a quadratic form: a functional F(x) whose highest-order term is quadratic, namely xᵀAx − 2bᵀx + C [02:57]. The gradient of this F gives back Ax = b, so instead of solving Ax = b directly, one optimizes the quadratic form and finds where its gradient goes to zero — that point is the solution [03:12].

### Gradients, Downhill Direction, and Symmetry [03:30-05:41]
The gradient of F is defined by taking the derivative with respect to each coordinate direction x₁, x₂, through xₙ in n-dimensional space [03:50]. From calculus, the gradient of a surface tells you which way points downhill, and the plan is to walk the solution downhill on this quadratic form [04:06]. Computing the gradient of the quadratic form yields ½Aᵀx + ½Ax − b [04:37]. If A is symmetric (Aᵀ = A), this collapses to Ax − b = 0, i.e., Ax = b [04:50]. More generally the gradient-zero solution is (½)(Aᵀ + A)x = b; assuming A is symmetric gives Ax = b [05:10].

### A Concrete 2×2 Example [05:41-07:09]
A worked example uses a symmetric matrix A, with B specified and C set to zero (C does not matter because the derivative is taken) [05:46]. The quadratic form xᵀAx − Bx (plus zero C) is expanded via dot products and matrix multiplies [06:14]. Taking the gradient of F with respect to x₁ and x₂ is straightforward, and rearranging reproduces exactly A and B in the form Ax = b — showing the three, two, two, six entries of matrix A and the two and minus eight on the b side [06:39]. This demonstrates computing the gradient directly from the quadratic form and recovering Ax = b [06:57].

### The Convex Surface and Canonical Shapes [07:09-09:33]
Plotting the quadratic form in x₁ and x₂ produces a parabola — a convex bowl whose bottom (the flat spot where the gradient is zero) is the minimum and the solution [07:09]. Solving Ax = b thus amounts to finding the bottom of this parabola by walking downhill to the center point [08:10]. Not all quadratic forms are equally advantageous: a convex bowl is ideal (and a downward-convex form can be solved by negating it to find the maximum), but saddle shapes are problematic because an iteration walking downhill gets close to the saddle and then falls off, making it a poor scenario for finding a minimum [08:27]. The target case for gradient descent is the convex, come-back structure where you seek the bottom [09:23].

### The Iteration Scheme and Update Rule [09:33-11:10]
Like Jacobi and Gauss-Seidel, gradient descent uses an update rule [09:33]. The new solution is the current value of x minus a step in the negative-gradient direction: since the gradient points uphill, its negative points downhill and is the fastest-descent direction at point x [09:57]. The update is x_new = x_current − tau · ∇F, walking downhill a distance tau [10:19]. The step size tau can be determined by optimization or simply picked; in machine learning, tau is called the learning rate — the step size taken to walk downhill in the convex structure [10:53]. For now, tau can be explicitly computed for walking downhill [11:04].

### Computing the Optimal Step Size [11:10-12:13]
To find the optimal tau, treat the function as a function of tau and ask what step size minimizes the error: take the derivative of F with respect to tau and set it to zero [11:14]. This yields a formula for the optimal tau to take an optimal downhill step [11:31]. In practice, this is a hard computation, so tau is often just fixed at some value and tuned — it is a hyperparameter (e.g., trying 0.1) that often works well as a way to approximate the optimal step size [11:47].

### Building the Gradient Descent Code [12:13-16:11]
The code begins with an initial guess for the solution (e.g., x = 1, y = 0.2) and the quadratic form F to evaluate, seeking where its derivative equals zero [12:13]. The gradient-descent algorithm updates via the initial guess minus a step tau times the gradient of F, computed explicitly [12:57]. The code uses a for-loop iteration scheme: at each step it first finds the optimal tau via a "tau search" routine that uses the `fmin` command to compute the optimal step size [13:20]. The updates in x and y take the old value minus tau times the gradient in each direction, producing a new F value [14:00]. Convergence is checked by comparing old and new F values, stopping once they are within 10⁻⁵; otherwise x and y values are appended and iteration continues [14:21]. The tau-search function itself optimizes over tau by minimizing the functional and returns the new tau, so every step recomputes the optimal step size before moving forward [15:09].

### Fixed vs. Optimal Step Size, and Outlook [16:11-19:34]
Alternatively, tau can simply be fixed (e.g., 0.1), which is often done in practice because the extra optimization procedure can be expensive [16:11]. Two examples are compared: with optimal tau steps, the iterates hop along the ellipse of the parabola and converge onto the solution within about three or four iterations [16:37]; with a fixed tau of 0.1, the steps are not optimal, so convergence takes longer but still reaches the bottom of the bowl [18:00]. Either way, it is a simple algorithm built on the quadratic form of Ax = b and an iteration walking to the bottom [18:00]. Gradient descent is highlighted because it plays a huge role later in training machine learning models and solving nonlinear systems; it is very flexible and heavily used (though not the fastest), relying on the computer's strength for iteration [18:16]. This gives an entirely new paradigm for solving Ax = b, with all code available on GitHub to clone and experiment with [18:55].
