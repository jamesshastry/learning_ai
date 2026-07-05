---
type: Lecture Notes
title: "Polynomial Fits and Splines for Interpolation"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "20"
video: https://youtube.com/watch?v=_8zC104Poo8
tags: [polynomial-interpolation, splines, cubic-splines, lagrange-polynomials, interpolation, overfitting, curve-fitting]
timestamp: 2026-07-05T00:00:00Z
---

# Polynomial Fits and Splines for Interpolation

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=_8zC104Poo8)

## TL;DR
This lecture broadens curve fitting from approximate least-squares fits (line, quadratic) to interpolation methods that pass exactly through every data point. Two techniques are presented: polynomial fitting — including the efficient Lagrange polynomial construction that avoids solving a linear system — and cubic splines, which fit smooth piecewise cubics between points while enforcing continuity of the function and its first two derivatives. Splines are emphasized as the more robust choice because polynomial fits suffer from "polynomial wiggle" at the ends of the data.

## Key Takeaways
- Unlike the previous lecture's line/quadratic fits (which only approximate the trend), polynomial fitting and splines aim to build a curve that passes exactly through every data point, giving richer interpolation and extrapolation.
- A common use case is interpolating between sampled measurements — e.g., estimating the temperature at 1:37 when weather was only recorded on the hour.
- For n+1 data points (counting from zero), an Nth-degree polynomial can pass through all of them; solving directly for its coefficients means setting up and solving an (n+1)×(n+1) linear system.
- Solving that system directly is computationally expensive — roughly an N×N solve costing order N-cubed operations — and requires arranging all the data into the framework.
- Lagrange polynomials avoid any linear solve: they are constructed by design from indicator-function coefficients that equal one at their own data point and zero at all others, so the polynomial automatically passes through every point.
- A cubic spline fits a separate cubic (four unknown coefficients: constant, linear, quadratic, cubic) in each interval between consecutive points, and is easy to differentiate.
- Spline constraints — passing through both endpoints of each interval plus continuity of the first and second derivatives at interior points — give 4n−2 equations for 4n unknowns; two extra conditions (often setting the second derivative to zero at the two end points) close the system.
- In a side-by-side fit, the least-squares line captures the trend but misses the points, the spline gives a smooth curve through the data, and the polynomial fit passes through the points but develops problematic "polynomial wiggle" at the ends.

## Detailed Notes

### Broadening from Approximation to Interpolation [00:08-01:53]
The lecture opens by extending earlier fitting procedures: previously, data was fit with a line or quadratic that captured the general trend but did not have to pass through the data points [00:13]. The new goal is to build a curve that actually goes through every single data point — true interpolation rather than a rough approximation [00:26]. Two techniques address this: polynomial fitting and splines, both powerful for visualizing data, with splines highlighted as especially important because they have far fewer problems than polynomial fits [00:46]. The payoff is a model that provides interpolation and extrapolation values [01:10]: the motivating example is weather collected at the top of every hour (1:00, 2:00, 3:00) when the temperature is needed at 1:37, a time with no recorded data point [01:16]. While a line or quadratic fit could estimate this, polynomial fitting and splines can give a richer fit and more accuracy in interpolation and extrapolation [01:37].

### Polynomial Fitting via a Linear System [01:53-03:32]
Starting from n points of two-dimensional data, the aim is to define a polynomial that goes through all of them [01:56]. Because counting begins at zero, there are n+1 points, so an Nth-degree polynomial can pass through all of them [02:21]. The coefficients to determine are a_n, a_{n-1}, ..., a_0 [02:33]. They are found by substituting each data point into the polynomial: each point yields one equation, giving n+1 equations for n+1 unknowns [02:40]. This requires solving an (n+1)×(n+1) system — morally an N×N solve [03:02]. However, this is not the best approach computationally: for many points, an N×N solve is expensive at order N-cubed operations, and it also requires arranging all the data and setting up the framework [03:14].

### Lagrange Polynomials and Indicator Functions [03:27-07:57]
A much more efficient method, figured out long ago, uses Lagrange polynomials, which are a simple and intuitive construct [03:30]. Consider two data points and fit a line through them; the line can be written so that at x_0 one term becomes zero and the value is y_0, and at x_1 the ratios cancel to give y_1 [03:44]. This same line can instead be built by construction as a Lagrange polynomial, whose coefficients are designed to be one at one point and zero at the other [04:32]. These coefficients act as indicator functions — always either one or zero [05:03]. No N×N solve is needed; the polynomial is constructed by design to pass through the desired points [05:12]. Generically the fit is a sum of each y-value times a Lagrange coefficient function L_{n,k}(x), where L_{1,0} is one at x_0 and zero at x_1, and L_{1,1} is one at x_1 and zero at x_0 [05:23]. For n points the coefficient becomes more complicated but keeps the same structure: L_{n,k} is one when at x_k and zero at every other point, so as k walks through the points the term is always one or zero, and at the k-th point it returns y_k while all other terms vanish [06:34]. The result: no computation required — the polynomial is constructed by design to pass through all points, unlike the initial method that required solving an N×N system [07:38].

### Cubic Splines and Their Constraints [07:57-10:20]
Constructing a single polynomial through all points has problems, so a more common approach is a spline — a smoothing function, typically a cubic spline [08:05]. Each spline piece is active only between x_k and x_{k+1}, placing a cubic function between consecutive points [08:15]. This introduces four unknowns per interval — the constant, linear, quadratic, and cubic coefficients — but yields a nice cubic representation that is easy to differentiate [08:34]. The constraints are: the spline must go through both data points at the ends of its interval [08:56]; and the first and second derivatives must be continuous, creating a beautifully smooth structure [09:15]. Counting the equations gives 4n−2 (fitting the solution, the derivatives, and the second derivatives at interior points) for 4n unknowns [09:28]. Two extra constraints are therefore imposed, often on the second derivative at the two end points of the spline — for example, setting the second derivative to zero at the end points — which yields 4n equations for 4n unknowns [09:54].

### Comparing Fits and Polynomial Wiggle [10:20-11:53]
The actual fitting is shown with the data as dots [10:23]. A least-squares line fit does not pass through the data but captures the general trend [10:33]. The spline, shown as the dotted line, is a very nice smooth representation through the data [10:44]. The polynomial fit appears as a wiggly line: it looks fine in the middle, but at the ends it develops "polynomial wiggle," which can be problematic whenever a polynomial fit is used [10:50]. These are the main curve-fitting options; the polynomial and spline both go through the data (or at least were compared against a line fit) and are helpful in practice [11:09]. The lecture closes by stressing that the spline is a very powerful tool for smoothing and should be used in particular cases [11:23].
