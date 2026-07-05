---
type: Lecture Notes
title: "Curve Fitting and Least-Squares Regression"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "19"
video: https://youtube.com/watch?v=gK60CFJ5g6s
tags: [curve-fitting, least-squares, regression, error-metrics, rms-error, polynomial-fit, data-linearization, gradient-descent]
timestamp: 2026-07-05T00:00:00Z
---

# Curve Fitting and Least-Squares Regression

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=gK60CFJ5g6s)

## TL;DR
Curve fitting finds a simple, interpretable representation of a collection of data points so we can understand trends and perform interpolation or extrapolation. The standard approach is least-squares fitting, which chooses a curve (e.g., a line) and finds the coefficients that minimize a chosen error metric — most commonly the root-mean-square (L2) error. For polynomials this reduces to directly solving a linear system of equations, while more complex forms like exponentials produce nonlinear systems that require tricks (data transformation/linearization) or optimization methods like gradient descent.

## Key Takeaways
- Curve fitting gives a simple, interpretable representation of data that enables interpolation, extrapolation, and understanding of trends; you first pick a curve, then find its best fit.
- Least-squares fitting selects coefficients by minimizing the sum of squared errors between the fit curve and the actual data points.
- Multiple error metrics exist — maximum (L-infinity) error, average (L1) error, and root-mean-square (L2) error; if none is specified, most people assume root-mean-square.
- The RMS/L2 error comes from the Pythagorean theorem and the L2 norm (length of the error vector); squaring makes it very sensitive to large distances, so outliers strongly distort the fit.
- The L1 norm (average error) promotes robustness because errors are not squared, making it better for data with outliers — so always plot your data first to choose an appropriate metric.
- For polynomial fits, minimizing the error (take derivatives with respect to each coefficient, set to zero) yields a linear system (2x2 for a line, 3x3 for a quadratic, etc.) that is a direct solve — no optimization needed, and it's already hard-coded into Python, Excel, and MATLAB.
- Nonlinear forms like exponentials produce nonlinear systems of equations that may have no solution or multiple solutions; a coordinate transformation (e.g., taking the log of the data) can linearize the problem back into a simple line fit.
- Machine learning is essentially a very fancy, large-scale nonlinear curve fit — the same concepts (define an error, pick a function, optimize the parameters) apply, just at a bigger scale.

## Detailed Notes

### Why Curve Fitting Matters [00:08-01:12]
The lecture introduces curve fitting as an important exercise when looking at data or trends in data [00:11]. The goal is a simple representation of a collection of points that gives interpretability and the ability to do extrapolation or interpolation [00:23]. A diversity of methods exists, and the most standard is least-squares fitting, which picks a curve to fit the data and then finds the best fit to that curve by minimizing the least-square error between the chosen curve and the data [00:49].

### Setting Up the Line Fit and the Error [01:12-02:22]
Starting from a collection of XY points — collected from sensors or generated numerically — the aim is a simple representation of the trends [01:14]. The simplest choice is a line fit, and the question becomes how to pick the coefficients: `a`, the slope, and `b`, the offset where the line crosses the Y-axis at zero [01:55]. These should be chosen in a principled manner that minimizes some error, framed as an optimization problem [02:09]. Because the best-fit curve does not pass exactly through the data, every missed point contributes an error, and we want to minimize that error according to some metric [02:36].

### Error Metrics: Maximum, Average, and Root-Mean-Square [02:52-04:50]
There are many metrics for deciding which error to minimize [03:00]. The maximum error (L-infinity) minimizes the largest error across all the data [03:13]. The average error collects and minimizes the sum of all errors across the data [03:30]. The root-mean-square error takes the difference in the data, squares it, sums it, and then takes the square root — a very commonly used metric for error assessment, used in machine learning training and assumed by default when no error is specified [03:39]. RMS is related directly to the Pythagorean theorem: it is the length of a vector (square of the sums, square-rooted), coming from the L2 norm, minimizing the length of the error vector [04:12]. There is no moral high ground for any single metric; it is simply common practice, and other errors could be more appropriate depending on the problem [04:34].

