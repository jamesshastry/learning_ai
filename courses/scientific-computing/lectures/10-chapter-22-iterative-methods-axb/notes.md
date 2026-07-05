---
type: Lecture Notes
title: "Iterative Methods for Solving Ax = b: Jacobi and Gauss-Seidel"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "10"
video: https://youtube.com/watch?v=RgmbmnOBXEY
tags: [iterative-methods, jacobi, gauss-seidel, ax-equals-b, convergence, diagonal-dominance, fixed-point, large-scale-systems]
timestamp: 2026-07-05T00:00:00Z
---

# Iterative Methods for Solving Ax = b: Jacobi and Gauss-Seidel

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=RgmbmnOBXEY)

## TL;DR
Beyond Gaussian elimination and LU decomposition, `Ax = b` can be solved with iterative methods that exploit what computers do best: looping. By solving each equation for one variable and repeatedly feeding guesses back into the right-hand side (the Jacobi scheme), the iteration can converge to a fixed point that is the exact solution. Convergence is guaranteed only under strict diagonal dominance, and Gauss-Seidel — which immediately reuses newly updated values — roughly halves the number of iterations, making these methods especially valuable for large-scale physics-based systems.

## Key Takeaways
- Iteration is something computers excel at (just a `for` loop), and it can be exploited to solve `Ax = b` — a powerful third method alongside Gaussian elimination and LU decomposition, used to accelerate very large-scale problems.
- The Jacobi scheme is built by solving equation one for x, equation two for y, equation three for z, then repeatedly plugging current guesses `(x_k, y_k, z_k)` into the right-hand sides to produce new values `(x_{k+1}, y_{k+1}, z_{k+1})`.
- The solution is the fixed point of the iteration: you iterate until successive values shrink below a tolerance (e.g., 10⁻⁶); in the example the scheme reaches full numerical precision (2, 4, 3) in about 19 iterations from a guess of (1, 2, 2).
- Iteration schemes can diverge as easily as converge — simply flipping the first and third equations of the same system caused the solutions to blow up to infinity, showing the same system can give an unstable method.
- Strict diagonal dominance guarantees convergence: for every row, the absolute value of the diagonal term must be strictly greater than the sum of the absolute values of the other terms in that row.
- If a matrix is not diagonally dominant, you can try to swap rows to make it so; if you cannot achieve strict diagonal dominance, the method has no convergence guarantee and should be avoided.
- Gauss-Seidel accelerates Jacobi by immediately using each freshly computed value (e.g., using `x_{k+1}` when updating y) since it is a better approximation than the old value — cutting the example from ~19 iterations to about 10.
- For large-scale systems with heavy diagonal structure (e.g., physics-based models), iterative techniques can beat the O(n²) cost of LU decomposition, which is why they are widely used.

## Detailed Notes

### Iteration as a New Way to Solve Ax = b [00:08-01:03]
The lecture introduces iterative methods as another way to solve `Ax = b` that is typically not taught in linear algebra courses [00:08]. Iteration is one of the things computers are exceptionally good at — putting things in a loop and progressing forward, like a `for` loop [00:16]. This can be exploited for `Ax = b`, giving a powerful new method used quite a bit for solving large-scale systems and commonly to accelerate very large-scale `Ax = b` problems [00:37]. The focus is not on the solution itself but on the algorithmic aspects of how the system is solved [00:53].

### Building the Jacobi Iteration Scheme [01:03-02:45]
Starting from a 3×3 system (three equations, three unknowns), the usual approaches are Gaussian elimination (the most expensive) or an LU decomposition to make it faster [01:08]. Instead, an iteration scheme is created: from the first equation solve for x, from the second solve for y, and from the third solve for z [01:26]. To solve for x, the y and z terms move to the other side and the equation is divided by four; solving for y divides by eight; solving for z divides by five [01:39]. This alone makes no real progress [01:54]. The iteration is then made by starting with a guess for x, y, z and throwing it into the right-hand sides — the `x_k, y_k, z_k` values produce new `k+1` values, which then produce `k+2`, and so forth [02:03]. Initial values are guessed and the process just iterates to see what happens [02:40].

