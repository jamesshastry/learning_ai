---
aliases: ["linear system", "system of equations", "Ax equals b", "linear system solve", "Ax = b", "tridiagonal system", "Ax equal to b", "Poisson system", "stiffness matrix system", "Ax=b", "linear system solve via SVD", "Linear System (Ax = b)", "Ax=b System", "Ax = b From Discretized PDEs", "Ax = b System", "Ax = b Linear System", "Linear System Ax = b", "Diagonalizing Ax=b"]
tags: [linear-systems, linear-algebra, ax-equals-b, linear-system, numerical-methods, poisson-equation, pde, stiffness-matrix, svd]
type: concept
first_seen: scientific-computing/08
sources:
  - course: scientific-computing
    lecture: "08"
    timestamps: ["00:16", "03:20"]
  - course: scientific-computing
    lecture: "10"
    timestamps: ["00:50"]
  - course: scientific-computing
    lecture: "11"
    timestamps: ["01:02", "02:21"]
  - course: scientific-computing
    lecture: "40"
    timestamps: ["06:09", "07:15"]
  - course: scientific-computing
    lecture: "44"
    timestamps: ["13:01", "19:43"]
  - course: scientific-computing
    lecture: "47"
    timestamps: ["00:18", "13:32"]
  - course: scientific-computing
    lecture: "62"
    timestamps: ["07:30", "09:15", "18:43"]
  - course: scientific-computing
    lecture: "63"
    timestamps: ["12:48", "14:06"]
  - course: scientific-computing
    lecture: "76"
    timestamps: ["05:26", "06:13"]
  - course: scientific-computing
    lecture: "78"
    timestamps: ["05:04", "06:18"]
---
# Solving Ax = b

The compact linear-algebra form of a system of equations, where A is a coefficient matrix, b is the right-hand-side vector, and x is the vector of unknowns to solve for; solving it is one of the most common operations in scientific computing and machine learning.

## Key Points from Sources

- **scientific-computing Lecture 08**
- **scientific-computing Lecture 10**
- **scientific-computing Lecture 11**
- **scientific-computing Lecture 40**
- **scientific-computing Lecture 44**
- **scientific-computing Lecture 47**
- **scientific-computing Lecture 62**
- **scientific-computing Lecture 63**
- **scientific-computing Lecture 76**
- **scientific-computing Lecture 78**

## Related Concepts

- [[Gaussian Elimination]] (related to) — Gaussian elimination is a standard algorithm for solving Ax = b.
- [[Iterative Methods]] (related to) — Iterative schemes are one family of techniques for this task.
- [[Quadratic Form]] (related to) — Reformulated as a quadratic form whose gradient equals Ax minus b.
- [[Gradient Descent]] (related to) — Solved by minimizing the associated quadratic form via gradient descent.
- [[Boundary Conditions]] (related to) — Known boundary values move to the right-hand side b of the system.
- [[Eigenvalue Problem]] (related to) — An eigenvalue BVP yields Ax = lambda x instead of Ax = b.
- [[Discretization]] (example of) — The linear system is a natural consequence of discretizing a steady-state PDE.
- [[Sparse Matrix]] (related to) — The matrix A from discretization is very sparse and should be stored compactly.
- [[Finite Element Method]] (part of) — FEM ultimately reduces to solving a large Ax = b problem.
- [[Modal Expansion]] (related to) — Arises from expanding the solution in element bases and minimizing.
- [[FEM Software Packages]] (related to) — Packages automate building and solving this system.
- [[L1 Minimization]] (related to) — Solved subject to x being sparse by promoting the L1 norm.
- [[Compressive Sensing]] (part of) — Compressive sensing reduces to solving this system with a sparsity prior.
- [[Singular Value Decomposition]] (example of) — An application of the SVD to efficiently solve linear systems.
- [[Diagonalization]] (related to) — It diagonalizes the linear system to make the solve trivial.
