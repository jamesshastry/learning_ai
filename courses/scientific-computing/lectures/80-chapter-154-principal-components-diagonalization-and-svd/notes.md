---
type: Lecture Notes
title: "Principal Components: Diagonalization via Eigenvectors and SVD"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "80"
video: https://youtube.com/watch?v=A6SqQaDppWI
tags: [principal-components, covariance-matrix, diagonalization, svd, eigenvector-decomposition, hermitian, coordinate-transformation, singular-values]
timestamp: 2026-07-05T00:00:00Z
---

# Principal Components: Diagonalization via Eigenvectors and SVD

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=A6SqQaDppWI)

## TL;DR
This lecture connects principal components, eigenvalue diagonalization, and the SVD from a statistical viewpoint of data matrices. The covariance matrix `X X^T / (n-1)` is a square, Hermitian matrix whose diagonal captures each sensor's variance and whose off-diagonals capture correlations between sensors; because it is Hermitian it always has an eigenvector decomposition. Projecting data into the eigenvector space (or equivalently into the U space of the SVD) diagonalizes the covariance, giving a set of statistically independent directions — an advantageous coordinate system where an n-by-n problem becomes n one-by-one problems, with singular values squared equal to the eigenvalues.

## Key Takeaways
- The covariance matrix is defined as `X X^T / (n-1)`, where m is the number of measurements/sensors and n is the number of measurements taken on those sensors across time or experiments.
- Each entry of `X X^T` is a dot product (projection) of one set of sensor measurements against another, quantifying the correlation between them.
- The covariance matrix is square (m by m): diagonal elements give the variance of each sensor with itself, and off-diagonal elements give the correlation between different sensors.
- Because `X X^T` makes the upper and lower off-diagonals equal (sensor 1 vs 2 equals sensor 2 vs 1), the covariance matrix is Hermitian (self-adjoint) and is therefore guaranteed to have an eigenvector decomposition.
- Diagonalization means changing to a better coordinate system: defining `Y = S^T X` (projecting data onto the eigenvectors) makes the covariance of Y diagonal, so every direction becomes statistically independent.
- The same diagonalization can be done with the SVD: projecting data via `Y = U* X` yields a covariance with `sigma^2` on the diagonal, and the singular values squared equal the eigenvalues (`sigma_1^2 = lambda_1`, etc.).
- A diagonal frame turns an n-by-n coupled problem into n independent one-by-one problems — the same trick physics/engineering has always used (like choosing theta for a pendulum) to make problems easier to solve.
- Computationally, sort eigenvalues largest-to-smallest with `np.linalg.eigh`, or use `np.linalg.svd`, which automatically returns the U's and sigmas sorted in descending order.

## Detailed Notes

### Bringing SVD, Principal Components, and Diagonalization Together [00:08-00:48]
The lecture continues the discussion of the SVD, principal components, and diagonalization, stressing the importance of understanding the full context of how the SVD relates to concepts across the mathematical sciences [00:12]. Principal components, eigenvalues and eigenvectors, and diagonalization have been covered previously [00:30]; the goal now is to bring these into a more statistical viewpoint of data matrices and connect that statistical picture to the SVD [00:38].

### The Covariance Matrix and Its Structure [00:48-03:37]
The covariance matrix takes a matrix X (not necessarily a data matrix) and forms `X X^T / (n-1)` [00:56]. It is normally thought of in terms of an m by n data matrix where m is the number of measurements or sensors and n is the measurements taken on those sensors, with each row a different measurement type recorded across time or experiments [01:06]. What this construction does is take each set of sensor measurements and dot it with another set of sensor measurements; that dot product (projection) gives the correlation among the measurements or sensors [01:37]. The result is a square m by m matrix doing two things: the diagonal elements report how one measurement is self-correlated — its variance — while the off-diagonals report how different sensors correlate with each other [02:05]. For sensors one through six, the diagonal asks how sensor one correlates with itself (its variance alone), while the off-diagonals ask how sensor one correlates with sensor two, sensor three, and so on [02:40]. This matrix is thus an important metric describing how the collected data are correlated, a statistical concept giving the variance of each measurement against itself and against the other sensors [03:11].

