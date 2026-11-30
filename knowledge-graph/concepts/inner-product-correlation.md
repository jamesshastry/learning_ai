---
aliases: ["dot product", "u^T v", "inner product", "spatial inner product", "correlation of vectors", "L2 Inner Product"]
tags: [inner-product, projection, linear-algebra, inner-products, functional-analysis, correlation]
type: concept
first_seen: scientific-computing/07
sources:
  - course: scientific-computing
    lecture: "07"
    timestamps: ["08:56", "10:08"]
  - course: scientific-computing
    lecture: "104"
    timestamps: ["03:18", "03:37", "10:39"]
  - course: scientific-computing
    lecture: "13"
    timestamps: ["03:29", "03:57", "05:29"]
---
# Inner Product Correlation

The projection machinery of the continuous formulation, defined as ⟨f, g⟩ = ∫ f g* dx over the spatial domain [−L, L], where the star is the complex conjugate. It is the standard L2-norm measure for functions and replaces the vector dot product used in discrete POD.

## Key Points from Sources

- **scientific-computing Lecture 07**
- **scientific-computing Lecture 104**
- **scientific-computing Lecture 13**

## Related Concepts

- [[Vector Magnitude]] (prerequisite for) — A vector's length is the square root of its inner product with itself.
- [[Orthogonality]] (prerequisite for) — Two vectors are orthogonal when their inner product is zero.
- [[Continuous Formulation of POD]] (component of) — every projection and the correlation operator are built from it
- [[Correlation Operator R]] (composes) — the eigenvalue problem is an inner product of R against psi
- [[Covariance Matrix]] (composes) — Each entry of the correlation matrix is an inner product between two images.
