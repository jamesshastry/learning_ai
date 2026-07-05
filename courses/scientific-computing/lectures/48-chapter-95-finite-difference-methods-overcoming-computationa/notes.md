---
type: Lecture Notes
title: "Overcoming Computational Difficulties in Finite Difference Solvers"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "48"
video: https://youtube.com/watch?v=WVbDYg0hza8
tags: [poisson-equation, singular-matrix, condition-number, periodic-boundary-conditions, fft-solver, derivative-matrices, well-posedness]
timestamp: 2026-07-05T00:00:00Z
---

# Overcoming Computational Difficulties in Finite Difference Solvers

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=WVbDYg0hza8)

## TL;DR
Getting a solution is not enough — a professional must solve it accurately and fast, avoiding naive approaches that cost order n-cubed. This lecture shows how discretizing the Poisson equation with periodic (or no-flux) boundary conditions produces a singular matrix A with determinant zero, meaning an infinite number of solutions, and how a one-line fix (changing a single diagonal entry to pin down the arbitrary constant) makes the system solvable. The same divide-by-zero pathology appears in the FFT-based fast Poisson solver at the zero wave number, fixed by adding a tiny perturbation. It closes by introducing derivative matrices (A, B, C) that turn derivatives in x and y into simple matrix multiplies.

## Key Takeaways
- Your job is not just to get the solution but to get it as accurately and as fast as possible; naively solving Ax = b at order n-cubed on real problems is a way to get fired.
- Adding a constant C to a solution of the Poisson equation with periodic boundaries gives another valid solution, because two derivatives erase C and C cancels on both periodic boundaries — so there are infinitely many solutions.
- An infinite number of solutions means the matrix A has determinant zero; a zero determinant means either no solution or infinitely many, and you cannot reliably solve Ax = b in that state.
- A simple fix is to change one diagonal entry (e.g., the corner -4 becomes 0, 3, or 10) — this pins down a specific constant C, makes the determinant nonzero, and better-conditions the matrix.
- Check for this problem by computing the condition number (`cond(A)`); a huge value like 10^15 or 10^16 signals a determinant that is effectively zero.
- The FFT fast Poisson solver has the same defect: at kx = 0 and ky = 0 you divide by zero; the fix is to replace the zero wave number with a small value like 10^-6, which is perturbatively negligible against a time-stepping tolerance around 10^-6.
- Derivative matrices B (derivative in x) and C (derivative in y) — alongside the A matrix (two derivatives in x and y) — reduce spatial derivatives to matrix multiplies; getting these ABC matrices exactly right is entirely the coder's responsibility, or the solution is just wrong.

## Detailed Notes

### Why Computational Tractability Matters [00:06-01:02]
This is the last set of lectures on the computational difficulties faced when moving to real problems [00:06]. It is not enough to get the solution — the job is to get it most accurately and as fast as possible [00:18]. Using generic methods, you often end up solving Ax = b at order n-cubed, and doing that professionally is a way to get fired [00:24]; you must solve it in a smart, computationally tractable way [00:34]. Even not-very-complex PDE systems always have issues that must be anticipated ahead of time so they do not sneak up and cause problems [00:51].

### The Poisson Equation with Periodic Boundaries [01:02-02:25]
The shallow water wave equations are a good example because, though they seem simple and produce nice dynamics, problems arise immediately once you dive into the solution technique [01:12]. The setup is the Poisson equation with periodic boundary conditions [01:29]. If f0 is a solution, then f0 plus a constant C is asked to be tested as a new solution [01:48]. Plugging it in, the two derivatives erase the constant C, so C has no impact on the solution [02:05]; C also has no impact on the periodic boundary conditions because it appears on both sides [02:14]. The consequence is that there is an infinite number of solutions [02:21].

