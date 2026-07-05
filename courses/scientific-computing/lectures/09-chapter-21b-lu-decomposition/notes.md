---
type: Lecture Notes
title: "LU Decomposition for Fast ax=b Solves in Python"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "09"
video: https://youtube.com/watch?v=1fshg18KWVQ
tags: [lu-decomposition, factorization, forward-substitution, back-substitution, gaussian-elimination, computational-cost, permutation-matrix, scipy]
timestamp: 2026-07-05T00:00:00Z
---

# LU Decomposition for Fast ax=b Solves in Python

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=1fshg18KWVQ)

## TL;DR
LU decomposition is a classic method for accelerating repeated solutions of `ax = b`: it factors a matrix `a` into a lower-triangular `L` and an upper-triangular `U` so that solving reduces to a forward substitution followed by a back substitution. This drops the per-solve cost from order n-cubed (Gaussian elimination) to order n-squared, which is a massive speedup for large matrices. You still pay the order n-cubed cost once to build the factorization, but every subsequent solve with a new right-hand side `b` is cheap. In Python, `scipy.linalg.lu` returns `P`, `L`, and `U`, and `solve_triangular` performs the two triangular solves.

## Key Takeaways
- LU decomposition speeds up repeated `ax = b` solves where `a` is large and fixed but `b` changes; many linear-algebra solvers use LU under the hood.
- The core idea: factor `a` into `L * U`, where `L` is lower triangular and `U` is upper triangular.
- Once you have `L` and `U`, solving `ax = b` becomes: solve `Ly = b` by forward substitution, then `Ux = y` by back substitution — each an order n-squared operation.
- This reduces per-solve cost from order n-cubed to two order n-squared operations; for a million-by-million matrix that is roughly a million times faster.
- Building the LU factorization itself still costs order n-cubed, but you pay that only once and reuse it for every new right-hand side `b`.
- LU is built with the same structure as Gaussian elimination, but you track the elimination multipliers in `L`; the elimination pattern must stay consistent throughout the process.
- A zero pivot requires row swaps, recorded in a permutation matrix `P` so that `PA = LU`; the same `P` must be applied to `b` before solving.
- In Python, `scipy.linalg.lu` gives `P, L, U`, and `solve_triangular` must be told the matrix is triangular or it defaults to a full order n-cubed solve.

## Detailed Notes

### Why LU Decomposition: The Speed Motivation [00:07-01:02]
LU decomposition is introduced as a classic method for accelerating solutions to `a = b`, specifically the case where a matrix `a` is quite large and you must solve `ax = b` over and over with different `b` vectors [00:07]. In that situation LU reduces the computational cost from order n-cubed down to order n-squared, and we want to exploit that speed advantage whenever possible [00:27]. Many algorithms for solving the linear-algebra task `ax = b` actually use LU underneath the hood [00:38]. The lecture is framed as part of the data-driven modeling and scientific computation lecture series [00:52].

### The Core Idea: Factoring a into L times U [01:02-03:00]
The idea behind LU decomposition is simple: take a matrix `a` — full in general — and decompose it into a product `L * U`, where `L` is lower triangular and `U` is upper triangular [01:02]. The immediate question is why you would want to do this, and the answer is all about operation count [01:22]. Given `A = LU`, the equation `ax = b` can be rewritten by defining `Ux = y`, which gives `Ly = b` [01:37]. Because `L` is in lower-triangular form, solving `Ly = b` requires only forward substitution — an order n-squared operation [01:54]. Once you have `y`, you solve for `x` using `Ux = y`; since `U` is upper triangular, that requires only back substitution, also order n-squared [02:12]. So with the decomposition in hand, solving `ax = b` reduces to a forward substitution followed by a backward substitution, each order n-squared [02:40].

### The Cost Advantage at Scale [03:00-04:18]
Once you have `L` and `U`, you solve `ax = b` in two order n-squared operations, versus Gaussian elimination which requires order n-cubed [03:00]. If `n` is large — for example a million-by-million matrix — this makes the solve roughly a million times faster, because you are doing two order n-squared operations instead of order n-cubed [03:15]. The whole goal here is speed [03:38]. A key point in modern computing is that scientific computing is not just about getting the right answer, but getting it as fast as possible; solving problems slowly is against the ethic of what computation is trying to do [03:43]. LU decomposition is one of the steps toward solving `ax = b` as fast as possible [04:06].

