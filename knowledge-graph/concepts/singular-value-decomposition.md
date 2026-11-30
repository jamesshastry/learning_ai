---
aliases: ["SVD", "truncated SVD", "singular value decay", "Sigma matrix", "energy content", "singular value spectrum", "reduced SVD", "full SVD", "singular value decomposition", "low-rank reconstruction", "rank-n approximation", "U Sigma V star", "eigh", "svd", "numpy linalg", "U-sigma-V", "rank-r approximation", "low-rank subspace", "reduced-order modeling", "singular values", "modes", "PCA", "DMD", "pod", "dmd", "dynamic mode decomposition", "U sigma V", "Low-Rank Approximation", "np.linalg.eigh and np.linalg.svd", "SVD/POD/DMD Decomposition"]
tags: [singular-value-decomposition, low-rank-subspace, reduced-order-modeling, svd, rank-truncation, variance, low-rank-approximation, linear-algebra, singular-value-spectrum, pod, matrix-factorization, diagonalization, numpy, python, low-rank, separation-of-variables, state-reconstruction]
type: concept
first_seen: scientific-computing/102
sources:
  - course: scientific-computing
    lecture: "102"
    timestamps: ["04:49", "05:14", "20:41", "23:05"]
  - course: scientific-computing
    lecture: "103"
    timestamps: ["11:26", "12:15"]
  - course: scientific-computing
    lecture: "104"
    timestamps: ["01:50", "02:15", "13:16"]
  - course: scientific-computing
    lecture: "105"
    timestamps: ["03:46", "04:02", "04:53"]
  - course: scientific-computing
    lecture: "77"
    timestamps: ["00:07", "27:10", "32:26"]
  - course: scientific-computing
    lecture: "78"
    timestamps: ["00:08", "08:45"]
  - course: scientific-computing
    lecture: "78"
    timestamps: ["14:17", "15:28"]
  - course: scientific-computing
    lecture: "79"
    timestamps: ["00:22", "47:38", "49:33"]
  - course: scientific-computing
    lecture: "80"
    timestamps: ["07:17", "07:27", "08:06"]
  - course: scientific-computing
    lecture: "80"
    timestamps: ["10:01", "10:36", "10:57"]
  - course: scientific-computing
    lecture: "81"
    timestamps: ["02:59", "05:15", "07:16"]
  - course: scientific-computing
    lecture: "81"
    timestamps: ["08:30", "11:46", "12:53"]
  - course: scientific-computing
    lecture: "82"
    timestamps: ["03:07", "04:34"]
  - course: scientific-computing
    lecture: "86"
    timestamps: ["00:10", "03:57"]
  - course: scientific-computing
    lecture: "87"
    timestamps: ["17:08", "17:49"]
  - course: scientific-computing
    lecture: "89"
    timestamps: ["00:23", "09:35"]
  - course: scientific-computing
    lecture: "90"
    timestamps: ["02:39", "03:06", "10:48"]
---
# Singular Value Decomposition

The factorization used to extract the best low-rank embedding of the snapshot data; only the rank-r truncation X-tilde = U-tilde Sigma-tilde V-tilde is retained. The diagonal of Sigma shows the variance per mode — here ~70% in mode one, ~20% in mode two, with 4-6 modes capturing a 512-mode simulation.

## Key Points from Sources

- **scientific-computing Lecture 102**
- **scientific-computing Lecture 103**
- **scientific-computing Lecture 104**
- **scientific-computing Lecture 105**
- **scientific-computing Lecture 77**
- **scientific-computing Lecture 78**
- **scientific-computing Lecture 78**
- **scientific-computing Lecture 79**
- **scientific-computing Lecture 80**
- **scientific-computing Lecture 80**
- **scientific-computing Lecture 81**
- **scientific-computing Lecture 81**
- **scientific-computing Lecture 82**
- **scientific-computing Lecture 86**
- **scientific-computing Lecture 87**
- **scientific-computing Lecture 89**
- **scientific-computing Lecture 90**

## Related Concepts

- [[Proper Orthogonal Decomposition]] (component of) — The SVD is the computational core of the POD method.
- [[Rank Truncation]] (enables) — The gap in the spectrum indicates where to truncate the basis.
- [[Correlation Operator R]] (composes) — SVD modes are the eigenvectors of the covariance matrix defined by R
- [[Snapshot Correlation Matrix]] (composes) — Operates on the snapshot data matrix to produce modes and singular values.
- [[Artificial Rank Inflation]] (contrasts with) — A slowly decaying singular value spectrum is the diagnostic for inflated rank.
- [[Singular Values]] (composes) — The diagonal Sigma matrix holds the singular values that scale each direction.
- [[Unitary Matrix]] (composes) — The U and V factors are unitary (rotation) matrices.
- [[Eigenvalue Problem]] (related to) — U and V are computed from the eigenvalue problems of AAt and AtA.
- [[Diagonalization]] (contrasts with) — Unlike the eigendecomposition, the SVD exists for any matrix and gives two orthonormal bases.
- [[Singular Values]] (related to) — The truncation error is governed directly by the singular values.
- [[Proper Orthogonal Decomposition]] (related to) — The columns of U form the principal component basis.
- [[Diagonalization]] (related to) — Each singular value squared equals a covariance-matrix eigenvalue (σᵢ² = λᵢ).
- [[Diagonalization]] (composes) — Projecting onto U star diagonalizes the data just like eigenvectors do.
- [[Singular Values and Eigenvalues]] (related to) — Its singular values squared equal the covariance eigenvalues.
- [[Diagonalization]] (example of) — Both routines are the computational tools for diagonalizing the data.
- [[Dominant Modes]] (related to) — The approximation is a projection onto the dominant modes.
- [[Low-Rank Structure Assumption]] (related to) — A few dominant SVD modes represent the low-rank structure.
- [[Robust PCA]] (prerequisite for) — Robust PCA is applied so that SVD analysis runs on clean low-rank data.
- [[Eigenfaces]] (composes) — SVD of a face dataset yields orthonormal eigenface (PCA) modes.
- [[Nonlinear SVD]] (contrasts with) — Autoencoders generalize the SVD's linear mapping to a nonlinear one.
- [[Modal Expansion]] (example of) — These decompositions are explicit time-space separations.
- [[SHRED]] (contrasts with) — SHRED generalizes these linear decompositions into a nonlinear time and spatial pipe.
- [[Proper Orthogonal Decomposition]] (prerequisite for) — The SVD is the computation underlying PCA.
- [[Mixing Matrix]] (related to) — The SVD motivates estimating the mixing matrix in ICA.
- [[Mixing Matrix]] (composes) — Provides the rotate-stretch-rotate decomposition of the mixing matrix A.
- [[Variance Maximization]] (related to) — The U rotation is estimated from directions of maximal and minimal variance.
- [[Kurtosis]] (related to) — The final V rotation is estimated by maximizing kurtosis.
