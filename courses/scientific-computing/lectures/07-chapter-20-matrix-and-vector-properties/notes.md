---
type: Lecture Notes
title: "Matrix and Vector Properties: Transpose, Products, and Determinants"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "07"
video: https://youtube.com/watch?v=nbqAk0eNVLo
tags: [linear-algebra, transpose, adjoint, matrix-multiplication, inner-product, orthogonality, determinant, matrix-inverse]
timestamp: 2026-07-05T00:00:00Z
---

# Matrix and Vector Properties: Transpose, Products, and Determinants

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=nbqAk0eNVLo)

## TL;DR
Linear algebra is the core mathematical structure for representing data and computations, with the linear system `Ax = b` being the most common problem to solve. This lecture reviews the essential properties of matrices and vectors: the transpose, complex conjugate, and adjoint; the rules and restrictions of matrix and vector multiplication; inner products and their link to projection, magnitude, and orthogonality; and the identity, inverse, and determinant used to characterize and (in principle) solve linear systems.

## Key Takeaways
- A matrix is a "filing cabinet" of numbers indexed by `a_ij` (i = row, j = column), and a vector is just a "skinny matrix" with a single row or column — a subclass of matrices, sized m×n.
- The transpose (`a^T`) swaps rows and columns (`a_ij → a_ji`); the complex conjugate (bar) flips the sign of every imaginary unit i; the adjoint (`a*`) is the transpose plus complex conjugation, and equals the transpose when the data is purely real.
- Matrices are equal only if identical component by component; they add/subtract component by component and obey commutative and associative properties for addition, and scalar multiplication scales every component.
- Matrix multiplication requires the number of columns of the first matrix to match the number of rows of the second, or Python will complain; it is distributive and associative but NOT commutative (`AB ≠ BA` in general).
- The inner (dot) product requires transposing the first vector so shapes match; it measures the projection of one vector onto another, and for complex numbers the second term is complex conjugated.
- A vector's magnitude (length) is the square root of its inner product with itself — a generalization of the Pythagorean theorem to n dimensions.
- Two vectors are orthogonal when their inner product is zero (no projection onto each other); orthogonality underlies coordinate systems, unit vectors, and linear independence, and linearly independent vectors form a basis spanning an n-dimensional space.
- The identity `I` (ones on the diagonal, zeros elsewhere) leaves a matrix unchanged; the inverse `a^-1` undoes `a` to return `I`, exists only when the determinant is nonzero (non-singular), and lets you solve `Ax = b` as `x = a^-1 b` — though inversion is unstable and avoided in practice.

## Detailed Notes

### Why Matrix and Vector Properties Matter [00:08-02:28]
Matrices and vectors — essentially linear algebra — are described as the most important mathematical structure for representing data and collections of simulation or computational points, since everything is put into vector or matrix form [00:10]. The most common mathematical problem to solve is `Ax = b`, a linear system of equations, making the manipulation of these objects central [00:37]. Code for the lecture series on data-driven modeling and scientific computation is available at the instructor's website and a GitHub link [00:47]. A matrix is a collection of numbers, the "filing cabinet of the mathematics world," with a certain number of rows and columns, where each location is specified by `a_ij` (the first index i is the row, the second index j is the column) [01:04]. Matrices are typically rectangular, and a vector is simply a matrix with a single row or single column — a "really skinny matrix" and a subclass of matrices, with a matrix referred to as m×n (m rows, n columns) [01:44].

### Transpose, Complex Conjugate, and Adjoint [02:28-04:21]
The first key operation is the transpose, denoted `a^T`, which switches the row and column position of every entry so that `a_ij` becomes `a_ji` — columns flip over into row vectors and vice versa [02:46]. For example, a column vector of `1, 2` becomes the row vector `1 2`, and `5, 3` becomes the row vector `5 3` [03:08]. The complex conjugate, denoted by a bar, flips the sign of the imaginary unit i wherever it appears (i → −i) [03:24]. The adjoint, denoted `a*`, is an important operation combining both: it is the complex conjugate transpose (transpose plus complex conjugation) [03:46]. Crucially, if the data is purely real, the adjoint equals the transpose [03:59].

### Matrix Equality, Addition, and Scalar Multiplication [04:21-06:06]
Two matrices are equal only if they match component by component — every `a_ij` equals the corresponding `b_ij` [04:27]. The zero matrix is one whose every component is zero [04:51]. Matrices are added or subtracted simply by adding or subtracting component by component [04:56]. These operations obey the commutative property (`a + b = b + a`) and the associative property (`(a + b) + c = a + (b + c)`), the same rules learned in algebra [05:24]. Multiplying a matrix by a scalar α multiplies every single component by α [05:46].

