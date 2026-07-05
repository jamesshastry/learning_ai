---
type: Lecture Notes
title: "Implementing Differentiation and Integration in Python"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "17"
video: https://youtube.com/watch?v=1OzeY5lh8R8
tags: [finite-differences, center-difference, trapezoidal-rule, trapz, quad, dblquad, numerical-integration]
timestamp: 2026-07-05T00:00:00Z
---

# Implementing Differentiation and Integration in Python

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=1OzeY5lh8R8)

## TL;DR
This lecture walks through how to actually implement numerical differentiation and integration in Python. Differentiation is done by hand-coding finite-difference formulas (center difference for interior points, forward/backward difference for the endpoints) at second- and fourth-order accuracy, tested against the hyperbolic secant whose exact derivatives are known. Integration, by contrast, is largely built-in: the trapezoidal rule (`trapz`/`cumtrapz`) integrates sampled data, while `quad` and `dblquad` integrate functions directly in one and two dimensions. A key practical lesson is that languages ship integration routines but usually not differentiation routines, because differentiation is a generically unstable operation.

## Key Takeaways
- Differentiation is implemented with finite-difference formulas: center-difference for interior points, plus forward- and backward-difference formulas that must handle the endpoints where neighbors are missing.
- Accuracy is controlled by the step size DX (here H = 0.1 on the domain -10 to 10); a second-order formula is O(DX²) accurate and a fourth-order formula is O(DX⁴) accurate.
- The hyperbolic secant is a convenient test function because its exact first derivative (−sech·tanh) and second derivative (sech − sech³) are known, allowing direct comparison with numerical results.
- A fourth-order center-difference formula needs two neighbors on each side, so the first two points must use forward differences and the last two points backward differences.
- Integration of sampled data uses the trapezoidal rule via `trapz` (single area value) or `cumtrapz` (cumulative running integral returned as a vector).
- Functions can be integrated directly with `quad`, passing a lambda and integration limits; constants can be threaded in as extra arguments.
- Two-dimensional integration uses `dblquad`, computing the volume/area under a surface over a rectangular domain.
- Most computing languages provide built-in integration commands but expect you to write your own differentiation, because differentiation is generically an unstable algorithm.

## Detailed Notes

### Motivation and Finite-Difference Setup [00:07-01:30]
The goal is to implement differentiation and integration in general, digging deeper than the earlier examples and highlighting the flexibility Python offers [00:07]. The plan is to use center-difference formulas together with forward- and backward-difference formulas for differentiating functions, plus integral expressions for integrating them [00:26]. The forward and backward formulas are needed because you always have to handle the endpoints when computing derivatives on the ends of a domain [01:20].

### Test Function: Hyperbolic Secant [00:42-01:07]
The specific example is the hyperbolic secant, a bump-shaped function whose derivatives are known exactly: the first derivative is minus secant times tangent, and the second derivative is secant minus secant cubed [00:46]. Because the exact answer is available, the numerical results can be compared directly against it to assess accuracy [01:05].

### Domain, Step Size, and Order of Accuracy [01:30-02:04]
The function is defined on the domain -10 to 10, cut into steps of 0.1, so DX (also called H) is 0.1 [01:30]. Error is controlled through this DX: a second-order formula produces an error of order DX² and a fourth-order formula an error of order DX⁴ [01:47]. The exact function, exact derivative, and exact second derivative are all specified so results can be compared [02:07].

### Second-Order Center-Difference Implementation [02:29-03:47]
The vector being differentiated has length n [02:35]. A vector of zeros is first defined, then the endpoints are handled: a forward-difference formula at the first point (−3 times the current point plus the next point, over 2·DX) and a backward-difference formula at the n−1 point (looking back at the n−2 and n−3 points) [02:57]. The interior points are looped from index 1 up to (but not including) n−1, remembering Python's zero-based indexing [03:23]. Each interior derivative is just "rise over run over 2·DX" [03:39].

### Fourth-Order Center-Difference Implementation [03:47-05:36]
The fourth-order formula requires two neighbors on each side, which the endpoints do not have [03:49]. Consequently the first two points are computed with forward differences and the last two points with backward differences, while the interior uses the fourth-order center-difference formula [04:03]. Plotting the exact solutions shows the hyperbolic secant in blue, its first derivative in orange, and second derivative in green [04:25]. Overlaying the second-order (cyan) and fourth-order (magenta) numerical derivatives on the exact blue dots, the curves sit right on top of each other; with DX = 0.1 the second-order result (O(DX²)) is indistinguishable to the naked eye, while the fourth-order result (O(DX⁴)) is even better and its improvement becomes visible only when zooming in [04:44].

### Trapezoidal Integration: trapz and cumtrapz [05:36-06:53]
Integration in Python is easy: the trapezoidal rule is available as the `trapz` command, so you no longer need the hand-written code from the previous lecture [05:36]. You pass a pair — the function values and the X values at which they are sampled [05:46]. For the hyperbolic secant squared, the integral over the domain is 2, matching the known result that sech² integrated from −∞ to ∞ equals 2 [06:05]. To get a cumulative running total instead of a single value, `cumtrapz` returns a vector giving the integral accumulated at each 0.1 step across the domain [06:23].

### Direct Function Integration: quad [06:53-07:47]
The `quad` command integrates a function directly. You give it a function to integrate, can bring in constants (e.g. defining a = 1), and pass a lambda such as `lambda x, a: a * sech(x)²` on the interval -10 to 10 [06:57]. Quad applies a quadrature rule to evaluate the integral and returns the area, without requiring the function to be pre-defined as sampled data [07:22].

### Two-Dimensional Integration: dblquad [07:47-09:33]
For 2D problems, `dblquad` uses quadrature rules in two dimensions — conceptually summing areas (parallelograms) under a surface [07:47]. The example integrates a made-up function, cosine times sech(x) times sech(y), over specified domains, and returns the area under the curve [07:56]. Quad handles one dimension and dblquad two, and all of these are built into Python for easy execution [08:21]. A closing practical point: both Python and MATLAB provide many built-in integration commands, but for differentiation you typically must write your own — differentiation is a generically unstable algorithm, so the languages avoid shipping routines that often work poorly [08:35]. Because most of physics and engineering is expressed as calculus (relationships among derivatives), you will compute derivatives constantly throughout scientific computing [09:15].
