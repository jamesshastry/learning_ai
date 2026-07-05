---
type: Lecture Notes
title: "Computing Operator Spectra with Spectral Methods (Floquet-Fourier-Hill)"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "61"
video: https://youtube.com/watch?v=2ss-156mErE
tags: [eigenvalue-problems, spectral-methods, floquet-theory, fourier-expansion, differentiation-matrices, hill-method, mathieu-equation, operator-spectra]
timestamp: 2026-07-05T00:00:00Z
---

# Computing Operator Spectra with Spectral Methods (Floquet-Fourier-Hill)

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=2ss-156mErE)

## TL;DR
Computing the spectra (eigenvalues and eigenvectors) of a linear differential operator reveals essentially everything about a linear problem, because the operator encapsulates the physics and its eigenfunctions form the basis for expanding the system. This lecture develops the Floquet-Fourier-Hill method: expand every (periodic) coefficient function of the operator in a Fourier series, invoke Floquet theory to write bounded periodic solutions with a Floquet multiplier, and turn the eigenvalue problem into a discretized matrix eigenvalue problem parameterized by the Floquet exponent mu. Worked examples on operators from the nonlinear Schrödinger equation and the Mathieu equation show the method gives exponentially convergent, highly accurate spectra far more cheaply than finite differences.

## Key Takeaways
- For linear problems the operator L contains all the information about the problem — its eigenvalues and eigenvectors "tell you everything," and its eigenfunctions set up the basis functions used to expand and solve PDEs.
- Sturm-Liouville-type problems sometimes admit analytic spectra, but generic differential operators with non-constant coefficients must be solved computationally.
- Finite differences can compute spectra but converge only algebraically (polynomially); spectral methods converge exponentially, achieving high accuracy with far fewer data points.
- Step one of the method: any coefficient function f0, f1, f2 (the functions multiplying each derivative term) can be expanded in a Fourier series, with coefficients obtained as projections onto the Fourier modes via an FFT.
- Step two: Floquet theory states bounded solutions of periodic problems have the form of a Floquet multiplier (an exponential e^{i·mu·x}) times a periodic function f(x), where mu lies in an interval 0 to 2π/L — the same structure as Bloch modes in solid-state physics.
- Differentiation in Fourier space becomes multiplication: each derivative drops down a power of the wavenumber, so the discretized operator's entries are the projection coefficients times that term raised to the kth power.
- The practical recipe is: pick a domain and grid, Fourier-transform each coefficient function to a chosen tolerance, load the resulting coefficients into a matrix operator, add the derivative terms, and call an eigenvalue solver.
- Worked examples (linearized nonlinear Schrödinger operators L+ and L-, and the Mathieu equation) recover discrete modes accurate to 3-5 digits and reproduce the Mathieu instability "tongues" numerically, cheaply and accurately.

## Detailed Notes

### Why Compute Operator Spectra [00:05-01:10]
This is the final application of spectral theory: computing the spectra of operators using a method based on the Fourier transform, called the Floquet-Fourier-Hill method [00:05]. Computing spectra matters because, for linear problems, the operator itself contains all the information you need — it encapsulates the physics [00:17]. The problems considered look like Sturm-Liouville problems, but the goal is to compute generic spectra of linear operators [00:33]. This is restricted to linear problems, and unless L is simple you cannot write down analytic solutions, yet you still want the spectra because the eigenvalues and eigenvectors tell you everything about the problem and set up the basis functions used to expand the system for solving and characterizing PDEs [00:40].

### Operators, Analytic Limits, and Accuracy [01:07-01:51]
The operator L here is a differential operator with non-constant coefficients [01:12]. For a restricted class — especially Sturm-Liouville-type equations — you can analytically write down the spectra, but generically computing the spectra and modes (the eigenfunction expansion) is very difficult and must rely on computation [01:19]. Finite differences can work, but they are not nearly as accurate as spectral methods, motivating the use of spectral methods to compute the spectra [01:37].

### Step One — Fourier Expansion of Coefficient Functions [01:48-02:48]
The method rests on the observation that any coefficient function (f0, f1, ..., fm) can be expanded in a Fourier series [01:51]. Working on a 2π-periodic domain, there is a Fourier transform pair, and in discrete form the loading coefficients are just projections of the function against the Fourier modes [02:03]. Computing these projections requires an integral, which is exactly what an FFT does for you [02:20]. Each function f0, f1, f2 sits in front of a derivative term (f1 before the first derivative, f2 before the second, and so forth), and each can be expanded as a set of Fourier modes — this observation is the first step [02:31].

