---
type: Lecture Notes
title: "The Singular Value Decomposition (SVD)"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "77"
video: https://youtube.com/watch?v=EokL7E6o1AE
tags: [singular-value-decomposition, rotation-stretching, singular-values, unitary-matrix, hyperellipse, eigenvalue-problem, matrix-factorization]
timestamp: 2026-07-05T00:00:00Z
---

# The Singular Value Decomposition (SVD)

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=EokL7E6o1AE)

## TL;DR
The singular value decomposition (SVD) is introduced as one of the most important and powerful tools in the course, underpinning applications like image recognition and classification. Its core geometric insight is that every matrix multiplication does nothing more than rotate and stretch vectors, transforming a unit sphere into a hyperellipse. This leads to the factorization A = UΣV*, where U and V are rotation (unitary) matrices and Σ is a diagonal matrix of non-negative stretching factors called singular values. Unlike the LU or eigenvalue decompositions, the SVD exists for every matrix and can be computed from the eigenvalue problems of AᵀA and AAᵀ.

## Key Takeaways
- The SVD is framed as "the most important trick of the trade" — a linear-algebra-based data analysis tool that later enables face recognition, dog-versus-cat classification, and more.
- Multiplying a vector by a matrix does only two things: it rotates the vector and it stretches (or compresses) it; a matrix acts identically on every vector because it is linear.
- Rotation is captured by a rotation matrix (parameterized by an angle θ) and stretching by a diagonal matrix with a scaling factor α; a general matrix A is a combination of both.
- Applying A to a sphere (or hypersphere in n dimensions) turns it into an ellipse (hyperellipse); the unit directions U₁…Uₙ are the principal axes and the σ₁…σₙ are the singular values that measure stretch along each.
- Writing AV = ÛΣ̂ for all basis vectors at once, and using V⁻¹ = V* for a unitary V, gives the reduced SVD A = ÛΣ̂V*, and adding silent orthogonal rows/columns yields the full SVD A = UΣV*.
- Singular values are always real, non-negative, and ordered largest to smallest; the SVD exists for every matrix (unlike LU or eigenvalue decompositions), and its singular values are uniquely determined.
- The SVD is computed via eigenvalue problems: eigenvectors of AᵀA give V and eigenvectors of AAᵀ give U, while the eigenvalues equal the squared singular values σ².

## Detailed Notes

### Why the SVD Matters [00:00-01:19]
The lecture changes topics to what the instructor calls the most important week of the class: the singular value decomposition [00:07]. It is described as an amazing, linear-algebra-based data analysis tool [00:35]. By the end of the week it will be used to think about image recognition software for faces and classification tasks like dogs versus cats [01:01]. The SVD is called extremely powerful and useful across many contexts, and the lecture begins by asking what the thing actually is [01:10].

### Matrices Rotate and Stretch Vectors [01:21-07:14]
To build intuition, the instructor takes a sample vector (1, 3) and a made-up 2×2 matrix A, then forms Y = A·X, a straightforward matrix-times-vector product done all quarter [01:59]. Graphically, in Cartesian coordinates, A transforms the input vector into a new vector pointing in a different direction [02:52]. The key interpretation is that A rotates the vector by some angle θ and then stretches it — that is all any such matrix does: rotation and stretching [03:36]. Rotation is captured by the well-known 2D rotation matrix parameterized by θ [04:30], and stretching by a simple matrix with a factor α on the diagonal [05:00]. With α greater than one the vector lengthens (e.g., stretching (1,3) by two gives (2,6), twice as long), α less than one compresses it, and α of zero collapses it to zero length [06:07]. So manipulating a vector with a matrix is nothing more than rotating and stretching [06:57].

### From Sphere to Hyperellipse [07:14-15:14]
The central SVD idea is to ask what happens to a circle under matrix multiplication [07:17]. A circle spanned by orthogonal components V₁, V₂ in two dimensions generalizes to a sphere in three dimensions and hyperspheres in higher dimensions [07:54]. For a general M×N matrix A acting on a sphere S, the result is a rotation plus stretching that turns the sphere into an ellipse [10:21]. The ellipse is characterized by its major and minor axes, which form a new coordinate system [11:01]. Along each new orthogonal direction there is a unit vector (U₁, U₂, … Uₙ) telling the direction and a value (σ₁, σ₂, … σₙ) telling how far it stretches [12:15]. The n-dimensional sphere maps to a hyperellipse, moving from a vector space spanned by V₁…Vₙ to a new space spanned by U₁…Uₙ — provided A is full rank; a rank-deficient A would map into a smaller-dimensional space [13:46]. These U's are orthonormal unit vectors (the principal axes / principal semi-axes) and the σ's are the stretching factors called singular values [14:59].

