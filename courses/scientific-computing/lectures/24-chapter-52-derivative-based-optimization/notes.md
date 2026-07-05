---
type: Lecture Notes
title: "Derivative-Based Optimization and Gradient Descent"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "24"
video: https://youtube.com/watch?v=7U_hTAAmXes
tags: [gradient-descent, optimization, gradient, learning-rate, convexity, local-minima, curve-fitting, nelder-mead]
timestamp: 2026-07-05T00:00:00Z
---

# Derivative-Based Optimization and Gradient Descent

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=7U_hTAAmXes)

## TL;DR
This lecture covers unconstrained optimization using derivative information, centered on gradient descent — one of the most important algorithms in scientific computing and machine learning. The core idea is that the gradient points in the direction of steepest increase, so stepping in the opposite direction walks you downhill toward a minimum. It explains how to compute an optimal step size (or fix it as a "learning rate"), why convex functions are easy while general functions trap you in local minima, and demonstrates both a hand-built Python gradient descent loop and the built-in `minimize` command for least-squares curve fitting.

## Key Takeaways
- A minimum of a function occurs where the derivative (or gradient, in higher dimensions) is zero; the second derivative being positive confirms a minimum, negative confirms a maximum. Finding a maximum reduces to minimizing the negated function.
- The gradient generalizes the derivative to many dimensions, giving the direction of most rapid (uphill) change at any point; gradient descent steps in the opposite (downhill) direction.
- The update rule is iterative: the new position equals the current position minus a step size (tau) times the gradient of f evaluated at that point.
- An optimal step size tau can be found by treating f as a function of tau along the descent direction and setting its derivative to zero (via the chain rule), but this is expensive in high dimensions.
- In practice, tau is often just fixed — this is the "learning rate" in machine learning — trading optimal per-step progress for cheaper computation; tuning it controls convergence speed.
- Convex functions (like x² + 3y²) have a single minimum that is also the global minimum, making optimization much easier; most methods otherwise only find a local minimum.
- Providing a good initial guess is critical: with poor guesses, gradient descent or `minimize` can converge to a distant, useless local minimum.
- Python's `minimize` command supports more advanced schemes like the Nelder-Mead algorithm, which iteratively walks downhill like gradient descent but without requiring explicit derivatives.

## Detailed Notes

### Derivatives, Minima, and the Optimization Setup [00:07-02:18]
The lecture returns to optimization, now using derivative information. A derivative is a tangent to a function giving a slope or direction, and that information is used to find which way points toward the minima [00:11]. This is unconstrained optimization using derivatives, and its heart is gradient descent — one of the most standard and important algorithms for finding minima of functions [00:37]. Starting from an objective function, the goal is to find the minimum of f(x), where x may be a high-dimensional vector of n components [01:11]. Constraining to one dimension, the minimum occurs where the derivative is zero — a foundational calculus result [01:26]. The second-derivative test distinguishes minima (second derivative greater than zero) from maxima (less than zero) [01:45]. Looking for a maximum is just the opposite of looking for a minimum: multiply the function by negative and the minimum becomes the maximum [02:03].

### The Gradient in Higher Dimensions [02:18-03:31]
In higher-dimensional space, methods are needed to search over all the variables to find the minima [02:20]. Most methods find only a local minimum; a global minimum is much harder and generically lacks good methods [02:33]. There are, however, ways to escape local minima toward the global one, especially in high dimensions — this leads to stochastic gradient descent, covered later [02:53]. For the multi-dimensional case, the gradient of f(x) is used, and the minimum is where the gradient is zero [03:08]. The gradient is a generalization of the derivative: it takes the derivative in each control-variable direction, and when all are zero you have found the minimum [03:19].

### Gradient Direction on a Convex Bowl [03:31-05:15]
A simple example is f = x² + 3y², a parabolic bowl whose minimum is at zero [03:33]. This is a convex function, meaning there is only one minimum and it is the global minimum; convex optimizations are much easier than functions with multiple minima [03:48]. Computing the gradient at a chosen point gives the direction of most rapid change — the direction that is maximally uphill locally, which is also the tangent line to the function at that point [04:08]. Arrows drawn at many points show the local gradients all pointing in the direction of maximum change away from the origin [04:51]. Gradient descent then steps in the opposite direction, toward downhill [05:10].

### The Gradient Descent Update Rule [05:15-06:41]
The 2D gradient is the derivative with respect to x in the x-direction and with respect to y in the y-direction, describing how the function changes in both dimensions [05:15]. For f = x² + 3y², the gradient is 2x in the x-direction and 6y in the y-direction [05:33]. Optimization is set up as an iteration procedure that walks downhill: the new value equals the current position x minus the gradient of f (which points uphill) times a step amount tau [05:48]. The minus sign ensures movement downhill, and tau controls how big a step is taken [06:09]. After each step, the gradient at the new point is evaluated to determine the next downhill direction [06:26].

### Computing the Optimal Step Size [06:41-08:19]
The remaining question is how to determine tau [06:43]. To take an optimal step, tau is chosen via a derivative calculation: treat f as a function of the new value C(tau) — the next step — and take its derivative with respect to tau [06:50]. By the chain rule, this gives the gradient of f (as a function of C) times the gradient of C, which returns f itself, set equal to zero to yield the optimal tau [07:15]. For f = x² + 3y², the update rule C = x − tau·gradient(f) is written out, f(tau) is computed, its derivative with respect to tau is set to zero, and this gives the optimum downhill step size [07:38].

### Building the Python Gradient Descent Algorithm [08:19-10:37]
The algorithm proceeds by first computing the gradient, then the step sizes, then marching downhill [08:19]. In the Python code, an array tracks the steps, starting from an initial guess (x₀ = 3, y₀ = 2), with the function evaluated there [08:31]. Inside a loop, the step size is computed, the update rule is applied using the known gradient in the x- and y-directions, and a new value of f is computed [08:55]. If f falls within a tolerance (close to zero), the loop breaks [09:12]. The solution in the xy-plane shows optimal steps marching from the start point toward the minimum, with the error dropping monotonically to around 10⁻⁶ after only eight iterations [09:32]. The price for optimal steps is computing a new tau at each update, which is expensive in high dimensions [09:58]. In practice, tau is often simply fixed — this is the learning rate in machine learning [10:07]. Fixing tau to 0.1 still finds the minimum but a bit slower because the steps are not optimal [10:23].

### Beyond Basic Gradient Descent: minimize and Curve Fitting [10:37-15:00]
Gradient descent, at its core, answers: from the current local position, which direction maximally lowers the objective function, then take a step (optimal or fixed) in that direction [10:53]. It will be used heavily going into machine learning [11:29]. Python has built-in commands to search for minima that go beyond basic gradient descent, reflecting extensive research into improved optimization algorithms [11:40]. A curve-fitting example fits data points to a·cos(Bx) + C, optimizing over parameters A, B, C in a least-squares sense [12:06]. The `minimize` command is used: an objective defined as the L2 least-square error between the curve and the data (divided by the number of points) is minimized starting from reasonable initial guesses for A, B, and C [12:36]. It uses the Nelder-Mead algorithm, an iterative scheme beyond standard gradient descent but in line with it, walking downhill to produce the fit [13:28]. Crucially, poor or random initial guesses often converge to a different, distant local minimum that gives a bad fit, so a good initial guess is essential [13:49]. Gradient descent is the stereotypical method for using derivative information — find the derivative, take a step along the derivative direction — exactly as done with Newton-Raphson iteration, and heavily used across science, engineering, and machine learning [14:23].
