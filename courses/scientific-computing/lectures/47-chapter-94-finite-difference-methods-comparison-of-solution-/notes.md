---
type: Lecture Notes
title: "Solving Ax = b: FFT, Sparse Matrices, and Iterative Solvers"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "47"
video: https://youtube.com/watch?v=0i3IBMzrvFE
tags: [fft, fft-shift, sparse-matrices, iterative-solvers, gmres, spectral-derivatives, poisson-equation, computational-cost]
timestamp: 2026-07-05T00:00:00Z
---

# Solving Ax = b: FFT, Sparse Matrices, and Iterative Solvers

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=0i3IBMzrvFE)

## TL;DR
Discretizing PDEs like the Poisson equation for the stream function produces a large `Ax = b` system whose matrix A is enormous but almost entirely zeros. This lecture compares three practical strategies for solving such systems efficiently: computing derivatives with the FFT (fast and highly accurate on periodic domains), representing the differentiation matrix in sparse-diagonal form to shrink the memory footprint, and using built-in iterative solvers (GMRES, BiCGSTAB) to beat the order-N-squared cost of direct methods. The overarching theme is that the scientist's job is to be the "manager" of the algorithm and the data.

## Key Takeaways
- Discretizing the Poisson equation for the stream function generates a large `Ax = b` system where A is very sparse (mostly zeros), so exploiting that sparsity in memory and solve time is essential.
- The FFT runs in N log N time and turns a problem of size N into two of size N/2, then N/4, and so on down to N one-by-one problems, glued back together by a butterfly algorithm.
- Because of the butterfly reordering, FFT output lives in a shifted wave-number frame (0 to N/2, then -N/2 back to 0); `fftshift` undoes this for viewing, but the shift is deliberately left in place to save computational time.
- Derivatives are trivial in the Fourier domain: the nth derivative is just multiplication by (ik)^n followed by an inverse FFT — the fastest and one of the most accurate ways to differentiate when you have periodic boundary conditions.
- A wave-number scaling factor of 2π/L is required because the FFT assumes a 2π-periodic domain while your problem lives on a domain of size L.
- A dense n×n matrix needs order n² storage, but a differentiation matrix with only nine nonzero diagonals needs only 9·n; `scipy.sparse` (e.g. `spdiags`) stores only the nonzero diagonals.
- Iterative solvers GMRES and BiCGSTAB from `scipy` sparse linear algebra solve `Ax = b` in essentially one line and aim to beat the order-N-squared cost of direct (LU) decomposition.
- Iterative solvers accept many options — tolerance, iteration count, preconditioners, and an initial guess `x0`; supplying the current stream function as the guess (rather than defaulting to zeros) drastically cuts iterations when time stepping.

## Detailed Notes

### Motivation: Sparse Ax = b From Discretized PDEs [00:06-01:14]
The lecture connects back to solving `Ax = b`, which has arisen repeatedly in the context of the stream-function/vorticity formulation. The Poisson equation, once discretized, generates a large `Ax = b` system, and the goal is to explore the practical implications of implementing this numerically. Three ideas will be compared: solving with the FFT, solving more rapidly with iterative schemes, and representing the matrix A — which is largely zeros and very sparse — compactly to reduce the memory footprint. These are not exotic edge cases but issues you confront immediately when solving any realistic problem.

### The FFT and the Butterfly Algorithm [01:14-03:22]
Starting with the Fourier transform, a simple example defines a domain of size 20 with 128 points. Because the boundary conditions are periodic, the domain is defined with n+1 points but the last point is removed — it is identical to the first, so you never solve for the same point twice. A Gaussian function is then transformed with `np.fft.fft`, and the inverse is `ifft`. The FFT uses a butterfly algorithm that intermixes points, turning a problem of size N into two of size N/2, then four of N/4, eight of N/8, and so on down to N problems of size one, which is the source of the N log N speed.

