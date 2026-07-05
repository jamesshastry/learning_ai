---
type: Lecture Notes
title: "Derivative-Free Unconstrained Optimization: Golden Search and Parabolic Interpolation"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "23"
video: https://youtube.com/watch?v=r-GH-Ws43Ps
tags: [optimization, derivative-free, golden-search, parabolic-interpolation, objective-function, unconstrained, local-minima, python]
timestamp: 2026-07-05T00:00:00Z
---

# Derivative-Free Unconstrained Optimization: Golden Search and Parabolic Interpolation

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=r-GH-Ws43Ps)

## TL;DR
Optimization seeks the control-variable values that minimize an objective function f(x), and this lecture opens the topic with unconstrained, derivative-free methods that mimic the iterative squeezing style of bisection. Two techniques are introduced: golden search, which shrinks an interval using two overlapping subintervals scaled by the golden ratio, and successive parabolic interpolation, which repeatedly fits a parabola through three points and jumps to its minimum. Both converge to a local (not necessarily global) minimum within a prescribed tolerance and set up the later move to derivative methods like gradient descent.

## Key Takeaways
- Optimization means finding control variables x1...xn (x can be a vector) that make an objective function f(x) as small as possible; the minimizer x-knot satisfies f(x) >= f(x-knot) for all x.
- Methods split into derivative-based approaches (which use gradient information to decide which way to walk) and derivative-free methods; this lecture covers the derivative-free case first.
- Unconstrained optimization places no restrictions on the variables, unlike constrained optimization where a variable might have to stay positive (e.g., a physical concentration).
- Nearly every technique is an iterative scheme: start from an initial guess and walk toward the solution, stopping once the interval or solution is within a tolerance (here 10^-6), and generally landing in a local rather than global minimum.
- Golden search is like bisection but uses two overlapping intervals a-to-X2 and X1-to-B; an if-statement comparing f(X1) and f(X2) decides which interval to retain, shrinking by the golden-ratio factor C ~= 0.618.
- Successive parabolic interpolation picks three points, fits a parabola through them (via a Lagrange polynomial formula), takes the parabola's derivative to find its minimum x-knot, and makes that the new middle point.
- In parabolic interpolation one point always stays on the interval boundary, so convergence is checked by whether the points are approaching each other (within 10^-6), not just interval width; SciPy's `fminbnd` implements this method.
- These simple 1-D methods (bisection, golden search, parabolic interpolation) are industry-adjacent starters; high-dimensional problems typically move on to gradient descent, the workhorse of optimization including deep learning.

## Detailed Notes

### Framing the Optimization Problem [00:07-03:19]
The lecture begins a new chapter on basic optimization, described as a very common task across the engineering sciences that looks for the "best" solution as defined by some objective function [00:07]. Some methods rely on derivatives, which tell you which way to walk toward the solution, while others do not; the lecture starts with the derivative-free, unconstrained case [00:29]. The first requirement in optimization is an objective function f(x) — something you are trying to make small, such as minimizing energy or cost [00:53]. Here x can be a vector made up of control variables x1 through xn, and the job is to find the values of those variables using robust methods [01:18]. For a generic f(x) there may be many minima, so what you really want is the global minimum, but these methods often find only a local minimum (or the minimum on some interval) [01:37]. Formally, minimizing means finding an x-knot such that f(x) >= f(x-knot) for all x, where x-knot is the vector of control-variable values that achieves the minimum [02:50].

### Unconstrained vs. Constrained and the Iterative Mindset [02:17-04:32]
Right now the focus is unconstrained optimization, meaning there are no constraints at all on x1 through xn [02:17]. In many applications there is instead constrained optimization, where variables carry restrictions — for example x2 might have to be positive because it represents a concentration and a negative value would be meaningless [02:27]; constrained optimization is deferred to later. Most techniques work by iteration, walking toward the solution step by step, because the computer is essentially "an iteration box" [03:19]. Two optimization techniques were already encountered earlier — Newton iterations and bisection, introduced in the first chapter to demonstrate loops and if-statements [03:35]. The same idea applies here: set up an iterative scheme to find x-knot within some prescribed tolerance rather than its exact value, and expect to reach a local (not global) minimum from an initial guess [03:56].