### Robustness, Outliers, and the L1 Norm [04:50-07:32]
Each metric has advantages and disadvantages, illustrated with data containing one outlier [04:53]. Fitting with the E-infinity (maximum) norm moves the curve away from all the other points because of the outlier — typically not a good fit [05:21]. The solid line shows least-squares (L2) error and the dotted line the E1 error; the E1 error does better here partly because of the outlier [05:59]. The L1 norm often promotes robustness because the L2 error squares the distance before minimizing, giving large distances a big impact, whereas the L1 norm (just the distance, not squared) is less pronounced [06:12]. For robust statistics or robust curve fitting you might promote the L1 norm (average error), but if the data has no outliers, a least-squares fit is perfectly fine — all three error curves would look almost identical without the one bad point [06:41]. The practical advice: always plot your data first to detect issues and pick the appropriate metric [07:20].

### Deriving the Least-Squares Solution for Polynomials [07:32-11:30]
To perform a least-squares fit, we minimize the square of the distance between the prediction `f(xk)` and the actual data `y(k)`, minimizing the sum of all those squares [07:54]. Substituting the line function `a*xk + b`, we do not know `a` and `b`, but we minimize the error sum [08:15]. To minimize, take the derivative with respect to `a` and with respect to `b` and set each equal to zero to find the minimum [08:33]. It must be a minimum (not maximum) because the error can grow without bound as the curve moves away from the data [08:52]. Differentiating and setting to zero produces formulas that rearrange into a 2x2 system of equations, which is directly solved for `a` and `b` [09:30]. This is so simple it is built into Excel for line, quadratic, or any polynomial fit: a quadratic (second order) gives a 2x2 system... a cubic gives a 3x3, etc., with the data forming the matrix and right-hand side [09:45]. It is a direct solve — no optimization, just solving a linear system [10:23]. The same process extends to a parabolic fit (find `a`, `b`, `c` via a 3x3 system); all polynomial systems are already hard-coded into Python, Excel, and MATLAB, so you don't have to work them out, though you should know how to derive them [10:34].

### Nonlinear Fits and Data Linearization [11:37-15:07]
Polynomials are somewhat limiting; more complicated forms like an exponential (a growth curve) may be needed [11:37]. Fitting `c*e^(a*xk)` using the same architecture — define the error, plug in the function, minimize the sum of squares — breaks down because taking derivatives with respect to `a` and `c` yields a 2x2 nonlinear system of equations rather than a linear one [12:24]. Nonlinear systems are problematic: you don't know whether a solution exists or whether multiple solutions exist, and you are left doing something like a gradient descent algorithm to solve it [13:00]. However, there are tricks: instead of fitting the exponential directly, transform the data via a coordinate transformation from little x, y to big X, Y, where big X equals little x but big Y is the log of Y, and coefficient `b` becomes log `c` [13:34]. Taking the log of Y makes the function a line, so the fit becomes a line fit in the new variables — the data has been linearized [14:14]. You then perform an ordinary line fit (2x2 system for A and B) in the new coordinate system and transform back to recover `a` and `c` [14:48].

### Generalizing to Complex Functions and Connection to Machine Learning [15:07-18:34]
If you can find a linearizing trick, you can use very simple techniques like polynomial fitting and least-squares regression — a direct solve with no optimization — on more complex data sets [15:10]. More broadly, when fitting a general function `f` parameterized by coefficients `c1` to `cm`, you follow the same procedure: define the error as a function of the coefficients, plug in the function, square the mismatch to the data, sum the squares, and minimize [15:31]. Taking the derivative with respect to each coefficient and setting to zero produces a large nonlinear system of equations, solved with gradient-based methods and other algorithms available in Python [16:23]. The basic idea of all curve fitting: define an error (typically root-mean-square if unspecified), pick the function, and let optimization give the parameter values [16:57]. Polynomial fitting can be worked out exactly, but nonlinear fitting often requires building an optimization tool [17:28]. This directly foreshadows neural networks, which perform nonlinear curve fitting using gradient descent (or more sophisticated ideas) to find a very large set of parameters — machine learning is essentially a very fancy curve fit, with the same concepts applied at a much bigger scale [17:44].
