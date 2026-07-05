---
type: Lecture Notes
title: "Data Fitting in Python: Polynomials, Interpolation, Splines, and Nonlinear Fits"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "21"
video: https://youtube.com/watch?v=_u9C3PBJ6bg
tags: [data-fitting, polyfit, polyval, interpolation, splines, nonlinear-fitting, least-squares, fmin]
timestamp: 2026-07-05T00:00:00Z
---

# Data Fitting in Python: Polynomials, Interpolation, Splines, and Nonlinear Fits

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=_u9C3PBJ6bg)

## TL;DR
This lecture walks through the practical Python commands for fitting models to data: `polyfit`/`polyval` for least-squares line, parabola, and full-degree polynomial fits; `interp1d` for connect-the-dots, nearest-neighbor, and cubic interpolation; explicit spline fitting; and optimization routines (`fmin`) for nonlinear curve fits such as a Gaussian. Along the way it shows how to compute least-squares (root-mean-square) error in post-processing and warns about the "polynomial wiggle" that appears at the edges when the fit degree is too high.

## Key Takeaways
- Polynomial fitting is done in two steps: `polyfit(X, Y, degree)` returns only the polynomial coefficients (e.g., A and B for a line), and `polyval` then evaluates those coefficients over any set of x-points to actually produce the curve.
- Increasing the degree passed to `polyfit` moves you from a line (degree 1, ax+b) to a parabola (degree 2, ax²+bx+c) to higher-order fits with almost no extra code.
- A polynomial forced through all N data points (degree = length of data minus one) gives zero least-squares error but produces bad "polynomial wiggle" at the edges — a warning sign of over-fitting.
- Least-squares (RMS) error is computed in post-processing: evaluate the fit at the actual data x-values with `polyval`, subtract the data, square, sum, and take the square root.
- `interp1d` interpolates between data points rather than fitting a model; the `kind` argument selects `linear` (connect the dots), `nearest` (stair-step), or `cubic` (equivalent to a spline).
- Splines fit smooth cubic curves whose first and second derivatives are continuous, avoiding the polynomial wiggle and giving a much nicer fit than a high-degree polynomial through the data.
- Nonlinear fitting (e.g., fitting a Gaussian) is posed as minimizing the least-squares error using an optimization routine (`fmin`) that iterates from an initial guess of the parameters; because the system is nonlinear, results depend on the guess and may hit local minima.

## Detailed Notes

### Polynomial Fits with polyfit and polyval [00:08-03:39]
The lecture continues the earlier discussion of least-squares regression (line, parabolic, and spline fits) and shows how to do it all in Python, with all code available on an accompanying GitHub repo that can be cloned and run [00:08]. The core command is `polyfit`: you give it data X and Y and specify the degree of the polynomial to fit [01:04]. A first-degree polynomial is a line, ax+b [01:15]; `polyfit` takes the data, computes A and B, and returns the polynomial coefficients rather than a ready-made line [01:27]. To draw the fit, a new x-variable is defined over an interval (e.g., 0 to 7 in steps of 0.1) and passed to `polyval`, which takes the coefficients and produces the line over all those points [01:44]. The workflow is always the same: `polyfit` first to get coefficients, then `polyval` to produce the curve [02:12]. Plotting shows the blue data and the magenta best least-squares line fit [02:26]. More complex fits require only increasing the degree — degree 2 gives a parabola ax²+bx+c, reusing the same defined x-points with `polyval` on the new coefficients [02:53].

### Computing Least-Squares (RMS) Error [03:39-05:13]
The next lecture is previewed as a method that automatically selects the best model fit [03:39]. Before that, the lecture shows how to compute the root-mean-square error [04:00]. Using `polyval`, the parabolic fit is evaluated at the actual data x-values so it can be compared against the data at each point [04:14]. The calculation is simple: take the difference between the fit and the data, square it, sum it all up, and take the square root — that is the least-squares fit error [04:47]. This is useful because `polyfit` typically returns only the coefficients, so computing the fit error is a straightforward post-processing step [05:00].

### High-Degree Polynomial Through All Points and the Wiggle Problem [05:13-07:07]
A polynomial fit that goes through every data point is then demonstrated [05:13]. Here the degree N is set to the length of the X vector minus one (because counting starts at zero in Python) [05:26], so `polyfit` produces an N-degree polynomial passing through all the points, evaluated with `polyval` [05:37]. The least-squares error is zero because the curve sits on every data point [06:09], but "polynomial wiggle" appears at the edges [06:29]. Comparing this to the line and parabola, the parabola is judged the better fit; the high-degree polynomial looks fine in the middle but is a very bad fit at the edges [06:38]. This over-fitting behavior is something to be aware of when raising the polynomial degree [06:54].

### Interpolation with interp1d [07:07-08:37]
Instead of fitting a model, one can interpolate directly between data points [07:07]. `interp1d` takes the XY data and produces an interpolation [07:18]. By default it connects the dots — between any two points it draws a line — and this can be made explicit with `kind='linear'` [07:38]. Other options are `nearest`, which takes the value of the nearest data point and produces a stair-step structure [07:58], and `cubic`, which creates a spline [08:05]. Plotting the parabolic fit against nearest-neighbor (stair-step) and linear (connect-the-dots) interpolation shows the visual difference between the methods [08:15].

### Splines [08:37-09:24]
Splines can also be called directly: you bring in a spline, give it the XY data points, and it creates a spline [08:37]. A spline is a cubic whose first and second derivatives are smooth, equivalent to `interp1d` with the cubic option [08:47]. Plotting shows the blue data and the black spline fit, which is very smooth and a much nicer fit than a polynomial through the data because it does not have the polynomial wiggle issue [09:06].

### Nonlinear Fitting with Optimization (Gaussian, fmin) [09:24-12:45]
More sophisticated fitting, such as fitting a Gaussian to data, produces a nonlinear system of equations where parameters A and B must be determined [09:24]. Python's optimization routines are used to minimize the least-squares error [09:42]; the algorithm guesses A and B and walks downhill using something like gradient descent — more likely a Nelder-Mead style algorithm — to find the parameters [09:59]. First a Gaussian function is defined, and a fit function is given a guess; without a guess these iterative algorithms typically start from zeros [10:15]. The data (XY values) is loaded, and the function returns the root-mean-square error to be minimized, where the guess has two components: the amplitude A and the parameter B [10:34]. The `fmin` command calls the function to fit with an initial guess of one and one, iterates on A and B, and returns the values that minimize the error [11:16]. Because it is a nonlinear system there is no guarantee against multiple or local minima, and results depend heavily on the guess — so it helps to be a reasonable guesser, plot the data and the guess, and let the routine return the coefficients [11:40]. The result shows the blue data and the magenta least-squares Gaussian fit produced by nonlinear curve fitting with the iterative `fmin` command [12:00]. The lecture closes by noting these curve-fitting options are all built into Python, simple to execute, and give a first interpretable model that can extrapolate or interpolate on data [12:24].
