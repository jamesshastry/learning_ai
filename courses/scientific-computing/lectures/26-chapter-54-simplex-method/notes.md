---
type: Lecture Notes
title: "The Simplex Method for Solving Linear Programs"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "26"
video: https://youtube.com/watch?v=ZzhBMSrgF_c
tags: [simplex-method, linear-programming, basic-feasible-solution, simplex-tableau, slack-variables, pivoting, gaussian-elimination, optimality-condition]
timestamp: 2026-07-05T00:00:00Z
---

# The Simplex Method for Solving Linear Programs

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=ZzhBMSrgF_c)

## TL;DR
The Simplex method is the underlying algorithm that makes a linear program actually solve — it walks from one feasible solution to another while improving the objective function. Because a linear program has n variables but only M constraints, the system is underdetermined with infinitely many solutions; the method fixes n-M non-basic variables to zero, uses M basic variables to satisfy the constraints, and repeatedly eliminates (like LU decomposition) to march toward the optimal basic feasible solution. Optimality is reached when the reduced costs satisfy the theorem's condition, and the whole procedure is built into Python, MATLAB, and most languages.

## Key Takeaways
- The Simplex method is the algorithm beneath the linear program: it takes one feasible solution and moves to another feasible solution while improving (minimizing) the objective function.
- A linear program with n control variables and only M constraints is essentially an underdetermined system, so it has an infinite number of feasible solutions to choose from.
- The variables are split into M basic variables (enough to satisfy the M constraints) and n-M non-basic variables that are "free to play with."
- A basic feasible solution is formed by setting the n-M non-basic variables to zero — putting in as many zeros as possible — leaving the M basic variables to do all the work of satisfying the constraints.
- The Simplex Tableau organizes the constraints (and the objective function) so that Gaussian-elimination / LU-style row operations can transform one basic feasible solution into the next.
- Pivoting on a non-basic variable (e.g., X4) via elimination brings it into the basis and drops another variable out, lowering the objective (in the example f goes from 8 to 6).
- The optimality theorem: if a basic feasible solution satisfies the reduced-cost condition (c-values times x greater than zero for all j), the solution is optimal; the process is not really an iteration but a progressive LU-like transformation.
- The technique is powerful, general, and built into Python, MATLAB, and nearly all programming languages, making it easy to use in practice.

## Detailed Notes

### From Linear Programs to the Simplex Method [00:08-01:19]
The previous lecture sketched how linear programs work — introducing extra "slack" variables so a constrained optimization problem with linear constraints and a linear objective function can be solved [00:10]. That lecture mainly showed how to *set up* the problem, not how solutions are actually found [00:43]. The Simplex method fills this gap: it is the underlying algorithm that, once you have a feasible solution, tells you how to improve it by walking from one feasible solution to another so the objective function gets better [00:48]. The entire idea is to take one feasible solution and get to another, improving as you go [01:05].

### The Underdetermined Structure of a Linear Program [01:19-02:05]
The key observation about the setup is that there are n control variables but only M constraints [01:27]. With fewer constraints than variables, the system is underdetermined, meaning there is in some sense an infinite number of available solutions [01:36]. The challenge is finding the *best* solution out of infinitely many, which the method handles using a construct called the Simplex Tableau [01:59].

### Basic vs. Non-Basic Variables [02:05-03:35]
To make progress, focus on M of the n variables — call them X1 through X of M [02:16]. One way to think about it: lock in X1 through X of M to satisfy the constraints, leaving the remaining variables (X of M+1 through X of n) free to play with because the system is underdetermined [02:44]. This partition uses Gaussian elimination — really more like the LU decomposition done earlier — to find a good representation of the solution [03:10]. The first M variables are the **basic variables** (all that is needed to satisfy the M constraints), and the M+1 to n variables are the **non-basic variables**, free to be manipulated to improve the minimization of the objective function [03:25].

### Building a Basic Feasible Solution [03:35-05:10]
The problem is rewritten in Gaussian-elimination form, starting by setting all non-basic variables (X of M+1 through X of n) to zero because the system is underdetermined [04:19]. This produces a **basic feasible solution** — one with as many zeros as possible [04:34]. With M constraints and n variables, you pick n-M variables to be zero and let X1 through X of M do all the work of satisfying the remaining constraints, reducing the problem to an M-by-M system with M control variables [05:01].

### The Simplex Tableau [05:10-06:44]
The Simplex Tableau is created much like the abstract form used for Gaussian elimination [05:13]. It lays out the basic variables (X1 through X of M) and the non-basic variables together with their values and the constraint right-hand sides [05:30]. Rewriting each variable, X1 equals its right-hand side plus/minus a sum of the non-basic variables — the underdetermined system with infinitely many solutions expressed compactly [05:48].

### Writing the Objective in Terms of Non-Basic Variables [06:44-08:04]
Beyond just satisfying constraints, the goal is to minimize the objective function f, now written as a function of the variables in this new representation [06:26]. It becomes F0 (the value in terms of the basic variables) plus contributions from the non-basic variables [06:42]. The idea is to use the non-basic variables to lower f [06:56]. This leads to the theorem on the improvement of basic feasible solutions: starting from a non-degenerate basic feasible solution, you can construct the next feasible solution, and optimality is guaranteed when a basic feasible solution satisfies the condition c-of-j times x-of-j greater than zero for all j [07:11].

### Pivoting Through Tableaus to Improve f [08:04-10:15]
Returning to the example tableau, the procedure works like LU: use a non-basic variable such as X4 to create zeros via row elimination and improve the objective function [08:14]. Initially the three basic variables X1, X2, X3 are nonzero, the non-basic variables are zero, and f takes the value 8 [08:44]. Starting with X4 (then X5, and so on), row elimination is performed just as in LU or Gaussian elimination [09:07]. A multiplying factor — like the one stored in LU — shows up where an identity used to be, eliminating the entry to zero [09:32]. In the new tableau, X4 is now 2 and X1 has been driven to zero, giving a new basic feasible solution with f = 6 [09:48].

### Marching to the Optimal Feasible Solution [10:15-11:36]
The process repeats: with three constraints there are always three nonzero X's, and the tableau structure finds *which* three variables to use to lower f [10:16]. Progressing from one basic feasible solution to the next — not really an iteration scheme but LU-like changing of rows and columns and elimination — drives f down (here to 6) [10:41]. This sets up an architecture for walking through feasible solutions to the best (optimal) basic feasible solution [10:56]. The Simplex method is the heart of the linear program, a progressive technique for constrained optimization problems, and it is built into Python, MATLAB, and almost all programming languages, making it easy to use [11:08].
