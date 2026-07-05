---
type: Lecture Notes
title: "Sparsity Promotion for Learning Curve Fits"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "22"
video: https://youtube.com/watch?v=8OJ6hh61h_k
tags: [sparsity, sparse-regression, lasso, l1-regularization, model-selection, curve-fitting, candidate-library, sindy]
timestamp: 2026-07-05T00:00:00Z
---

# Sparsity Promotion for Learning Curve Fits

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=8OJ6hh61h_k)

## TL;DR
When curve fitting, choosing which curve to fit (line, parabola, cubic?) is hard, and picking based on error is misleading because higher-degree polynomials always reduce error. Sparsity promotion automates model selection: build a large library of candidate functions, then solve a regression that uses an L1 (LASSO) penalty to force most coefficients to zero, leaving only the few terms that genuinely fit the data. A worked example recovers `x² − xy²` from noisy data, and this same sparse-regression architecture later powers the SINDy method for discovering nonlinear dynamical systems.

## Key Takeaways
- The central difficulty in curve fitting is deciding *what* curve to fit; people default to simple, interpretable choices (line, parabola) but it is rarely clear ahead of time which is right.
- You cannot select a model by minimizing error, because the higher the polynomial degree the smaller the error is guaranteed to be — so error alone will always favor overfitting.
- Sparsity promotion reframes model selection: assemble a library of candidate functions (constant, linear, quadratic, cubic terms) and let the algorithm pick the few that matter.
- Mathematically this is a regression `Ax = b` (written as `Y = Θc`) where `Y` is the data, `Θ` is the matrix whose columns are candidate functions evaluated at the data, and `c` is the vector of weights to solve for.
- Minimizing the L1 norm of the coefficient vector `c` promotes sparsity — driving most coefficients to zero so only a handful of library terms are used.
- The LASSO (from `sklearn.linear_model`) is one L1-promoting method; it exposes a regularization hyperparameter controlling how much sparsity you want (set to 0.1 in the example).
- In the demo, noisy data from `x² − xy²` is fit against a library up to cubics, and the LASSO coefficients come back almost all zero with just two nonzero terms, correctly recovering the underlying function.
- This same sparse-regression idea is reused later as SINDy (Sparse Identification of Nonlinear Dynamics) for identifying nonlinear dynamical systems, not just curve fits.

## Detailed Notes

### The Model-Selection Problem in Curve Fitting [00:08-01:14]
This final curve-fitting lecture introduces sparsity promotion for learning curve fits, a method not usually discussed [00:08]. The recurring question in fitting is *which* curve to fit — the pressure is on the practitioner to pick one [00:22]. People often pick the simplest possible curve (a line, a parabola) because it is easy to work with and interpretable, but it is unclear whether a parabola or a cubic is the right choice, since visually the fits often look nearly identical [00:33]. Crucially, the higher the degree of the polynomial, the smaller the error is *guaranteed* to be, so basing the decision on error is not the right thing to do [00:53]. The goal is something interpretable and reasonable, yet it is not clear ahead of time what to pick, and a lot of effort can be spent figuring it out [01:04].

### Framing with a Library of Candidate Functions [01:14-02:20]
The idea is to use sparsity promotion to select, from a set of possible curves, the one that best fits the data [01:14]. Take a curve `f(x)` comprised of many representative or candidate curve-fit functions, each with a parameter `C1, C2, ... Cn` — so there are M candidate functions including a constant, a line, a parabola, and a quadratic, all collected into a *library* of potential terms [01:36]. The aim is to figure out which curves to fit by driving some of the coefficients (the C's) to zero, letting the method pick the best fit from the library instead of the human doing the work [02:04].

### The Regression Formulation Ax = b [02:20-03:24]
Mathematically this is framed as a regression `Ax = b` [02:20]. Here `Y` is the data (a vector), `Θ` (Theta) is a library of candidate functions evaluated at all the X values associated with Y — the line fit, the parabola fit, and every other candidate term as columns `Θ1, Θ2, ... ΘM` [02:34]. Each candidate function has a weight `C`, so the coefficient vector `c` holds the weight in front of each function [03:06]. With the candidates and the data in hand, the fit is performed [03:17].

### The Sparsity Philosophy [03:24-04:07]
The simple philosophy is that instead of just picking, say, a parabola with three terms (`a + bx + cx²`), you believe that out of a large candidate set only a few terms are actually needed to fit the data well [03:24]. In other words, most of the coefficients `C` should be zero — you try to zero them out, promoting sparsity in the candidate set to still get the best least-squares fit [03:51].

### Promoting Sparsity via the L1 Norm and LASSO [04:07-05:10]
To achieve this you solve the `Ax = b` problem while minimizing the norm of `c` *in an L1 sense*, which promotes sparsity of the vector `c` [04:07]. Out of all the library terms, the optimization sparsifies so that as few library functions as possible are chosen to fit the data well — selecting the best candidates automatically instead of by hand [04:16]. The method used to promote the L1 norm here is the LASSO; it is not necessarily the best sparsity-promoting algorithm, but it is the one used in this lecture [04:53].

### Worked Example: Setting Up Data and Library [05:10-07:18]
The example uses the function `x² − xy²` with noise added — a simple function in X and Y that, given only the noisy two-dimensional surface, you are asked to curve-fit [05:10]. The candidate set is chosen for simplicity as functions from constant, through linear and quadratic terms, up to cubics [05:37]. In Python: the X and Y data and the function Z are made, then because the data is two-dimensional it must be vectorized and reshaped from a 2D surface into 1D vectors [06:14]. The library terms (up to cubics) are then constructed, and `Θ` is built with `np.column_stack` so each column is one candidate function, `Θ1` through `Θ10` — a matrix where every column is a candidate function [06:35].

### Solving with LASSO and Interpreting Results [07:18-08:44]
With the matrix and the data in hand, the problem is solved with the LASSO: `from sklearn.linear_model import lasso` [07:18]. LASSO has a sparsity-promoting regularization parameter (how much sparsity you want) that is a tunable hyperparameter, picked here as 0.1 [07:35]. A LASSO fit is run with the library and the reshaped data, using as few library terms as possible, and the LASSO coefficients are inspected [07:44]. Most of the C values come back essentially zero, with just two nonzero elements [08:11]. Since the planted answer was `x² − xy²` (with noise), the method does a good job recovering the input — the fit reproduces the noisy surface from a simple sparse regression [08:24].

### Connection to SINDy and Closing [08:44-10:07]
This sparse regression is later reused for *model identification* — identifying nonlinear dynamical systems — in a method called Sparse Identification of Nonlinear Dynamics, or SINDy; here the same architecture is applied to curve fitting [08:44]. If you don't know the curve, you supply a library of potential curves and ask for the best small set of functions that fit, wanting as few as possible while keeping error low [09:01]. The approach works nicely even on this simple example; it could be made more robust with sparse-regression methods beyond LASSO, but that is beyond the current scope [09:19]. The takeaway is a methodology that, instead of forcing you to specify the curve, finds the curve for you (or gives good candidate curves) — a handy trick when you don't know what to fit your data with [09:34].