### Convergence to a Fixed Point [02:45-04:07]
This iteration is called a Jacobi scheme: take the current values, multiply (the matrix A is determined by the scheme) to get a new value of `x_{k+1}` [02:47]. The key question is whether it converges — whether `x_k` and `x_{k+1}` shrink below some tolerance such as 10⁻⁶ [03:11]. This is looking for a fixed point of the iteration scheme, which is the solution to `Ax = b` [03:22]. In the example, starting from an initial guess of (1, 2, 2), by the 15th iteration the solution is accurate to six or seven decimal places, and by 19 iterations it reaches the exact answer to numerical precision: (2, 4, 3) [03:31]. Just setting up an iteration and starting it converges to the solution — an amazing result — and the real question that follows is how fast a solution can be obtained [03:53].

### Implementing the Iteration in Python [04:07-05:56]
The architecture is simple to set up [04:07]. First a NumPy array of zeros is made for x, y, and z as the initial guess; in many algorithms requiring a guess, the default when none is provided is (0, 0, 0) [04:22]. A `for` loop implements the iteration, producing new values of x, y, z by evaluating the same solved equations, then appending the new values to the old ones and repeating [04:44]. The loop runs up to 100 times unless it exits earlier [05:11]. A break condition compares the new and old x values: if their difference is less than 10⁻⁵, the loop breaks once x converges [05:19]. In practice the loop is exited by about iteration 15 because the solution is already found, so 100 iterations are never needed [05:38].

### Divergence: The Same System Made Unstable [05:56-07:44]
Redoing the derivation, the same three equations are used but with the first and last equations flipped — the third equation becomes first and vice versa [05:58]. This is a legitimate move that does not change the solution [06:24]. A new iteration procedure is built (first equation solves for x, second for y, third for z), giving a scheme that differs from before but should have the same solution [06:34]. However, when iterated, the solutions now go to infinity [06:53]. Iteration schemes can converge, but they can also diverge — and this one clearly diverges and blows up [07:07]. That makes it a horrible method: you cannot solve `Ax = b` with something that blows up, since what you want is a stable method [07:17]. Only the first and third equations were switched, yet it no longer works while the original arrangement did [07:35].

### Strict Diagonal Dominance and Guaranteed Convergence [07:44-09:15]
The concept explaining this behavior is strict diagonal dominance, which guarantees the iteration procedure converges [07:44]. For each row, take the diagonal term and its absolute value; that absolute value must be strictly bigger than the sum of the absolute values of all the other terms in that row — bigger than, not greater than or equal to [08:03]. Going row by row and confirming each diagonal exceeds the rest of its row establishes strict diagonal dominance, which guarantees the algorithm converges [08:21].

### Checking the Two Arrangements [09:15-10:20]
Applying the test to the original (converging) arrangement: the first diagonal is four, bigger than the sum of the other two terms (two); the second diagonal is eight, bigger than five; the third diagonal is five, bigger than three — so the system is strictly diagonally dominant, which is why it converged after 15 iterations [08:42]. After flipping the first and last rows, the diagonal becomes two (not bigger than six), eight (bigger than five), and one (not bigger than five), so it is not strictly diagonally dominant [09:15]. This raises the question: if you have a matrix A, can you rearrange it to be strictly diagonally dominant? If so, you can switch rows around, use the algorithm, and it is guaranteed to converge [09:37]. If you cannot arrange it and lack strict diagonal dominance, you do not want to use this method — it is not guaranteed to blow up, but there is no guarantee it converges, and you should not use algorithms lacking guarantees even for something as simple as `Ax = b` [10:01].

### Gauss-Seidel: Accelerating Convergence [10:20-13:23]
To make convergence faster, Gauss-Seidel is introduced as a fourth way to solve `Ax = b` (after Gaussian elimination, LU, and Jacobi iterations) [10:20]. The Jacobi procedure is modified: the first equation updates x, but instead of using the old `x_k` in the second equation, `x_{k+1}` is presumably a better approximation to x — if converging to the solution, `x_{k+1}` is better than `x_k`, so it is used immediately [10:45]. The improved value is used right away, giving `y_{k+1}`, and the third equation uses the new improved values of both x and y immediately [11:16]. This is Gauss-Seidel, and it accelerates convergence: whereas Jacobi took about 19 iterations to reach numerical precision, Gauss-Seidel takes only about half that (10), solving `Ax = b` in half the time — and computational speed matters a great deal [11:24]. Overall these methods highlight different approaches to `Ax = b`; for very large-scale systems some iteration techniques beat the O(n²) cost of LU decomposition, which is why people like them — especially for large-scale, physics-based models with lots of diagonal structure, where iteration can be a big improvement in speed [12:01].
