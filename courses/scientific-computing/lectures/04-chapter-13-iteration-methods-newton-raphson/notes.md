---
type: Lecture Notes
title: "Iteration Methods and the Newton-Raphson Root-Finding Scheme"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "04"
video: https://youtube.com/watch?v=MUPN3ltC4yQ
tags: [iteration, newton-raphson, root-finding, fixed-point, convergence, numerical-methods, python]
timestamp: 2026-07-05T00:00:00Z
---

# Iteration Methods and the Newton-Raphson Root-Finding Scheme

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=MUPN3ltC4yQ)

## TL;DR
Iteration is one of the most foundational operations in scientific computing: a computer repeatedly applies a function to march toward a solution, structured around a for-loop. This lecture introduces the generic iteration structure, the idea of fixed points and the ways iterations converge or diverge, and then derives the classic Newton-Raphson method for finding roots of a function. Newton-Raphson uses the tangent (derivative) at the current guess to produce the next guess, and on the example `f(x) = e^x - tan(x)` it converges in just four iterations versus 13 for bisection.

## Key Takeaways
- Iteration is what a computer is best at; it underpins root-finding, linear algebra (`Ax = b`), differential-equation time-stepping, machine learning, and most scientific computing.
- The generic iteration structure is `P_{k+1} = G(P_k)`: feed a value (scalar, vector, or matrix) into a function G to get the next value, starting from an initial guess and repeating via a for-loop.
- A fixed point is where the input equals the output (`G(P) = P`, on the line `y = x`); convergence to a fixed point is often the goal of the computation and the solution being sought.
- Iterations exhibit four behaviors: monotone convergence, oscillatory convergence, monotone divergence, and oscillatory divergence; fixed points can be stable or unstable, and an `if` guard on large values helps detect divergence.
- Newton-Raphson finds roots (`f(x) = 0`) by starting from a single guess and following the tangent line at the current point down to the zero line, unlike bisection which requires bracketing left and right points first.
- The update rule is `x_{n+1} = x_n - f(x_n) / f'(x_n)`, derived by setting the slope (rise over run) equal to the derivative at the point.
- Newton-Raphson is guaranteed to converge only if you start "sufficiently close," but the theorem never quantifies that distance, making it of limited practical value; in practice a reasonable guess usually works.
- Implementation is only a few lines of Python: guess, loop, apply the update formula, and break when the function value is below a tolerance (e.g., `10^-5`); values can be overwritten each step or accumulated with `np.append`.

## Detailed Notes

### Why Iteration Matters [00:08-02:11]
Iteration methods are among the most foundational things in computing, and iterating toward a solution is what a computer is actually best at [00:14]. As the course advances into data-driven modeling and scientific computation, many techniques are foundationally built on iteration schemes [00:33]. Iteration is structured on a for-loop: you set up a `for` and perform an iteration-type structure within it [01:19]. The class of problems it solves is broad: root solving `f(x) = 0` (the target for Newton-Raphson) [00:31], the common linear-algebra problem `Ax = b` [01:37], and differential equations, where stepping the solution forward in time is fundamentally an iteration scheme [01:40]. Ultimately you are training your computer to iterate for you to reach a solution [02:05].

### The Generic Iteration Structure [02:11-03:14]
The generic structure uses a function G that takes a value `P` indexed by `k` and produces `P_{k+1}` [02:15]. The input `P_k` can be a scalar, a vector, or a matrix [02:29]; passing it through G yields an updated value, the `k+1` value [02:39]. Concretely you take an initial value `P_0` to generate `P_1`, use `P_1` to generate `P_2`, `P_2` to generate `P_3`, and so on [02:66]. You simply plug in values, and the natural way to implement this is a for-loop [03:09].

### Fixed Points [03:14-04:24]
An interesting property of iteration schemes is looking for fixed points, which relate directly to root finding [03:16]. A fixed point occurs when you plug in a value and the same value comes out: put in `P_k`, pass through G, and get back exactly what you started with [03:81]. In many computing cases convergence to a fixed point is the goal of the computation and is the solution being sought [03:87]. Graphically, for a function `G(x)` drawn as a curve, the fixed point is where input equals output, lying on the line `y = x` [03:97]; for a given curve this may happen at only one point, and that is what we search for [04:20].

### Convergence and Divergence Behaviors [04:24-07:18]
Four functions illustrate the behaviors iterations can exhibit [04:35]. In monotone convergence, starting from `P_0` you read the output as `P_1` off the `y = x` line, then `P_2`, and the values march steadily toward the fixed point [04:41]. In oscillatory convergence, the iterates walk around the curve, getting closer and closer to the fixed point but not monotonically [05:28]. Iterations can also diverge, which is usually undesirable; here a good `if` statement helps: if the value gets very large you are probably diverging [06:03]. In the divergent case, even though a fixed point exists it is unstable, meaning the scheme moves away from it whenever you get near [06:19]. Divergence, like convergence, can be either monotone or oscillatory [06:60]. Understanding when these behaviors happen matters because we need to know whether a scheme will converge or diverge and under what conditions [07:00].

### Newton-Raphson: Setup and Derivation [07:18-11:05]
Newton-Raphson is the classic and most commonly used root-finding scheme, looking for the zeros (roots) of a function `f(x)` [07:44]. Unlike bisection (from the last lecture), which requires first identifying a left and right bracketing point, Newton-Raphson just starts with a guess and iterates toward the solution [08:15]. From a current point `x_n`, you take off along the tangent at that point, which carries you to `x_{n+1}`, where you evaluate the function again [08:44]. The derivation sets the slope (rise over run) equal to the derivative at the point: the rise is `0 - f(x_n)` and the run is `x_{n+1} - x_n` [09:26]. Solving for `x_{n+1}` gives the Newton-Raphson scheme: `x_{n+1} = x_n - f(x_n) / f'(x_n)` [10:22]. It is guaranteed to converge if you are sufficiently close, but the theorem never defines "sufficiently close" (it could mean within `10^-16` or within a billion), so in practice it is not a very useful theorem [10:48].

### Worked Example and Python Implementation [11:05-14:57]
The method is executed on the same transcendental function used with bisection: `f(x) = e^x - tan(x)`, with derivative `f'(x) = e^x - sec^2(x)` [11:14]. The Python code is short: start with a guess of `-4`, loop `for j in range(1, 100)`, and set `x` using the update formula (current point minus function value over derivative value) [12:02]. If the function value is less than `10^-5` (close to zero), break out of the loop [12:98]. One version overwrites the previous value each step; another uses `np.append` to build an array keeping all iterates, starting from `-4` and adding each new value [13:09]. Running it, from the guess of `-4` the iteration marches in and reaches within `10^-6` after only four iterations [14:329]. This is very fast and simple: four iterations for Newton-Raphson versus 13 for bisection in the previous lecture [14:341]. The `-4` guess was not obviously "sufficiently close," but it worked [14:33].

### Takeaway on the Role of Iteration [14:57-15:52]
The lecture sets up iteration schemes as playing a huge role in how we manipulate and solve problems in both machine learning and traditional scientific computing [15:04]. Iteration is the foundational piece that will dictate many of the algorithms executed in practice for solving scientific problems [15:22]. The code is available on the course GitHub page to clone and use, and Newton-Raphson stands as one of the oldest and most important root-finding methods in practice [15:33].
