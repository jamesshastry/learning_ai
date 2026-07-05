---
type: Lecture Notes
title: "Gaussian Elimination for Solving Ax = b"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "08"
video: https://youtube.com/watch?v=61TyDdeBOQo
tags: [gaussian-elimination, linear-systems, augmented-matrix, pivoting, upper-triangular, back-substitution, operation-count, row-operations]
timestamp: 2026-07-05T00:00:00Z
---

# Gaussian Elimination for Solving Ax = b

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=61TyDdeBOQo)

## TL;DR
Solving the linear system `Ax = b` is one of the most common operations in scientific computing and machine learning, and Gaussian elimination is the standard algorithm for doing it. The method forms an augmented matrix, walks down the diagonal pivots using legal row additions and subtractions to zero out everything below each pivot (producing upper-triangular form), and then recovers the unknowns with back-substitution. The lecture emphasizes the algorithm's cost: elimination is order n³ (three loops plus pivot checks) while back-substitution is order n², which matters enormously at large scale.

## Key Takeaways
- `Ax = b` is the compact linear-algebra form of a system of equations and is the workhorse computation across scientific computing and machine learning; most codes ultimately reduce to solving it.
- Small systems can be solved with the junior-high substitution trick (solve one equation for a variable, plug into the others), but this does not scale to large systems (thousands, millions, or billions of unknowns).
- Gaussian elimination begins by forming the augmented matrix `[A | b]`, combining the coefficient matrix with the right-hand side separated by a bar.
- The goal is to reach upper-triangular form by picking pivots down the diagonal and eliminating every entry below each pivot to zero.
- Rows represent equations, so adding, subtracting, and scaling rows (with coefficients) are all legal manipulations that produce equivalent new equations.
- If a pivot is zero, you must swap in another row, which requires an `if` statement inside the algorithm.
- Elimination costs order n³ (loops over pivots, rows, and columns plus pivot checks); back-substitution costs order n².
- Once in upper-triangular form, back-substitution solves for the last unknown first, then works upward substituting known values.

## Detailed Notes

### Motivation: Why Ax = b Matters [00:10-02:47]
The lecture introduces Gaussian elimination as a standard solution technique for `Ax = b`, noting that in practice people don't use it at scale because faster methods exist; the focus here is the algorithm and building tools from it [00:16]. Solving `Ax = b` is one of the most common computational operations in scientific computing, machine learning, and beyond [00:36]. To ground the idea, a 2×2 system is shown — `2x + y = 3` and `x − 2y = 1` — solved by the substitution trick learned in junior high: solve the second equation for `x = 2y + 1`, plug into the first to get `4y + 2 + y = 3`, so `5y = 1` and `y = 1/5`, then back-substitute to find `x = 7/5` [01:01]. Substitution works for small systems but becomes impractical for large-scale systems (even billion-by-billion), so the entire goal of scientific computing is to automate solving `Ax = b` at massive scale with fast computational methods [02:18].

### Setting Up the System and the Augmented Matrix [02:49-04:28]
The algorithm considers `Ax = b` with, for example, a 3×3 matrix `A` and a right-hand side `b` of three rows by one column, representing three equations in three unknowns (the `x` values to solve for) [02:56]. Linear algebra lets us write a whole system of equations compactly as `Ax = b` [03:20]. Eventually the systems solved take this same form but grow very large — thousand by thousand, ten thousand by ten thousand, or even billions — and fast solution techniques are covered later in the course [03:31]. Practically, the first step is to form the augmented matrix: place `A` and `b` together with a bar between them, so the left side is the coefficient matrix and the right side is `b` [04:10].

### Choosing Pivots and Eliminating Below Them [04:28-06:47]
The aim is to put the augmented matrix into upper-triangular form by making all the entries below the diagonal zero [04:33]. This is done by picking a pivot, starting at the top-left and walking down the diagonal (e.g., 1, then 2, then 9), eliminating all values below each pivot to zero [04:44]. This is equivalent to manipulating the three equations and unknowns [05:03]. Labeling the first, second, and third rows as equations, it is legal mathematics to add and subtract equations from one another, possibly with a coefficient in front, to create new equations with zeros in the desired positions [05:23]. Concretely, to zero the entries beneath the first pivot, form a new second row by subtracting the first equation from the second, and a new third row by subtracting the first equation from the third; the leading entries cancel to zero, giving three new equations with the same unknowns but zeros beneath the first pivot [05:57].

### Reaching Upper-Triangular Form [06:47-07:44]
With zeros under the first pivot, attention moves to the second and third equations to zero the entry beneath the second pivot [06:50]. The new third row has a 2 in the relevant position, so dividing that entire row by 2 (a legal move applied to both sides) turns the 2 into a 1, the 8 into a 4, and leaves the augmented entry as it should be [07:00]. Then subtracting the second row from the third row finally produces upper-triangular form [07:30].

### Back-Substitution [07:44-08:13]
Once in upper-triangular form, the solution is recovered by back-substitution [07:44]. The third equation reads `1·X3 = 2`, so `X3 = 2` immediately [07:52]. Knowing `X3`, move up to the second equation, which involves `X2` and `X3`, and solve for `X2`; then move up again to solve for `X1` [08:03]. Solving from the bottom equation upward is the essence of back-substitution.

### Operation Count of Elimination [08:13-09:56]
The real goal is to understand the algorithm and its computational cost [08:13]. Elimination requires moving down all the pivots — there are n pivots — and for each pivot eliminating all the rows below it while going across every column [08:22]. Because you move down n diagonals over n rows and n columns, the operation count is order n³ [08:49]. This can be very expensive for large matrices: a billion-by-billion matrix implies on the order of a billion cubed operations [09:03]. Implementing it requires three loops — one down the pivots, one across the rows, one across the columns — plus two `if` statements [09:17]. One `if` handles the linear-algebra rule that if a pivot is zero you must trade that row for another row, so the algorithm must always check whether the pivot is zero and swap if needed [09:33].

### Operation Count of Back-Substitution and Summary [09:56-12:31]
After reaching upper-triangular form, only back-substitution remains [09:56]. Rewriting the rows as equations, `X3 = 2` from the third equation; substituting into the second equation gives values that move to the other side (e.g., yielding a −8) so that `X2` can be found, and then `X1` [10:15]. The cost of back-substitution comes from going through each of the n equations and, for each, walking through the n variables, giving roughly order n² [10:45]. This uses two loops (over rows and over columns) and is actually a bit less than n² because early in the algorithm not all rows must be traversed, but n² is the ballpark [11:13]. The lecture closes by stressing that in most scientific computing the bulk of computational cost — and what makes codes slow — is solving `Ax = b`, so being mindful of cost at large scale matters, motivating the faster solution methods introduced next [11:56].
