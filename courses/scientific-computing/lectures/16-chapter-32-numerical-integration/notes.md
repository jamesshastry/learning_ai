---
type: Lecture Notes
title: "Numerical Integration: Quadrature, Trapezoidal and Simpson's Rules"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "16"
video: https://youtube.com/watch?v=7khWDmNjERs
tags: [numerical-integration, quadrature, trapezoidal-rule, simpsons-rule, newton-cotes, composite-rules, recursive-refinement, taylor-series-error]
timestamp: 2026-07-05T00:00:00Z
---

# Numerical Integration: Quadrature, Trapezoidal and Simpson's Rules

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=7khWDmNjERs)

## TL;DR
Numerical integration approximates the area under a curve and, unlike differentiation, is a stable, smoothing operation that handles noisy data well. Starting from the limit definition of the integral, this lecture builds up the generic quadrature rule (weighted sums of function values) and derives the trapezoidal rule (H² accurate) and Simpson's rule (H⁴ accurate), whose errors are set by Taylor series expansions. It then shows how to collapse these into fast composite rules, program them in Python, and use recursive refinement to add accuracy by recycling prior computations rather than redoing them.

## Key Takeaways
- Numerical integration is much more stable than differentiation because it is a smoothing operation, making it robust even with noisy data.
- The integral is defined as a limit of summed rectangle areas f(xⱼ)·H as the width H → 0; on a computer H stays small and finite, so the central questions are the approximation and its error.
- A quadrature rule is the generic recipe: a weighted sum of function values Σ wₖ·f(xₖ), where the choice of weights wₖ controls accuracy and error.
- The trapezoidal rule uses the average height of two neighboring points times the width H; Taylor series shows its per-cell error is O(H³), giving an overall H²-accurate scheme.
- Simpson's rule fits a parabola through three points, pushing the error out to H⁵ per cell (H⁴ accurate overall) — a simple generalization that significantly improves accuracy.
- Using more neighboring points (Simpson's 3/8 rule with four points, Bool's rule reaching ~H⁶) drives the error down further; these are the Newton-Cotes formulas.
- Composite rules collapse the per-cell formulas over the whole domain A to B, combining shared interior points so the trapezoidal rule becomes H/2·(endpoints + 2·interior points), running about twice as fast.
- Recursive refinement improves an existing integral by reusing the coarse (width 2H) computation and only adding the missing intermediate points, avoiding recomputing everything.

## Detailed Notes

### Why Integrate Numerically and the Limit Definition [00:08-02:09]
Alongside differentiation, integration is treated as a numerical scheme, and it is much more stable than differentiation — in fact it is a smoothing operation [00:12]. Differentiation, which finds slopes, can be very difficult with noisy data, whereas numerical integration is a fairly stable way to compute areas under a curve [00:20]. The integral from A to B of f(x) dx is defined through a limiting process: the limit as H → 0 of Σ f(xⱼ)·H, where H is the width of a little rectangle [00:42]. This is the standard calculus picture — add up the areas of many rectangles whose heights are the function values F1, F2, F3 evaluated at points X1, X2, … and whose widths are H [01:03]. As the triangles become infinitely thin, the limit yields the integral [01:33]. Just as with differentiation, we cannot actually take the limit on a computer; H stays small but nonzero, so the questions become how well we approximate the integral and how accurate that approximation is [01:40].

### The Generic Quadrature Rule [02:09-03:20]
Any curve f can be broken into structures of width H that are added up, and this can be approximated in various ways — the trapezoid rule, simple rectangles, or more interesting approximations of the function [02:11]. The easiest approach is a quadrature rule, which defines specifically how to add up these rectangles (or more exotic shapes) [02:40]. The generic quadrature formula is a sum over all structures with weights wₖ, evaluating the function f at specific points xₖ [02:55]. The function is evaluated at very specific points, and the weight wₖ given to each determines the outcome; depending on how the weights are chosen, we can control error and accuracy [03:07].