### FFT Shift and the Shifted Wave-Number Frame [03:22-05:25]
The FFT of a Gaussian should be a Gaussian, but the raw output does not look like one — it shows edges with large oscillations, a direct consequence of the butterfly algorithm. `fftshift` brings the data back to the expected representation, and taking the absolute value (the FFT multiplies every other entry by -1) recovers the expected Gaussian. The key lesson is that Fourier-domain data is not laid out the way you would naturally structure it: wave numbers are shifted. The transform does not shift back automatically because that would cost computational time, and the whole point is maximum speed. The scientist's "number one job is to be the manager of your algorithm" — understanding what built-in routines like the FFT are doing to your data so you are not caught out.

### Computing Derivatives With the FFT [05:25-09:13]
One of the most important FFT results, beyond N log N speed, is the derivative relationship: the nth derivative is obtained by multiplying by (ik)^n in the Fourier domain and inverse transforming. A code example defines a domain, takes out the duplicate last point, and defines hyperbolic secant and tangent functions whose analytic derivatives are known for comparison. After FFT-ing the function into the Fourier domain, first, second, and third derivatives are just `ik·ût`, `-k²·ût` (written as `k²`), and `(ik)³·ût`, each followed by an inverse FFT back to real space. Defining k requires the 2π/L scaling factor because the FFT assumes a 2π-periodic domain while the algorithm works on a domain of size L; the wave numbers themselves are ordered in the shifted frame (0 to N/2, then -N/2 back to 0). Comparison plots show the approximate derivatives (lines) landing on the exact solutions (dots) with high accuracy — this is about the fastest and most accurate way to differentiate given periodic boundary conditions.

### Sparse Matrix Representation [09:13-10:37]
The second issue is representing a matrix that is mostly zeros. A dense n×n matrix requires order n² storage, but the differentiation matrix has only nine diagonals that matter, so only 9·n entries need to be kept. A top view of the matrix shows nonzero elements as white against a mostly zero background. Scientific computing has long exploited that most differentiation matrices are massively sparse, and an entire framework exists to represent these data matrices compactly, keeping only the nonzero components in memory.

### Building a Sparse Diagonal Matrix With spdiags [10:37-14:04]
Using `from scipy.sparse import spdiags`, a small illustrative example takes five points in x and five in y, giving a 25×25 matrix. The matrix consists of diagonals that are mostly ones with occasional zeros; its exact structure comes directly from the discretization in x and y with periodic boundary conditions (covered in the first lecture of the series). You build vectors that are mostly ones with occasional zeros, lay them into the nine diagonals, and tell `spdiags` which matrices go on which diagonal positions (0 is the main diagonal, +1 above, -1 below), along with the matrix size. The main diagonal holds -4s, with the E3 and E2 matrices one above and one below. This builds a sparse diagonal matrix with nine entries and is "the entire solution technique" for `∇²ψ = ω` — knowing how to build the matrix is the hard part; solving from there is easy.

### Iterative Solvers: GMRES and BiCGSTAB [14:04-16:56]
The final topic is higher-end iterative solvers, many built directly into `scipy`, used everywhere in large-scale computing to solve `Ax = b` quickly. Two common ones are introduced: GMRES and BiCGSTAB, called from the sparse linear algebra package and capable of using sparse matrix representations. Usage is essentially one line — `x = gmres(A, b)` — and the goal is to beat order N² (LU decomposition is the N² baseline you must beat, and N² is a lot to pay). The FFT at N log N is preferred when boundary conditions allow it, but when they are not amenable to the FFT you reach for iterative solvers instead. These algorithms expose many flags: accuracy/tolerance, number of iterations, preconditioning matrices, and the initial guess vector. Always supply `x0` — when time stepping, the future solution is only a small change from the current one, so passing the current stream function as the guess (instead of the default zeros) sharply reduces iterations. The lecture closes by stressing that FFTs, sparse representations, and iterative schemes to beat the N² bottleneck are generic, everyday considerations for any serious PDE solver.
