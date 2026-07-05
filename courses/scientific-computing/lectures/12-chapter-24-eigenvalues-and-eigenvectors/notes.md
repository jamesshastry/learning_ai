---
type: Lecture Notes
title: "Eigenvalues and Eigenvectors: Characterizing Matrices"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "12"
video: https://youtube.com/watch?v=ks3xQmgn7BQ
tags: [eigenvalues, eigenvectors, characteristic-equation, determinant, diagonalization, matrix-exponentiation, solvability, fredholm-alternative]
timestamp: 2026-07-05T00:00:00Z
---

# Eigenvalues and Eigenvectors: Characterizing Matrices

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=ks3xQmgn7BQ)

## TL;DR
Eigenvalues and eigenvectors are special scalar-vector pairs that, in a sense, fully characterize a matrix: for the eigenvector directions, multiplying by the matrix only stretches or compresses the vector (by the eigenvalue Lambda) without changing its direction. This lecture derives the eigenvalue problem `(A - Lambda I) x = 0`, solves it by forcing the determinant to zero to obtain a characteristic (quadratic) equation, and works a 2×2 example. It then packages the results into the diagonalization form `A S = S Lambda`, shows how this makes matrix exponentiation cheap, and closes with the solvability condition for `A x = b` via the Fredholm alternative.

## Key Takeaways
- The eigenvalue problem asks for special vectors X where `A X = Lambda X`: multiplication by A keeps X pointing in the same direction and only scales it by Lambda (stretch if Lambda is large, compress if small).
- Eigenvalues govern the time behavior of linear differential equations `dy/dt = A y`: positive real means exponential growth, negative real means exponential decay, and complex-conjugate pairs produce oscillations (via `e^{i...}` = cosines and sines).
- Rewriting `A X = Lambda X` as `(A - Lambda I) X = 0` reduces eigen-finding to choosing Lambda so the matrix is singular — the trivial solution X = 0 is avoided only when the determinant is zero.
- Setting `det(A - Lambda I) = 0` yields the characteristic equation (a quadratic for a 2×2), whose roots are the eigenvalues; in the worked example they are Lambda = 2 and Lambda = 4.
- For each eigenvalue, substituting back gives a redundant (underdetermined) system, so the eigenvector direction is determined up to scale — e.g., direction (3, 1) for Lambda = 2 and (1, 1) for Lambda = 4.
- All eigenvectors and eigenvalues collect into `A S = S Lambda`, where S's columns are the eigenvectors and the diagonal of Lambda holds the eigenvalues (diagonalization).
- Diagonalization makes matrix powers cheap: `A^m = S Lambda^m S^{-1}`, and raising the diagonal Lambda to the m-th power is trivial — just each diagonal element to the m-th power.
- In Python you can control how eigenvalues/eigenvectors are sorted and returned (by largest/smallest magnitude, algebraic value, or real part), which is important when pre-sorting results.
- Solving `A x = b` is only possible when b lies in the range of A; the Fredholm alternative states b must be orthogonal to the null space of the adjoint of A.

## Detailed Notes

### The Eigenvalue Problem and Its Meaning [00:08-01:44]
Eigenvalues and eigenvectors are introduced as a pair of key concepts that, in some sense, fully characterize a matrix — knowing them tells you most of the important properties of any given matrix [00:22]. The eigenvalue problem is: for a matrix A and vector X, there are very special vectors X such that `A X` returns `Lambda X`, i.e., X times a parameter Lambda [00:41]. The effect on X is purely a stretch or compression depending on Lambda — if Lambda is 100 the vector becomes 100 times bigger, if Lambda is 0.1 it becomes much shorter [01:02]. Crucially, the X direction does not change: multiplication by A, which normally sends a vector into a new direction, keeps this vector along the same direction X [01:15]. These special directions are the eigenvector directions, and the amount of compression or stretching is the eigenvalue [01:36].

### Application to Differential Equations [01:44-03:35]
Eigenvalues and eigenvectors show up almost everywhere across the physical and engineering sciences [01:44]. As an example, consider the first-order linear differential equation `dy/dt = A y`; looking for solutions of the exponential form `Y = X e^{Lambda t}` and taking the time derivative reduces the problem to an eigenvalue problem yielding eigenvectors and eigenvalues [02:02]. The eigenvalues tell you how the system behaves in time: real and positive gives exponential growth, real and negative gives exponential decay, and complex-conjugate pairs give `e^{i...}` = cosines and sines, i.e., oscillations [02:36]. Because the system is linear, the full solution is a linear superposition of the different eigenvectors and their eigenvalues [03:25].