### Why the Covariance Matrix Is Hermitian [03:37-04:33]
The covariance defined through `X X^T` creates a square matrix that is self-adjoint or Hermitian, and such a matrix is guaranteed to have an eigenvector decomposition [03:42]. The reason it is Hermitian is that the off-diagonal element for "how does sensor one correlate to sensor two" equals "how does sensor two correlate with sensor one," making the upper and lower off-diagonals identical [04:13]. This guarantees the eigenvector decomposition that the rest of the lecture relies on [04:28].

### Diagonalizing with Eigenvectors — Projecting into Eigenspace [04:33-07:17]
Diagonalization changes the coordinate system into a better one by projecting into the eigenvector space [04:37]. A new variable `Y` is defined as the projection of the data onto the space spanned by the eigenvectors: taking the eigenvector matrix S, using its transpose, and projecting the data gives the new coordinate Y [04:49]. Computing the covariance of Y (`Y Y^T / (n-1)`) and substituting the eigenvector decomposition of `X X^T` compactifies so that the covariance becomes diagonal [05:13]. In this coordinate system the only variance appears along the diagonal, meaning every direction is statistically independent from the others [05:57]. This yields n independent directions on which the dynamics occur — a better representation of how the data aligns and an advantageous frame [06:11]. Traditionally people projected into eigenvector spaces precisely to diagonalize the dynamics into linearly independent directions, turning one n-by-n system into n one-by-one problems [06:45].

### Diagonalizing with the SVD [07:17-08:42]
The same diagonalization can be done with the SVD [07:17]. Here the coordinate transformation takes U, the unitary matrix from the SVD, and projects all the data onto `U*` to get Y [07:27]. Computing the variance of this new space, `C_Y = Y Y^T = U* X (U* X)^T`, and using that `U U* = I` (identity, since U is unitary), reduces — as shown in the first lecture — to `U sigma^2 U`, giving a diagonal coordinate system with `sigma^2` along the diagonal [07:39]. Comparing to the eigenvalue slide shows the eigenvalues sit on the diagonal and relate directly to the singular values: `sigma_1^2 = lambda_1`, `sigma_2^2 = lambda_2`, and so forth [08:18]. The system was diagonalized simply by projecting the data into the U components of the SVD [08:34].

### Coordinate Systems Make Problems Easy [08:42-09:30]
This moves the problem into an advantageous diagonalized frame of reference [08:42]. Half the problems in science and engineering come down to whether the task can be represented in a good coordinate system, because once in a good coordinate system the problem is much easier to solve [08:51]. The analogy is a pendulum model: written in the coordinate theta the pendulum is easy, but without that coordinate it is much harder — diagonalization plays the role of choosing theta, but for a much broader class of problems [09:07].

### Computing It: eigh Versus svd [09:30-12:08]
Computationally, the lecture diagonalizes two ways [09:31]. First with eigenvalues and eigenvectors: make a random 10 by 10 matrix, subtract its mean, then form the correlation matrix by taking the dot product of X and X transpose [09:41]. Compute eigenvalues with `np.linalg.eigh(X)` and sort them from largest to smallest eigenvalue to organize the coordinate transformation [10:01]. The new coordinate Y is obtained by dotting the eigenvectors against X [10:19]. Second with the SVD: take the data matrix and call `np.linalg.svd` to get U, S, and V, use the eigenvalues, and project into the Y space by taking the dot product against `U*` [10:36]. The SVD is convenient because it automatically returns the U's and sigmas sorted in descending order [10:57]. Both are coordinate transformations that make the problem easier — taking an N by N problem into a coordinate system of n one-by-ones, the trick long used in physics and engineering, but which the SVD lets you do trivially even without knowing the underlying structure, with the solution expressed as a sum of projections into the SVD space [11:11].