### Writing the Action as a Matrix Equation [15:14-23:30]
The action on a single vector is written A·V₁ = σ₁·U₁: A rotates and stretches V₁ into a new vector U₁ of length σ₁ (U being a unit vector, so σ₁ supplies the length) [18:03]. This resembles an eigenvalue problem A·x = λ·x, with σ₁ playing the role of λ, but with a crucial difference: the output vector U₁ differs from the input V₁, so it is not a true eigenvalue problem [18:34]. Collecting all n equations, each Vⱼ produces σⱼ·Uⱼ, and stacking all V vectors as columns of a matrix V and all U vectors as columns of U gives A·V = Û·Σ̂, where Σ̂ is a diagonal matrix with the σ's along the diagonal and zeros elsewhere [20:01]. The columns of V are the input vectors and the columns of U are the new vectors living in the hyperellipse space, with Σ holding the stretch factors [23:08].

### Unitary Matrices and the Reduced SVD [23:30-30:58]
Because V₁ and V₂ are orthonormal directions that map to orthonormal directions U₁ and U₂, the transformation goes from one orthonormal basis to another — a pure rotation, with all stretching absorbed into Σ [24:01]. Both V and U are therefore rotation matrices, formally called unitary transformations [24:56]. A unitary matrix has the special property that its inverse equals its complex-conjugate transpose: V⁻¹ = V* [25:14], making inversion trivial (transpose and flip the sign of any imaginary i) [26:04]. Multiplying A·V = ÛΣ̂ on the right by V⁻¹ = V* yields A = ÛΣ̂V*, the reduced singular value decomposition, expressing A as a rotation times a stretching times a rotation [27:10]. In the reduced form Û is M×N, Σ̂ is N×N and diagonal, and V* is N×N, with only Σ̂ constrained to be diagonal while the others may be full [29:47].

### The Full SVD [30:58-32:59]
The more standard full SVD starts from the M×N (M rows, N columns) matrix, which spans at most an n-dimensional space [31:01]. One adds "silent rows" — M − N extra orthogonal directions orthonormal to the existing n — so that U becomes a full-rank M×M square matrix, which costs nothing since extra orthogonal directions can always be constructed [31:20]. The Σ matrix is stretched accordingly, with the singular values on the diagonal and zeros filling the rest, giving A = UΣV* where U is M×M, Σ is M×N, and V* is N×N [32:26].

### Properties and Ordering of Singular Values [32:59-37:28]
The singular values are ordered from biggest to smallest, are all real, and are equal to or greater than zero — there are no negative singular values [33:26]. A theorem states that every matrix has a singular value decomposition, a major difference from LU or eigenvalue decompositions, which fail for singular or otherwise special matrices; the SVD always works with no exceptions [34:25]. Moreover, the singular values σⱼ are uniquely determined; if A is square the σⱼ are distinct, and the singular vectors Uⱼ and Vⱼ are unique up to a complex sign [35:52].

### Computing the SVD via Eigenvalue Problems [37:28-44:32]
To compute U, V, and Σ, the instructor relates the SVD to eigenvalues and eigenvectors. Forming AᵀA using A = UΣV* and its transpose VΣU* collapses (via U*U = 1) to VΣ²V*, so AᵀA·V = V·Σ², an eigenvalue problem where the eigenvalues λⱼ equal σⱼ² and the eigenvectors are V [38:21]. Similarly, AAᵀ = UΣ²U* leads to AAᵀ·U = U·Σ², an eigenvalue problem whose eigenvectors give U and whose eigenvalues are again the squared singular values [41:20]. Forming AAᵀ (or AᵀA) makes the matrix self-adjoint (Hermitian), guaranteeing real, positive, distinct eigenvalues [43:01]. Thus V comes from the eigenvectors of AᵀA, U from the eigenvectors of AAᵀ, and the singular values from the shared eigenvalues [43:39]. The lecture closes by reiterating that U acting on a vector rotates, stretches, and rotates, and that the follow-up lectures will show the "magic" of what the SVD can do for data analysis [43:42].