### Deriving (A - Lambda I) x = 0 [03:35-05:37]
To compute these, rewrite `A X = Lambda X` by inserting the identity (`A X = Lambda I X`) and moving terms to one side, giving `(A - Lambda I) X = 0` [03:41]. Two options follow: if `det(A - Lambda I)` is not zero, the matrix has an inverse, and inverting gives `X = inverse · 0 = 0` — the trivial solution, which is not of interest [04:16]. To get nonzero solutions we deliberately force the determinant to zero, making the matrix singular and non-invertible [05:02]. This is contrary to the usual advice to avoid a zero determinant; here we go directly after it, and we force it by choosing Lambda, which is the eigenvalue [05:19].

### Worked 2×2 Example: Characteristic Equation [05:37-06:57]
For a specific 2×2 matrix A, form `(A - Lambda I) X = 0` and write it out [05:37]. Again, if the determinant is not zero the only solution is X = 0, but if the determinant is zero the matrix can't be inverted and other consequences arise, so we require the determinant to be zero [05:58]. Taking the determinant produces a quadratic equation for Lambda [06:21]. In this case it is already in factored form, giving two eigenvalues: Lambda = 2 or Lambda = 4 [06:32]. Picking either makes the determinant of the matrix zero, so the matrix can't be inverted and the solution need not be zero [06:42].

### Finding the Eigenvectors [06:57-09:19]
To find the eigenvectors, substitute each eigenvalue back into `(A - Lambda I) X = 0` [06:57]. For Lambda = 2, what looks like two equations in two unknowns turns out to be the same equation (`-1·X1 + 3·X2 = 0`) — a redundant, underdetermined system — so nonzero X1 and X2 satisfying that relationship form a solution, giving the eigenvector direction (3, 1) [07:12]. Doing the same for Lambda = 4 again yields two identical equations, effectively one equation in two unknowns (`-X1 + X2 = 0`), giving the eigenvector (1, 1) [07:59]. Each eigenvalue is thus associated with an eigenvector. In coding you can decide how Python sorts and returns the eigenvalues and eigenvectors — by largest or smallest magnitude, largest or smallest algebraic value, or largest or smallest real part — which lets you pre-sort them simply by asking Python to do it [08:37].

### Diagonalization: A S = S Lambda [09:19-10:23]
The collection of all eigenvalues and eigenvectors can be packaged into matrices [09:19]. The matrix S has the eigenvectors as its columns (eigenvector 1 through eigenvector n for an n×n matrix A), and the capital-Lambda matrix is diagonal, holding the eigenvalues Lambda 1 through Lambda n on its diagonal [09:24]. This gives the elegant shorthand `A S = S Lambda`, where the columns of S are the eigenvectors and the diagonal of Lambda are the associated eigenvalues [09:41]. This is one of the handier formulas used all the time [10:15].

### Cheap Matrix Exponentiation via Eigen-Decomposition [10:23-12:13]
One use is computing high powers of large matrices, which is otherwise expensive and often arises from time-stepping algorithms for differential equations [10:23]. Inverting the diagonalization formula gives `A = S Lambda S^{-1}` (multiply `A S = S Lambda` on the right by `S^{-1}`) [10:51]. Then `A^2` telescopes because `S^{-1} S = 1`, collapsing to `S Lambda^2 S^{-1}`, and in general `A^m = S Lambda^m S^{-1}` [11:11]. Computing `Lambda^m` is trivial since Lambda is diagonal — just raise each diagonal element (a scalar) to the m-th power [11:45]. This makes repeated matrix exponentiation or multiplication a very cheap computation [11:54].

### Solvability of A x = b and the Fredholm Alternative [12:13-15:16]
The lecture closes with solvability: when can `A x = b` be solved? [12:36] Normally one only worries when `det(A)` is not zero, but more fundamentally the matrix A has a range, and b must lie in the range of A — b cannot be outside it, or A can't access b [12:58]. This is formalized by the Fredholm alternative, which considers the associated problem `adjoint(A) · Y = 0`, i.e., Y in the null space of the adjoint [13:22]. Dotting the null-space vector Y with `A x` and using the definition of the adjoint moves A from operating on X to operating on Y [13:59]. Since `A x = b` and `adjoint(A) Y = 0`, substituting gives the solvability condition `Y · b = 0`: the null space of the adjoint must be orthogonal to b [14:34]. So `A x = b` cannot be solved for any b — only for b orthogonal to the null space of the adjoint [14:57]. Eigenvalues and eigenvectors are among the most important concepts in linear algebra and recur throughout the scientific computing curriculum [15:16].
