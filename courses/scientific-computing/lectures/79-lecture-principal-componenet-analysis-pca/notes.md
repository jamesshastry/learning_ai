---
type: Lecture Notes
title: "Principal Component Analysis: Variance, Covariance, and the SVD"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "79"
video: https://youtube.com/watch?v=a9jdQGybYmE
tags: [pca, svd, covariance-matrix, variance, dimensionality-reduction, redundancy, diagonalization, eigenvalue-decomposition]
timestamp: 2026-07-05T00:00:00Z
---

# Principal Component Analysis: Variance, Covariance, and the SVD

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=a9jdQGybYmE)

## TL;DR
Principal Component Analysis (PCA) is a data-driven method for discovering the true underlying dimensionality of a system by removing noise and redundancy from measured data. Using a spring-mass system filmed by three cameras as a motivating example, this lecture builds up the ideas of variance and covariance, assembles them into a covariance matrix, and shows that the goal is to diagonalize that matrix. Diagonalization removes all redundancy, and the biggest diagonal values reveal which directions actually matter. This can be done via eigenvalue decomposition of the covariance matrix or, equivalently, via the singular value decomposition (SVD), where each eigenvalue equals the square of a singular value.

## Key Takeaways
- PCA (also known as the proper orthogonal decomposition, Karhunen-Loève expansion, Hotelling transform, or empirical orthogonal functions) is essentially the singular value decomposition applied to data.
- A one-degree-of-freedom spring-mass system filmed by three cameras produces six streams of data (an x and y per camera), most of which is redundant — PCA's job is to reduce those six degrees of freedom back down to the single one that truly exists.
- Variance (an inner product of a mean-zero data vector with itself, scaled by 1/(n-1)) measures how large the changes are in a single data vector; big excursions mean high variance.
- Covariance is the inner product between two mean-zero data vectors; a zero covariance means the vectors are orthogonal and statistically independent, while a large covariance means they are statistically dependent (redundant).
- The covariance matrix C = (1/(n-1)) X Xᵀ carries variances on its diagonal and covariances (redundancy scores) off the diagonal, and it is symmetric (self-adjoint / Hermitian).
- The central goal is to change basis so the covariance matrix becomes diagonal: off-diagonal zeros mean no redundancy, and ordering the diagonals largest-to-smallest reveals the dominant dynamics.
- Because the covariance matrix is symmetric, it always admits an eigenvalue decomposition S Λ Sᵀ with orthogonal eigenvectors; transforming the data by S makes the new covariance matrix equal to the diagonal Λ.
- The SVD gives the same result: transforming data by Uᵀ (from X = U Σ Vᵀ) diagonalizes the covariance matrix, and the eigenvalues relate to singular values by λᵢ = σᵢ².

## Detailed Notes

### From SVD to PCA: Motivation [00:00-02:22]
This is the second of three lectures on the singular value decomposition. The first showed how any matrix can be decomposed into three matrices that rotate, stretch, and rotate a data set, and that an SVD is guaranteed to exist for any matrix [00:22]. The goal now is to build toward the third lecture on eigenfaces / principal components for face recognition, while first giving an intuitive feel for what the method does when analyzing data [00:50]. The lecture is titled Principal Component Analysis (PCA) [01:20]. With slight modifications it also goes by many other names — the proper orthogonal decomposition, the Karhunen-Loève expansion, the Hotelling transform, and empirical orthogonal functions — but they all amount to essentially the singular value decomposition [01:39].

### The Spring-Mass System and Its Known Physics [02:22-06:46]
The motivating physical setup is a rod suspending a spring attached to a mass; the mass is pulled down and released so it oscillates up and down [02:24]. The spring has a spring constant k, and the system is governed by Newton's F = ma, where acceleration is the second derivative of position [03:37]. The forces are gravity (mg downward) and the spring's restoring force via Hooke's law [04:26]. Setting up a coordinate system with z pointing up and the xy plane horizontal, the solution is a simple oscillation in time [05:23]. Ignoring damping, friction, and noise, and releasing it perfectly, the mass just oscillates in the z direction — it is a one-degree-of-freedom system [05:56].

### A Data-Driven Viewpoint: Three Cameras [06:46-11:00]
Now take a data-driven approach: suppose F = ma were unknown and cameras had been invented first — could the physics be inferred from data alone? [07:09]. Three cameras film the oscillating mass from different angles [07:52]. For each camera, the mass's position is recorded as an (x, y) pair in that camera's frame of reference over time, giving three pairs: (xa, ya), (xb, yb), (xc, yc) [10:24]. The dimensionality of the dynamics is unknown a priori — even though we happen to know it is one-dimensional, the question is whether that can be reconstructed directly from the data [10:57].

