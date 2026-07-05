---
type: Lecture Notes
title: "Fast Poisson Solvers with the FFT"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "46"
video: https://youtube.com/watch?v=3Zm3w6t8l5E
tags: [fast-poisson-solver, fft, fourier-transform, poisson-equation, derivative-property, stream-function, vorticity, spectral-methods]
timestamp: 2026-07-05T00:00:00Z
---

# Fast Poisson Solvers with the FFT

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=3Zm3w6t8l5E)

## TL;DR
Solving Ax = b directly is order n-cubed, and even an LU decomposition leaves you at order n-squared, which becomes intractable for very large matrices. The fast Fourier transform (FFT) solves certain problems — especially the Poisson equation — in n·log(n) time, a massive speedup. The key is the derivative property of the Fourier transform: differentiation in physical space becomes simple multiplication by i·k in the Fourier domain, turning differential equations into algebra that can be inverted back out.

## Key Takeaways
- Direct solution of Ax = b is order n-cubed and even LU decomposition is order n-squared, so both become computationally intractable as the matrix size n grows large.
- The FFT-based fast Poisson solver runs in n·log(n) time, making it the fastest guaranteed way to solve these systems at scale — you should use it whenever you can.
- The Fourier transform pair maps a function into the Fourier domain (multiplying by e^(-ikx) and integrating) and back out (with e^(+ikx)); there are several non-unique definitions differing by factors of 2π between the physics and engineering literature.
- The derivative property is the crucial tool: the Fourier transform of f'(x) equals i·k times the Fourier transform of f, and the nth derivative pulls out (i·k)^n.
- A differential equation with a second derivative becomes k-squared times y-hat in the Fourier domain (since i² = −1), reducing an ODE to pure algebra that you solve for y-hat and then invert.
- The Poisson equation for the stream function and vorticity has two derivatives in x and two in y; taking the Fourier transform in both x and y turns it into an algebraic expression divided by −(kx² + ky²).
- The full architecture is: transform the vorticity field in x and y, divide by −(kx² + ky²), then inverse-transform back — solving the Poisson equation in n·log(n) time because it costs n·log(n) to get in and n·log(n) to get out.

## Detailed Notes

### The Cost Problem: Why We Need Fast Solvers [00:06-01:26]
The lecture continues the theme of solving Ax = b as fast as possible, now focusing on fast Poisson solvers that leverage the fast Fourier transform (FFT) [00:06]. The core issue with large Ax = b problems is that direct solution is order n-cubed in computational speed, which becomes computationally intractable as n grows large for very large matrices [00:23]. The fastest solvers on the market use the FFT, which solves these problems in n·log(n) time — a massive computational savings, and it is faster than almost anything else you can do [00:36]. The other technique for circumventing the order n-cubed cost is iteration schemes discussed previously [00:57]. Even an LU decomposition of the matrix is still order n-squared, which remains prohibitively large; the goal is to get below the order n-squared mark, and the FFT's n·log(n) is a massive improvement [01:08].

### The Poisson Equation and the Fourier Transform Pair [01:27-02:28]
The problem at hand is the Poisson equation for the stream function related to the vorticity, which requires taking two derivatives in x and two in y [01:29]. To attack this with the Fourier transform, the transform pair is defined: taking a function of x, multiplying by e^(−ikx) with a 2π factor puts you in the Fourier domain, and coming back uses e^(+ikx) with opposite sign, integrating to return [01:46]. There are different definitions of the Fourier transform — some use a single 1/(2π) factor rather than splitting it — and the physics and engineering literature often define it in slightly different ways, so the definition is not unique, but it is a valid transform pair to work with [02:04].

### The Derivative Property [02:28-04:21]
One of the most important properties of the Fourier transform, beyond its n·log(n) speed, is the derivative property [02:30]. Taking the Fourier transform of f'(x) (denoted by the hat) and substituting into the integral definition, then applying integration by parts — one of the most useful tools from integral calculus — while assuming the function decays to zero at plus or minus infinity, yields the result [02:43]. The Fourier transform of the derivative equals i·k times the Fourier transform of the function [03:36]. This is a powerful relationship: to differentiate, you just multiply by i·k, and doing it repeatedly means the nth derivative pulls out (i·k)^n [03:51]. So to take, say, a fifth derivative, you put the function in the Fourier domain, multiply by (i·k)^5, and pull it back — n·log(n) in, n·log(n) out, with just a multiplication in between [04:04].

### Worked Example: Solving an ODE via Fourier Transform [04:21-05:38]
As one more example, a differential equation with two derivatives (a second derivative), an a²y term, and some forcing is solved using the Fourier transform [04:31]. Putting it in the Fourier domain, the second derivative becomes (i·k)², and since i² = −1 this is −k² [04:46]. The equation then becomes pure algebra: solve for y-hat to get the expression, then invert with the inverse Fourier transform to recover the solution [04:58]. This follows the usual theme of solving differential equations — plug in an exponential-type solution, turn the ODE into algebra, then come back — except here the Fourier transform does away with the derivatives, replacing them with multiplication by i·k [05:14].

### Solving the 2D Poisson Equation [05:38-07:23]
For the Poisson equation, which has two derivatives in x and two in y, the solution requires a Fourier transform in x followed by a Fourier transform in y [05:46]. Taking the Fourier transform in x (denoted by the hat) of the second x-derivative pops out (i·kx)² = −kx²; since x and y are independent, the y-derivatives pass straight through [05:58]. Then taking the Fourier transform in y (denoted by the tilde) of the y-derivative pulls out (i·ky)² = −ky², leaving algebra to solve [06:26]. The Poisson equation is now an algebraic expression: take the vorticity field, Fourier transform it in x and y, divide by −(kx² + ky²), and take the inverse Fourier transform [06:48]. You go into the Fourier domain, do some multiplications, come back out, and you have solved the Poisson equation with two x-derivatives and two y-derivatives in n·log(n) time [07:06].

### The Fast Poisson Solver Architecture [07:23-08:25]
This is the basic architecture for solving the streamline (stream function) from the vorticity using a fast Poisson solver [07:23]. The fast Poisson solver usually refers to the FFT because it is essentially the fastest guaranteed way to solve Ax = b at scale [07:36]. Anytime you can use a fast Poisson solver, you do, because it is the fastest way to solve these problems in general [07:47].
