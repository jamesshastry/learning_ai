---
type: Lecture Notes
title: "The SVD in Broader Context: Eigendecompositions, Ax=b, and Low-Rank Approximation"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "78"
video: https://youtube.com/watch?v=tpwTypzXaMY
tags: [svd, eigendecomposition, diagonalization, low-rank-approximation, singular-values, frobenius-norm, ax-equals-b, matrix-rank]
timestamp: 2026-07-05T00:00:00Z
---

# The SVD in Broader Context: Eigendecompositions, Ax=b, and Low-Rank Approximation

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=tpwTypzXaMY)

## TL;DR
The singular value decomposition (SVD) is arguably the most important and practical matrix decomposition, and this lecture places it against the more familiar eigenvalue/eigenvector decomposition. Both work by moving a system into a coordinate frame where it becomes diagonal, but eigendecompositions only apply to (typically square) matrices and are not guaranteed to exist, whereas the SVD exists for *any* matrix and provides two orthonormal bases (U and V) instead of one. The SVD diagonalizes the fundamental problem Ax=b, exposes rank, range, and null space, connects singular values to eigenvalues of the correlation matrices A*A and AA*, and gives provably optimal low-rank approximations with error bounded by the next singular value.

## Key Takeaways
- Eigenvalue/eigenvector decompositions diagonalize a matrix (A = S Λ S⁻¹), which makes computations like Aᵐ cheap because S⁻¹ and S telescope away, leaving only Λᵐ — but they require the eigenvector matrix S to be invertible and are not guaranteed to exist.
- The SVD exists for *any* matrix under any condition, making it far more general than the eigendecomposition, which typically only applies to square matrices.
- The SVD produces two orthonormal (unitary) bases, U and V, whereas the eigendecomposition gives only a single basis that is not even guaranteed to be orthogonal unless the matrix is Hermitian.
- The SVD diagonalizes Ax=b: projecting via U* turns an n×n solve into n independent 1×1 problems, an extremely efficient way to solve the most famous problem in linear algebra.
- Key theorems: a rank-r matrix has exactly r nonzero singular values; u₁…u_r span the range while v_{r+1} onward span the null space; ‖A‖₂ = σ₁ and the Frobenius norm is the root-sum-of-squares of the singular values.
- Singular values are the square roots of the eigenvalues of the correlation matrices A*A or AA*, directly linking the SVD to the eigenvalue world; the determinant of A is the product of its singular values.
- The best rank-n approximation of A is the truncated sum of σ_j u_j v_j*, and its L2 error is exactly the next singular value σ_{n+1} (Frobenius error is the sum of the remaining singular values).
- Since real data matrices are almost always tall-skinny or short-fat rather than square, the SVD — not the eigendecomposition — is the general tool needed for data analysis and scientific computing.

## Detailed Notes

### The SVD Among Matrix Decompositions [00:08-01:17]
The lecture introduces the SVD as probably the most important matrix decomposition one will ever encounter in terms of usefulness and practicality, and often the first thing to try when analyzing data [00:08]. To give it broader context, it is compared with the more commonly taught idea of eigenvalues and eigenvectors, which most people first meet as the way to *diagonalize* a system [00:32]. A crucial distinction is stated up front: eigenvector decompositions are not guaranteed to exist and are usually thought of only for square matrices, whereas the SVD exists for *any* matrix, always — making it an especially powerful tool [00:55].

### Eigenvalues and Diagonalization [01:17-03:32]
Eigenvalue problems commonly first appear when solving a constant-coefficient linear differential equation dy/dt = Ay by assuming an exponential solution y = x e^{λt}, which yields an eigenvalue problem [01:19]. Moving the λy term over gives (A − λI)x, and the only way x can be nonzero is if det(A − λI) = 0, which is how the eigenvalues are chosen [01:49]. Collecting eigenvalues λ₁ through λₙ lets the whole thing be written as the eigenvalue problem where the columns of S are the eigenvectors and the diagonal matrix holds the eigenvalues [02:35]. Multiplying on the left by S⁻¹ produces the eigenvector decomposition A = S Λ S⁻¹, where an essential condition is that the eigenvector matrix S must be invertible [02:52]. Fundamentally, the decomposition moves you into a frame of reference in which everything is diagonal [02:52].

### Why Diagonalization Is Useful: Computing Aᵐ [03:32-04:46]
The payoff of diagonalization is efficient computation of powers of a matrix. Computing Aᵐ directly for large matrices is very expensive, but in the diagonal coordinate system A² = S Λ S⁻¹ S Λ S⁻¹, and the inner S⁻¹S cancels ("telescopes") to the identity, leaving S Λ² S⁻¹ [03:55]. Applying this repeatedly gives Aᵐ = S Λᵐ S⁻¹, and because Λ is diagonal, raising it to the mth power just means raising each diagonal value to the mth power — an easy computation [04:04]. This is the tremendous advantage of having a diagonal coordinate system [04:46].