### Reviewing Gaussian Elimination [04:18-05:35]
To perform the LU decomposition, the lecture first quickly revisits Gaussian elimination, because LU follows a very similar structure [04:18]. In Gaussian elimination you form an augmented matrix, find a pivot, and try to zero out everything below the pivot so that the matrix is put into upper-triangular form [04:37]. Concretely you might subtract equation two from one and three from one to get a new system, then take the third equation, divide by two, and subtract it from the first to reach the reduced form [04:56]. This process, covered more slowly in the previous lecture, drives the matrix into upper-triangular form so that all that remains is back substitution [05:19]. The result looks a lot like the `U` matrix, but it cost order n-cubed to obtain [05:30].

### Performing the LU Decomposition [05:35-08:39]
LU sets up the same Gaussian-elimination structure but starts by writing the matrix `a` multiplied by one (the identity), so you have an identity `m1` in front that you will modify [05:35]. You proceed as in Gaussian elimination on `a`: pick the pivot (the four) and try to make entries below it zero [06:12]. To eliminate the entries, you multiply the first equation by the needed factors — for example negative one-half so that four times negative one-half is minus two, and one-quarter so that one-quarter times four is one — then subtract [06:41]. Those factors of minus one-half and one-quarter, which were used to create zeros, get recorded in the former identity matrix, becoming the entries of `L` [07:02]. Moving to the next diagonal (the -2.5), you again find the factor (negative one-half) needed to eliminate below it and record it [07:34]. The result gives you `L` in lower-triangular form and `U` in upper-triangular form [08:05]. The main rule: the elimination pattern must be consistent throughout — you cannot switch which equations you subtract partway through [08:14]. With consistency maintained, solving `ax = b` is just forward substitute then backward substitute, two order n-squared operations [08:39].

### Amortizing the One-Time n-cubed Cost [08:39-09:33]
The cost to obtain the LU factorization in the first place is order n-cubed, so you do not escape paying that price — but you only pay it once [08:53]. Once you have the LU decomposition of a matrix `a`, any number of different right-hand sides `b` can be solved in order n-squared time [09:05]. This becomes important compared to running Gaussian elimination every single time, especially for very large-scale matrices [09:20].

### Zero Pivots and the Permutation Matrix [09:33-11:01]
An issue to handle is pivoting: when a zero pivot appears you must trade (swap) rows to proceed [09:33]. In Gaussian elimination the augmented matrix includes `b`, so swapping rows also swaps `b` automatically [10:04]. But in LU you decompose `a` by itself, so if you swap rows of `a` you must separately tell `b` about it [10:11]. This is handled by a permutation matrix `P` that records the row swaps — for example a `P` that switches the first two rows [10:20]. The decomposition is actually performed on the permuted matrix `PA`, giving `PA = LU` [10:43].

### Solving ax=b in Python with scipy [11:01-15:02]
For a plain solve in Python, given matrices `a` and `b`, you call `np.linalg.solve(a, b)`, which costs order n-cubed since nothing special was done [11:01]. To use LU, import `lu` and `solve_triangular` from `scipy.linalg` [11:36]. First run `lu(a)`, which returns three matrices `P`, `L`, and `U` [11:52]. You can inspect `P`: if it is the identity, no rows were switched; otherwise the new right-hand side is `PB = P * b`, permuting the rows of `b` to match [12:03]. Then solve in two steps: `y = solve_triangular(L, b)` for forward substitution, and `x = solve_triangular(U, y)` for back substitution [12:30]. Crucially, `solve_triangular` must be told the matrix is triangular; otherwise it does a full solve costing order n-cubed, whereas telling it guarantees order n-squared [12:46]. Unlike MATLAB, which automatically checks for triangular form, Python requires you to be explicit [13:32]. You run the `lu` command only once for a given matrix, and from then on solve any new `b` in order n-squared, saving substantial computational time for large systems — which matters because `ax = b` is the most common operation in numerical computing [14:12].
