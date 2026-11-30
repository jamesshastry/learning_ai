---
aliases: ["FEM", "finite elements", "interpolating function", "element", "Finite Element"]
tags: [finite-element-method, pde, interpolation, finite-elements]
type: concept
first_seen: scientific-computing/62
sources:
  - course: scientific-computing
    lecture: "62"
    timestamps: ["00:11", "07:09", "24:08"]
  - course: scientific-computing
    lecture: "62"
    timestamps: ["07:53", "13:16", "24:08"]
  - course: scientific-computing
    lecture: "63"
    timestamps: ["00:06", "15:59"]
---
# Finite Element Method

A general PDE-solving method, and the industrial workhorse, that discretizes a domain into a mesh of polygons, defines interpolating functions on each patch, and assembles them into an Ax = b system to handle complex geometries and boundary conditions.

## Key Points from Sources

- **scientific-computing Lecture 62**
- **scientific-computing Lecture 62**
- **scientific-computing Lecture 63**

## Related Concepts

- [[Mesh Generation]] (composes) — Mesh generation is the first step of the finite element method.
- [[Finite Difference Method]] (contrasts with) — FEM handles complex geometries where finite differences struggle, but is slower.
- [[Spectral Method]] (contrasts with) — Spectral methods are preferred for simple domains; FEM for complex ones.
- [[Simplex Element]] (example of) — A simplex element is the simplest linear finite element.
- [[Lagrange Polynomial Coefficients]] (related to) — Elements are compactly represented using Lagrange polynomial coefficients.
- [[Simplex Element]] (composes) — Simplex elements are the simplest finite elements used to tile the domain.
- [[Weak Form]] (related to) — FEM relies on the weak form so simple elements can handle second-order PDEs.