### Golden Search: Overlapping Intervals [04:32-08:09]
Golden search is introduced as the first technique, chosen because the next topic (derivative methods) goes straight into gradient descent, the leading workhorse algorithm for optimization in deep learning and generally [04:45]. Golden search is very much like bisection where you progressively shrink an interval, but instead of cutting it in half it picks two new points X1 and X2 inside the domain [a, b], creating two overlapping intervals a-to-X2 and X1-to-B [05:15]. The core step is an if-statement: if f(X1) < f(X2), retain the interval a-to-X2; if f(X1) > f(X2), retain the interval X1-to-B [06:08]. A picture shows the two overlapping intervals with an overlap region, and the golden section value C determines how much the interval shrinks and thus the size of the overlap [06:44]. After retaining the surviving interval, you repeat the same golden search — cutting into two overlapping intervals and applying the if-statement again and again until convergence [08:00].

### The Reduction Factor and Golden Ratio [08:09-10:11]
The reduction factor C measures how much smaller the interval becomes; it is the ratio (X2 - A) / (B - A), where B - A is the full interval and X2 - A is the size of the next interval [08:39]. For example, with C = 2/3 each subinterval is 2/3 of the original and the overlap is 1/3; you keep shrinking by 2/3 each iteration until you squeeze into the local minimum [09:01]. Just like bisection, you keep redefining the A and B endpoints as the interval shrinks [09:47]. The specific C chosen is the golden ratio, C = (-1 + sqrt(5)) / 2, approximately 0.618 [09:57].

### Golden Search in Python [10:11-12:12]
The algorithm is coded for a function living on the interval -2 to 1, with C set to the golden section (-1 + sqrt(5))/2 ~= 0.618 [10:11]. With an interval length of three, X1 and X2 are defined to create the two overlapping intervals shrunk by C [10:31]. The example function is x^4 * tan(x) * sin(x) (stated as "X to the 4th, tan X, sin x") [10:55]. The loop runs up to 100 iterations: each pass defines the interval, checks whether f(X1) is bigger than f(X2), and updates accordingly — if f(X1) > f(X2), then B becomes X2, X2 becomes X1, F2 becomes F1, and recompute; otherwise A becomes X1 [11:17]. Once B - A shrinks below 10^-6, the loop breaks [12:00]. This mirrors the bisection update structure and converges quickly.

### Successive Parabolic Interpolation [12:12-16:01]
The second technique is successive parabolic interpolation, another strategy aimed at finding the minimum on an interval A to B [12:12]. Instead of two points, it picks three points in the interval and evaluates f(X1), f(X2), f(X3) [12:29]. A parabola is fit through those three points, which is easily done using the Lagrange polynomial formula covered earlier [13:01]. This parabola is a (possibly rough) approximation to f(x); taking its derivative locates the parabola's minimum, a point called x-knot [13:38]. That x-knot becomes the new middle point x2 in the interval [13:46]. Pictures walk through the iteration: three points (two on the boundaries, one in the middle) define a dashed parabola whose minimum gives x-knot [14:16]; evaluating f at x-knot yields the new X2, and the process fits a fresh parabola through the updated three points, recursively squeezing the interval [14:52].

### Convergence, SciPy, and the Path to Gradient Descent [16:01-19:05]
A simple implementation evaluates the three points, computes the new x-knot from the update formula, and asks whether x-knot is greater than or less than X2 to decide whether the minimum lies to the right or left, then updates and repeats [16:01]. Convergence is checked when values are within 10^-6 of each other — specifically when X2 - X1 or X2 - X3 falls below 10^-6 — because one point always stays on the boundary, potentially far from the minimum, so you must check whether the points are converging to each other [16:35]. More broadly, Python (SciPy) provides `fminbnd`, which performs successive parabolic interpolation given a function and its interval [17:38]. This completes the derivative-free toolkit: bisection, golden search, and successive parabolic interpolation, all iterative schemes that converge to a solution [18:00]. These simple methods work well in one or low dimensions, but high-dimensional systems typically move on to gradient descent, and the next topic capitalizes on derivative methods building on the already-seen Newton-Raphson approximations [18:36].