### Building the Data Matrix; Noise and Redundancy [11:00-15:34]
All six data streams are stacked as rows of a data matrix X — xa, ya, xb, yb, xc, yc [11:46]. Two fundamental issues then arise: noise and redundancy [12:15]. Cameras introduce noise (imperfect pixels, a shaking operator), and too much noise obscures the data [12:41]. The bigger focus is redundancy: are the measurements independent of each other? [13:22]. They are not — x and y within a camera are tied together on the mass's trajectory, and different cameras record essentially the same up-and-down motion from different angles [13:57]. The system has one degree of freedom, yet six data streams were collected; only one was really needed. PCA will reveal that a single well-chosen camera angle would have captured everything [14:31].

### Variance and Covariance Defined [15:34-24:03]
Two key statistical properties are the mean and the variance; on a Gaussian bell curve the variance describes how "fat" (wide) the distribution is [16:04]. Assuming mean-zero data vectors a and b, the variance is σ²ₐ = (1/(n-1)) a aᵀ — an inner product measuring the vector's length; a big inner product means high variance [17:43]. A large-amplitude sine wave has high variance (big excursions) while a small one has variance near zero [19:04]. Covariance measures the statistical relationship between data in a and data in b as an inner product between the two vectors [20:36]. If both are unit length, this is a dot product: identical directions give the maximum score, while an inner product of zero means the vectors are orthogonal and the data are statistically independent [21:09]. Vectors pointing the same way are statistically dependent; partial overlap gives partial dependence [22:55].

### The Covariance Matrix [24:03-32:36]
Applied to the experiment, the three cameras filming the same simple motion are not statistically independent — much of the six-stream data is redundant because it is correlated [23:44]. The desire is to remove redundant information and reduce six degrees of freedom back to one [24:31]. Generalizing from two vectors to many, the covariance matrix is C_X = (1/(n-1)) X Xᵀ, computing covariance among all pairs of data vectors [26:03]. For the six data streams this is a 6×6 matrix; the (1,1) entry is the variance of xa, and off-diagonal entries are covariances between pairs [28:03]. On the diagonals sit the variance measures; on the off-diagonals sit the covariance scores between all pairs, and the matrix is symmetric (self-adjoint / Hermitian) since σ²(xa,ya) equals σ²(ya,xa) [30:38].

### Interpreting the Matrix: Redundancy and Importance [32:36-35:14]
Small off-diagonal elements mean two vectors are essentially orthogonal and statistically independent [32:36]. Big or moderate off-diagonal elements mean the vectors share a lot — they are statistically dependent, indicating redundancy [33:52]. So large off-diagonal terms directly flag redundancy [34:20]. For the diagonals, the lecture makes an assumption: large variance means that direction has a lot happening and matters, while small variance means little is going on there [34:41]. In MATLAB the covariance matrix is computed simply with `cov(X)`, producing variances on the diagonal and covariances off the diagonal [35:14].

### The Goal: Diagonalization [35:14-39:13]
The objective is to diagonalize the covariance matrix — to change the basis so that all off-diagonal terms become zero [35:52]. Zero off-diagonals mean the pairs are completely statistically independent with no redundancy [36:44]. What remains are the diagonal terms; ordering them largest-to-smallest makes the biggest diagonals reveal the strongest dynamics while the smallest contribute little and can be discarded [37:30]. A diagonal matrix ordered biggest-to-smallest looks exactly like the SVD [37:53]. Diagonalizing removes all redundancy and leaves only the directions with large variance that matter [38:54].

### Diagonalization via Eigenvalue Decomposition [39:13-47:05]
Diagonalization connects to eigenvalues and eigenvectors [39:22]. For the data matrix X, the correlation matrix (up to a 1/n scaling) is X Xᵀ, symmetric with real eigenvalues [40:02]. A symmetric matrix admits an eigenvalue decomposition S Λ Sᵀ, where S holds the orthogonal eigenvectors (making S unitary, so S⁻¹ = Sᵀ) and Λ is the diagonal matrix of eigenvalues of X Xᵀ [40:58]. Defining a new set of measurements Y = S X and computing its covariance yields Sᵀ (X Xᵀ) S, which collapses to Λ — so in the Y basis the covariance matrix is diagonal [44:24]. For the single-degree-of-freedom system this leaves exactly one nonzero variance score, correctly identifying it as one-dimensional along the z direction [46:00].

### Diagonalization via the SVD [47:05-51:26]
The same result comes from the SVD. Writing Y = Uᵀ X, where U is the left-singular-vector matrix from X = U Σ Vᵀ, and computing the covariance (1/(n-1)) Y Yᵀ yields the middle matrix as the SVD's Σ² [47:38]. The U vectors are the principal component basis: transforming data by U moves to a frame where the covariance matrix is diagonal [48:54]. The key connection is λᵢ = σᵢ² — each eigenvalue equals the square of a singular value [49:33]. Thus, stacking all measured data and performing an SVD gives a U matrix (a rotation/transformation) that removes all redundancy and even lines the data up along the direction of motion [50:02]. This machinery drives the face-recognition application in the next lecture [50:50].