### Infinite Solutions Mean a Zero Determinant [02:25-03:33]
Discretizing del-squared into a large Ax = b system, an infinite number of solutions means the determinant of matrix A is zero [02:38]. The one thing to watch for in linear algebra when solving Ax = b is to make sure the determinant is not zero [02:45]; a zero determinant means either no solution or an infinite number [02:56]. The same problem occurs with no-flux boundary conditions [03:06], giving two scenarios with infinitely many solutions [03:10]. Trying to solve Ax = b computationally for something whose determinant is zero is a terrible idea, and if you are not paying attention you will attempt it anyway without realizing the scenario [03:16].

### The One-Line Fix: Pinning the Constant [03:33-05:16]
The fix is to make the determinant nonzero [03:40]. Because there is an arbitrary constant that must be pinned down [03:57], one easy approach is to change a single diagonal entry: if the first diagonal is supposed to be -4, change it to 0, 3, 10, or anything other than -4 [04:05]. Changing one equation of the system turns matrix A from determinant-zero into determinant-nonzero, making it much better conditioned so Ax = b can be solved [04:15]. Placed in the corner of the domain, this pins down a specific constant C [04:33]. These are pro-level tips you need and must be aware of [04:53]. The easiest way to check is to compute the condition number with `cond(A)`; if it is big, like 10^15 or 10^16, the determinant is basically zero and you need a fix [04:59].

### Why Pinning the Constant Is Harmless [05:16-05:59]
The trick pins the arbitrary constant to one specific value [05:19]. This may feel uncomfortable, but when solving for the stream function with vorticity, the stream function (sigh) is never alone — it always appears as a derivative, sigh of x or sigh of y [05:27]. Taking a derivative makes the additional constant disappear, so pinning it does not affect the solution at all, precisely because only the derivatives of sigh show up in those equations [05:42].

### The Same Problem in the FFT Fast Poisson Solver [05:59-08:05]
The same issue appears if you use an FFT [05:59]; the matrix still has determinant zero [06:03]. In the fast Poisson solver, Fourier transforming in x and y yields a factor of minus kx-squared minus ky-squared, which is divided through to represent the free stream function in the Fourier domain, and all that remains is to invert it [06:13]. The problem arises when kx and ky are zero: you get a divide-by-zero [06:35]. The divide-by-zero in the FFT is the exact equivalent of the determinant-zero problem in Ax = b [06:41]. The fix mirrors the matrix case: instead of leaving the zero wave number (kx0 or ky0) at zero, set it to something small like 10^-6 [07:19]. This added perturbation removes the divide-by-zero, is perturbatively close, and — since it only shows up as roughly 10^-12 while time-stepping tolerances are around 10^-6 — makes no practical impact, while determining the constant C and making the problem well-posed [07:34].

### Derivative Matrices A, B, and C [08:38-11:15]
The final topic is derivative matrices [08:40]. The earlier A matrix took two derivatives in x and y, but the stream-function/vorticity pairings also need first derivatives in x and y [08:45]. A first derivative in x uses a simple second-order difference formula, organized into notation at the mn position, which becomes a system of equations that reduces to a matrix multiply — this is the B matrix, which takes a derivative in x [08:58]. Similarly, a C matrix produces the y derivative as a matrix multiply [09:43]. The B matrix is n-squared by n-squared, and constructing it (like building the A matrix) is left as homework [10:07]. The C matrix, a single derivative in y, looks different from B [10:36]. Once these matrices are built, computing something like the Poisson bracket between derivatives is just matrix multiplies across [10:41]. If you mess up anything in the ABC matrices, the solutions are simply wrong, so building accurate ABC matrices is entirely the coder's responsibility [10:52].

### Engage Fully Before Computing [11:15-12:26]
With all matrices set up, the next step is time stepping [11:15]. These are practical tips, but each must be handled carefully and thoughtfully — you cannot blindly solve the equations [11:27]. When solving the stream function with periodic boundaries, you must understand that an infinite number of solutions will break the numerical code unless handled [11:42]. You cannot check your brain at the door: engage fully, understand what must be taken care of before computing, because once the algorithm is right it runs very fast, but everything has to be right [11:54]. These are lessons in overcoming the computational difficulties faced in all kinds of problems, and it is your job to understand how to address them [12:11].