### Trapezoidal Rule and Its H² Error [03:20-04:44]
The simplest quadrature is the trapezoid rule from calculus, and applying it produces an approximation equal to the quadrature plus some error [03:32]. To approximate f(x) dx from x₀ to x₁, take the average height between F and F1 — that is, (F + F1)/2 — times the width H [03:53]. So each contribution is a rectangle of the average height between two neighboring points, and these are all added up [04:07]. A Taylor series expansion around these points reveals the error, so Taylor series again plays the key role in defining accuracy [04:14]. The per-cell error comes out as H-cubed; since the rule itself carries an H in front while the error carries H³, the error is H² smaller, so the trapezoid rule is regarded as an H²-accurate scheme [04:27].

### Simpson's Rule and Higher-Order Newton-Cotes Formulas [04:44-06:48]
Simpson's rule is a very simple and important generalization: instead of using just two points and a rectangle, it takes three points and fits a parabola to them, then finds the area under that curve [04:47]. Its formula is (H/3)·(F₀ + 4·F1 + F2) over the three points, and the error is H⁵ — pushing the error out from H² all the way to H⁴ overall [05:13]. Just as numerical differentiation had Δt²- and Δt⁴-accurate schemes, we want the more accurate schemes when possible, and Simpson's rule improves accuracy significantly [05:30]. Simpson's 3/8 rule uses four points, and Bool's rule reaches an H⁶-accurate scheme; as in differentiation, using more points pushes the error down, all provable through Taylor series expansions [05:46]. Graphically, the trapezoid rule fits a trapezoid of average height times width, while Simpson's rule fits a parabola through three points; Simpson's 3/8 and Bool's rules use still more neighbors to improve accuracy [06:11]. These are the Newton-Cotes formulas for integration — standard and simple to program [06:41].

### Composite Rules Over the Full Domain [06:48-08:53]
Each of those rules applies to a single cell, but integrating from A to B requires summing over all the triangles (or parabolas) across the entire domain [06:51]. Writing out the trapezoidal rule term by term — H/2·(F₀ + F1), then H/2·(F1 + F2), and so on — shows that interior points like F1 and F2 appear twice [07:18]. A naive implementation would sum the same number twice; instead, recognizing ahead of time that each interior point contributes twice yields a composite rule that collapses the sum by combining common terms [07:35]. The final composite trapezoidal formula is H/2·(the two endpoints + 2× all the interior points), which is about twice as fast [07:56]. Although modern computers are so fast this may go unnoticed, as a philosophical point one should always compute in the most efficient way possible, which is why these composite rules matter for computing the trapezoidal and Simpson's rules rapidly [08:20].

### Programming Trapezoidal and Simpson's Rules in Python [08:53-11:02]
A short Python script computes both the trapezoid and Simpson's rules, with all code available on GitHub [08:53]. An x-range is built with `np.arange` from 0 to 2π in steps of H, chopping the [0, 2π] domain into 50 points to determine H; using more points (100, 200, …) controls the error [09:11]. The integrand is cosine, whose integral is known to be sine, so the result can be plotted to check accuracy [09:30]. Looping `for j in range(0, n-1)` accumulates the cumulative integral: the trapezoidal rule is H/2 times the average of the two neighboring points (the height of F₀, F1 over two times the width), added up as the running area [09:46]. Simpson's rule is similar and just as easy — the first point, four times the next, one times the next, divided by 3, times H [10:20]. These simple rules can be written once and stored in a library as a function, and Python also has built-in code that performs Simpson's rule directly, but it is important to know how to program these basic structures [10:36].

### Recursive Refinement by Recycling Computations [11:02-13:49]
The last topic is recursive refinement, motivated by the fact that H determines the accuracy [11:02]. Suppose an integral has already been computed and greater accuracy is desired. First, taking larger step sizes of 2H (going from x₀ to x₂ using F₀ + F2 as the basic trapezoid) gives a quadrature rule with 2H-wide trapezoids — a faster computation whose accuracy may already suffice [11:21]. If it is not accurate enough, rather than recomputing everything, one realizes most of the computation is already done: the coarse grid has points at 0, 2, 4, 6, 8 and is only missing the contributions at 1, 3, 5, … [12:11]. Recursive refinement expresses the fine (width H) quadrature as half of the coarse (width 2H) quadrature plus an extra term of H times the missing points [12:41]. So one takes the old coarser computation and simply adds H times the missing points, recycling the prior work instead of redoing it — a smart, simple way to refine until a better answer is reached [13:00]. The lecture closes by framing differentiation and integration as two important components of a scientific computing framework [13:35].