### Step Two — Floquet Theory and the Floquet Multiplier [02:48-04:06]
The second step comes from Floquet theory, which says all bounded solutions of this periodic form are an exponential with mu times a periodic function f(x) [02:48]. This applies to periodic (periodically extended) problems, exactly the setting for computing the spectra, and mu lies in the interval 0 to 2π/L [03:03]. The factor e^{i·mu·x} is called the Floquet multiplier and its exponent is the Floquet exponent [03:21]. In solid-state physics this appears as Bloch modes or Bloch structures, useful for periodic material structures and for determining the stability of periodic orbits [03:31]. Floquet theory plays a role because everything is expanded in Fourier modes, which assumes periodicity [03:53].

### Building the Discretized Eigenvalue Problem [04:06-05:51]
The Fourier expansion is applied to the periodic part f(x), and the Floquet exponent is brought inside the expansion [04:06]. The expansion coefficient is recognized as an inner product of the original function against the mode — a projection into Fourier space [04:32]. The linear operator is then reconstructed by expanding each coefficient in terms of the Floquet-exponent representation, with mu given as 2π·m/L and the coefficients f(x) [04:48]. This yields the discretization of the eigenvalue problem as a function parameterized by mu in terms of the Fourier coefficients (the f-hats) [05:09]. After manipulation, the operator's entries are the projection coefficients times a term raised to the kth power; this power comes from differentiation, since each derivative drops down a power [05:22]. This gives a representation of the operator in Floquet-Fourier space [05:44].

### Hill's Equation and the Method Name [05:51-06:20]
Hill's equation refers to equations with periodic coefficients — exactly the context here, where the functions f0, f1, and so on are periodic with period length L [05:51]. Expanding the Hill equation using Fourier modes and Floquet theory is where "Hill" enters, giving the full Floquet-Fourier-Hill method [06:07].

### Worked Example — Nonlinear Schrödinger Operators [06:20-09:46]
Two example operators arise as linearizations of the nonlinear Schrödinger equation, with non-constant coefficients involving hyperbolic secant squared (a factor of 6 and 4 in front) [06:20]. The term in front of the constant is f0, there is no first-derivative term so f1 is zero, and the term in front of f2 is negative one, with no higher terms [06:42]. The first step is to Fourier-transform these coefficient functions and stack them up: pick a domain inside 40, chop it into 200 points, and use a tolerance of 10^-8 [07:08]. Using Python, compute the integral of the projection of the secant onto the Fourier-mode basis for the different cosine modes, yielding all the coefficients of the Fourier-mode expansion of the hyperbolic-secant-squared function [07:27]. With those a-of-n coefficients, build and populate a matrix operator — placing a(j-1) coefficients along the linearized matrix — all coming from the f0 expansion [08:12]. Then add the two derivative terms in x plus the constant term with the A-matrix built in, and call an eigenvalue solver [08:57]. Solving for the first or second operator gives the spectra: L+ shows discrete eigenvalues plus a continuous set of modes, and L- shows one discrete mode with the rest continuous [09:38].

### Accuracy of the Computed Modes [09:46-11:12]
Inspecting the discrete modes, the first L+ mode has value -3.001, so it hits the exact value of -3 to within 10^-4 [10:03]. A zero mode (shaped like hyperbolic secant) is captured to about three digits, and another zero mode is accurate to 10^-5 [10:21]. These are among the most accurate spectra computations possible; finite differences would need significantly more data points to reach this accuracy because they converge only algebraically, whereas the spectral method converges exponentially — the key reason to leverage Fourier modes [10:38].

### Second Example — The Mathieu Equation [11:12-13:34]
The Mathieu equation is a famous problem where the oscillation is parameterized by frequency omega and strength Q [11:12]. Its operator has f = 2·c·Q·cos(omega·x), which explicitly contains two frequencies (complex-conjugate pairs e^{±i·omega·x}), with f1 zero and f2 negative one [11:26]. The procedure scans across Q values and across different mu values, with omega set to two [11:47]. In the code, f0 is projected onto the chosen Fourier modes, the linear operator is constructed, and an eigenvalue solver computes the spectra in the Fourier domain using Floquet theory [12:08]. Scanning across the parameters reproduces the Mathieu instability tongues — pictures familiar from studying the equation [12:36]. Asymptotic expansions capture the behavior near Q close to zero, but the full picture can be obtained numerically, rapidly, accurately, and cheaply, beyond what is feasible analytically [12:49].

### Wrap-Up — Spectral Methods for Operator Learning [13:34-14:24]
This spectral approach targets the spectral-representation eigenvalue problem at the heart of understanding a PDE or evolving system: once you have the spectra and eigenfunctions, you know everything about your system [13:34]. This is the basic idea of eigenvalue/eigenvector decomposition, obtained here very accurately and cheaply via the Floquet-Fourier-Hill method [13:47]. This also ends the treatment of spectral methods, which are powerful, computationally efficient, very accurate techniques usable across a wide variety of applications [14:07].