### Matrix Multiplication and Its Restrictions [06:06-08:30]
Matrix multiplication is one of the critical operations, and matrix–vector multiplication is common (a vector being a matrix in disguise) [06:06]. The product entry `c_ij` is the sum over k of `a_ik b_kj` [06:19]. A worked example multiplies a matrix `a` by a column vector `B`: for each row you multiply component by component and add — e.g., `3×1 + 2×0 + 1×2 = 5` for the first row, `6` for the second, and `7` for the third, giving the product's entries [06:33]. The key restriction is that the number of columns of the first matrix must match the number of rows of the second, or Python will complain that the multiplication can't be done [07:32]. Matrix multiplication is distributive (`a(b + c) = ab + ac`) and associative, but NOT commutative — `AB` is not equal to `BA` in general [07:59].

### Vector Multiplication and the Inner (Dot) Product [08:30-10:08]
Vector multiplication works similarly: to multiply two vectors u and v of the same size n, you must transpose u so its number of columns matches v's number of rows, since you can't multiply `u × v` directly [08:30]. Flipping u into a row vector and multiplying by v gives a component-by-component sum (`u1·v1 + u2·v2 + ...`) — the inner product or dot product [08:56]. The dot product is a really important concept: it tells you the projection of one vector onto another, answering how much of one vector points in the direction of the other [09:16]. Properties include `u^T v = v^T u`, distributing the transpose across summed vectors, and pulling out or folding in a constant scaling factor freely [09:40].

### Complex Inner Products, Magnitude, and Orthogonality [10:08-14:55]
An inner product is often written `(u, v)`, defined as `u^T v`, and for real inner products with complex numbers as `u^T` times the complex conjugate of v — the second term gets conjugated, which matters when working with complex numbers [10:08]. Properties include `(u,v)` equaling the conjugate of `(v,u)` with u and v switched, a scalar pulled out of the second term coming out conjugated, and the inner product distributing over a sum of vectors [10:53]. A vector's magnitude (length) is the square root of its inner product with itself (`√(u·u)`), a generalization of the Pythagorean theorem (`c = √(a² + b²)`) to n dimensions [11:34]. Two vectors are orthogonal when their inner product is zero, meaning no projection of one direction onto the other [12:15]. Orthogonality is illustrated with an XYZ coordinate system where a point's components are found by projecting onto the unit vectors (x̂, ŷ, ẑ) [12:42], generalized to n unit vectors in an n-dimensional space [13:46]. An explicit check shows the inner product of x̂ = `1 0 0` and ŷ = `0 1 0` is `0 + 0 + 0 = 0`, confirming they are orthogonal [14:16].

### Linear Independence and Orthogonal Bases [14:55-16:38]
Orthogonality defines a coordinate system and the concept of linear dependence versus independence [14:55]. Given n vectors in an n-dimensional space, if there exist nonzero coefficients `c` that make a combination sum to zero, some vectors point in the same direction — they are linearly dependent [15:09]. If the only way to make the combination zero is to set all coefficients to zero, the vectors are linearly independent [15:39]. We typically want to work with linearly independent systems where `x1, x2, ..., xn` all point in different directions; they need not be orthogonal, and while orthonormal vectors are ideal (and will be constructed later), a basis of n linearly independent directions still lets us represent any vector in that n-dimensional space [16:04].

### Identity, Inverse, and Determinant for Solving Ax = b [16:38-20:22]
The identity `I` has ones down the diagonal and zeros everywhere else, and multiplying a matrix by `I` (from either side) returns the same matrix [16:38]. The inverse of `a`, written `a^-1`, is the matrix that when multiplied by `a` yields the identity — it undoes whatever `a` does — and it exists as long as the determinant of `a` is not zero (non-singular) [17:08]. Determinants for 2×2 and 3×3 matrices follow standard formulas that can be computed by hand, though in practice we compute them with Python code [17:59]. If the determinant is nonzero, `a` has an inverse, so `Ax = b` can be solved by multiplying both sides by `a^-1` to get `x = a^-1 b`; however, in practice we never solve `Ax = b` this way because computing the inverse is an unstable operation, and other methods will be covered in subsequent lectures [18:32]. If the determinant is zero, the system has linearly dependent solutions and cannot be represented; if it is nonzero, the solution can be represented with linearly independent solutions [19:30]. The section closes by framing this as a reminder of matrix and vector properties needed before moving on to computational solution techniques for `Ax = b` [19:54].
