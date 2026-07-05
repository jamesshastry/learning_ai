---
type: Lecture Notes
title: "Differentiation of Noisy Data"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "18"
video: https://youtube.com/watch?v=QepPZnaMRbI
tags: [noisy-data, numerical-differentiation, finite-differences, splines, savitzky-golay, total-variation, smoothing, pynumdiff]
timestamp: 2026-07-05T00:00:00Z
---

# Differentiation of Noisy Data

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=QepPZnaMRbI)

## TL;DR
Numerical differentiation is an unstable process, and naively applying finite difference schemes to real, noisy data produces terrible derivative estimates — a problem that only gets worse for higher derivatives. This lecture surveys practical ways to get better derivatives: fitting cubic splines through the data, using smoothing splines that penalize the second derivative, Savitzky-Golay filtering over sliding windows, and total variation methods. It closes by pointing to the `pynumdiff` Python package, which bundles these techniques together.

## Key Takeaways
- Differentiation of data is inherently unstable; higher derivatives are especially challenging, and good derivative estimates are both critical and difficult to produce in science and engineering.
- Applying finite differences directly to noisy or real data gives terrible approximations, because the error only shrinks as the spacing (delta T / sampling rate) shrinks — and you often can't control that spacing.
- Fitting a cubic spline through the data gives a smooth function with a much smaller effective delta T that you differentiate instead; splines are constrained to pass through every point with continuous first and second derivatives, but are only reliable up to the second derivative.
- Smoothing splines relax the "pass through every point" constraint: they build cubics that stay near the data while penalizing the total second derivative, so they don't overreact to any single point.
- Savitzky-Golay filtering fits a smooth low-order polynomial to a sliding window of neighboring points (penalizing higher derivatives), then differentiates that local function; it is mature, built into `scipy.signal`, and can either denoise a signal or return derivatives.
- Total variation methods fit the data while minimizing the total variation of a chosen higher-order derivative, balancing fit quality against smoothness of that derivative.
- The `pynumdiff` package (pip-installable) collects Savitzky-Golay, total variation, and other methods, making it one of the best available tools for differentiating noisy data.

## Detailed Notes

### Why Numerical Differentiation Is Hard [00:08-01:16]
The lecture frames differentiation of data as an unstable process that has been mentioned repeatedly, and stresses that taking higher derivatives makes getting good estimates even harder [00:16]. Good derivative estimates are extremely important for science and engineering, yet very difficult to produce — especially with noisy data [00:28]. The key warning is that if you assume you can just apply finite difference schemes, you will get a terrible approximation to the derivative, so you need better ways to approximate derivatives [00:36]. Computing derivatives happens constantly in practice, and finite differences on any real data typically give terrible results; the accompanying code base is available on the instructor's GitHub [01:03].

### Splines to Control the Error [01:16-03:00]
When you're handed data and can't control the delta T (the spacing / sampling rate between points), it is very hard to produce a good derivative, because finite difference error only goes down as delta T gets smaller — leaving you living with bad derivative estimates [01:18]. An alternative is to fit a spline: a new function (shown as a dotted line) whose effective delta T is much smaller, which you then differentiate [01:46]. A spline is a cubic function between points, constrained so that it passes through each data point and keeps its first and second derivatives continuous across the whole spline — which is why cubics are used [02:07]. The result is very smooth, but you can only reliably take up to the second derivative, since by the third derivative a cubic just becomes a constant [02:36]. Still, the spline is a nice way to get a first or second derivative fit to a function [02:52].

### Smoothing Splines That Penalize the Second Derivative [03:00-04:32]
The plain spline can be constraining because it forces the function to pass through every data point, which is undesirable with noisy, variable data [03:00]. Instead you can use an approximation to the spline that keeps the spline-like cubic structure but is no longer forced through the data — the goal becomes making the function as smooth as possible [03:13]. You still construct cubics, but you optimize the function so it stays near each data point rather than through it, penalizing the overall second derivative [03:32]. This builds a function that is as smooth as possible and doesn't overreact to any single point; a point that is hard to pass through (one that would force a very high second derivative) is treated as just a suggestion and skipped [03:50]. These little tricks make a huge difference when working with real data [04:28].

### Savitzky-Golay Filtering [04:32-05:52]
Another method is Savitzky-Golay filtering, which approximates the derivative using a set of neighboring points in front of and behind a target point [04:35]. At the point Y_k it takes a window of surrounding points and fits as smooth a function as it can through them — not forced through the points, but suggested — while penalizing higher derivatives like the second derivative, building a local function that is then differentiated [04:53]. This window is slid across the whole domain [05:24]. Savitzky-Golay is one of the more mature available techniques, built directly into Python [05:27]. An example using two points in front and two behind yields the formula for Y_k that you can then differentiate, so it is not so hard [05:40].

### Using Savitzky-Golay in scipy.signal [05:52-07:49]
In practice you import it from `scipy.signal` (the signal processing package, where computing derivatives on a pulled signal is common) as the Savitzky-Golay filter [05:52]. You bring in your data, pick the window length (e.g. 5 or 11 points), and pick the polynomial order [06:14]. The first application simply smooths the signal — Savitzky-Golay used purely as a denoising filter, taking `yfn` and smoothing it out [06:42]. You can also feed in the signal with a chosen number of points and polynomial order and request a derivative: it takes the smoothed signal and differentiates it, returning the derivative [06:58]. A second derivative is obtained by setting `deriv=2`; note the filter does not divide by DX, so you must divide by DX yourself — by DX squared for the second derivative [07:17]. This lets you use well-written, pre-existing code instead of writing your own derivative-smoothing algorithms [07:30].

### Total Variation and the pynumdiff Package [07:49-10:05]
Besides Savitzky-Golay there is total variation, where you fit the data while minimizing the total variation of a chosen higher-order derivative [07:52]. This generalizes the smoothing spline idea (which minimized the total second derivative) to any higher derivative you pick: it does a fit while also minimizing that derivative, balancing the two into a fitting procedure [08:04]. Total variation is commonly used to build better approximations to noisy derivatives [08:35]. All of these methods are built into the pip-installable `pynumdiff` package, which includes Savitzky-Golay, total variation, and other techniques — one of the best packages for differentiating noisy data as accurately as possible [08:42]. These are all approximations with trade-offs, and numerical differentiation remains a very hard task [09:06].

### Practical Takeaway for Real Data [10:05-10:05]
Although derivatives are often taught as trivially easy ("rise over run"), computing them on any real data is an exceptional challenge, and approximating higher derivatives is one of the hardest things you will do [09:23]. The instructor recommends looking up and pip-installing `pynumdiff` to have available for your own science and engineering applications [09:38]. The core implementation strategy for real, noisy data is that you should not just be doing finite differences — otherwise you will get terrible results — and you should apply these smoothing-based methods in practice [09:47].
