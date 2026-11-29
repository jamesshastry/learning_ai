---
aliases: ["diffusion equation", "heat equation", "hyper-diffusion equation", "diffusion", "u_t = u_xx + u_yy", "2D heat equation"]
tags: [heat-equation, pde-solvers, diffusion, high-order-derivatives, pde, spectral-methods]
type: concept
first_seen: scientific-computing/49
sources:
  - course: scientific-computing
    lecture: "49"
    timestamps: ["03:44", "10:53"]
  - course: scientific-computing
    lecture: "52"
    timestamps: ["02:29", "04:36", "05:24"]
  - course: scientific-computing
    lecture: "53"
    timestamps: ["01:40", "02:15"]
  - course: scientific-computing
    lecture: "60"
    timestamps: ["04:06", "06:19"]
  - course: scientific-computing
    lecture: "75"
    timestamps: ["00:12", "00:43"]
---
# Heat Equation

A PDE with a second spatial derivative (heat/diffusion) or a fourth spatial derivative (hyper-diffusion) whose CFL number scales as delta t over delta x to a power equal to the derivative order.

## Key Points from Sources

- **scientific-computing Lecture 49**
- **scientific-computing Lecture 52**
- **scientific-computing Lecture 53**
- **scientific-computing Lecture 60**
- **scientific-computing Lecture 75**

## Related Concepts

- [[Chebyshev Differentiation Matrix]] (related to) — Its second space derivative is discretized into a differentiation matrix.
- [[Time Stepping Stencil]] (example of) — Serves as the primary example for marching a PDE solution forward in time.
- [[One-Way Wave Equation]] (contrasts with) — Its second/fourth derivative gives a harsher CFL scaling than the wave equation.
- [[Euler Method]] (example of) — Euler for the heat equation is stable only for CFL number at most one half.
- [[Advection-Diffusion Equation]] (part of) — Forms the diffusion term in a combined advection-diffusion PDE.
- [[Laplacian Operator]] (related to) — The right-hand side of the heat equation is the Laplacian applied to u.
- [[Laplacian Operator]] (composes) — The right-hand side of the heat equation is the Laplacian times D.
- [[Gaussian Filter]] (related to) — Solving the heat equation is equivalent to applying a Gaussian filter.
- [[Image Denoising]] (example of) — The heat equation acts as a band-pass filter to remove image noise.