### The SVD Diagonalizes Ax=b [04:46-07:35]
The most famous problem in all of linear algebra is Ax = b, a linear system of equations [05:04]. Rather than solving it directly with Gaussian elimination or LU decomposition, the SVD lets you transform into a new coordinate system by multiplying both sides by U* [05:30]. Substituting the SVD A = U Σ V* and using U*U = identity (U is unitary) reduces the left side to Σ V*x; defining x̂ (the projection of x) and b̂ = U*b (the projection of b into the SVD coordinate system) yields a diagonalized system Σ x̂ = b̂ [05:38]. Just as Gaussian elimination aims for upper-triangular or even fully diagonal form, the SVD puts the problem in diagonal form so that instead of one n×n problem you solve n independent 1×1 problems — a very efficient calculation [06:18]. In this broad sense, matrix decompositions all come down to solving Ax=b, and the SVD provides an efficient projection into a space where the solve is trivial [06:59].

### SVD vs. Eigendecomposition: Two Bases and Guaranteed Existence [07:35-09:40]
The key distinctions between the SVD and standard eigenvalues/eigenvectors are drawn out here [07:35]. The SVD produces *two* orthogonal (orthonormal) bases, the U's and the V's, which are unitary matrices, giving the flexibility of two coordinate systems to diagonalize with [07:52]. An eigendecomposition gives only a single basis, which can be problematic: you are not even guaranteed that an eigenvector basis exists for a given A, and matters worsen if A is not square (short-and-fat or tall-and-skinny) [08:21]. The SVD, by contrast, always works — A always has a singular value decomposition, guaranteed [08:45]. Moreover, eigenvectors are not guaranteed to be orthogonal unless the matrix is Hermitian, so the SVD's two guaranteed orthogonal bases make it much more powerful and useful under any conditions [09:12].

### Core SVD Theorems: Rank, Range, Null Space, and Norms [09:40-11:37]
Several theorems characterize the SVD [09:40]. First, a matrix of rank r has exactly r nonzero singular values; the rest of the diagonal is zero, so the singular values identify the components needed to represent the entire dataset — everything else is superfluous and can be built from those directions [09:45]. The first r left singular vectors u₁ through u_r span the range of the matrix, while the right singular vectors from v_{r+1} onward span the null space [10:26]. For norms, the L2 norm of A equals the first (largest) singular value σ₁ [10:53], and the Frobenius (Fro) norm is the square root of the sum of the squares of the singular values — a Pythagorean, root-mean-square-type result [11:02].

### Connecting Singular Values to Eigenvalues; Determinant [11:37-14:17]
The nonzero singular values of A are directly related to the correlation matrices A*A and AA*: the singular values are the square roots of the eigenvalues of these matrices, which is the precise relationship linking singular values to eigenvalues [11:37]. If A = A* (Hermitian), the singular values are the absolute values of the eigenvalues of A, following directly from that relationship [12:24]. The determinant of a matrix is simply the product of its singular values, giving a clean way to compute it — and it also shows why a rank-deficient (linearly dependent) matrix has determinant zero, since once a singular value is zero the product vanishes [12:38]. In fact, determinants and condition numbers are often computed via the SVD because of its nice properties, drawing on algorithms available since the 1960s from the influential work of Gene Golub and others; the instructor regards the SVD as the most important and powerful matrix decomposition — even more so than eigenvalues and eigenvectors — despite eigen-analysis being taught more often for its physical interpretability [13:22].

### Low-Rank Reconstruction and Error Bounds [14:17-17:26]
The SVD lets you reconstruct a matrix in a low-rank way by writing A as a sum of low-rank matrices, where the r-rank approximation is the sum of σ_j u_j v_j* [14:17]. A rank-one approximation (r = 1) is the best possible L2 approximation using a single direction; the rank-two is the best using two components; and continuing up to r reconstructs the full rank-r matrix perfectly [14:46]. The central idea of the SVD is thus finding low-rank structure in data and approximating it compactly [15:15]. The error is bounded directly by the singular value at the cutoff: for an n-mode approximation A_n, the L2 error between A_n and A is exactly the next singular value σ_{n+1}, and the Frobenius error is the sum of the singular values from σ_{n+1} onward [15:28]. This gives a direct way to estimate the error incurred when working in a low-rank subspace. The lecture closes by noting that because data matrices are almost always tall-skinny or short-fat rather than the square matrices of classical engineering and physics, the SVD is the more general and extremely powerful tool for data analysis and scientific modeling [16:25].
