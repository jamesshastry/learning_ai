---
type: Lecture Notes
title: "Linear Programming and Constrained Optimization in Python"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "25"
video: https://youtube.com/watch?v=mbbMUNC2NMY
tags: [linear-programming, constrained-optimization, slack-variables, feasible-region, linprog, scipy-optimize, objective-function]
timestamp: 2026-07-05T00:00:00Z
---

# Linear Programming and Constrained Optimization in Python

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=mbbMUNC2NMY)

## TL;DR
Linear programming solves constrained optimization problems where both the objective function and the constraints are linear in the control variables. Inequality constraints are converted to exact equalities by adding positive slack variables, which carve out a feasible region whose corners contain the optimal solution (the fundamental theorem of linear programming). Once the problem is cast into matrices A, b, and c, SciPy's `linprog` solves it in a single call.

## Key Takeaways
- Constrained optimization minimizes a function subject to constraints on the control variables — unlike unconstrained optimization, you cannot just run gradient descent.
- Constraints can be exact equalities (`f(x) = 0`) or inequalities (`g(x) > 0`), and they encode physical reality such as gases needing positive densities or mass being positive.
- The generic linear program is written in linear-algebra form: minimize `cᵀx` subject to `Ax = b` with all `x ≥ 0`.
- Inequality constraints (`Ax ≤ b`) are turned into equalities by introducing positive slack variables `y1` through `yM`, one per constraint.
- With M constraints on N variables the system is underdetermined, giving infinitely many feasible solutions; the goal is to find the best one.
- The fundamental theorem of linear programming guarantees that if a feasible solution exists, a basic feasible solution exists (with as many variables set to zero as possible), and an optimal feasible solution implies an optimal basic feasible solution.
- Setting slack variables to zero defines lines in parameter space whose intersection bounds the feasible region; the optimum sits at a corner of that region.
- In practice you just build matrices A, b, and c and call `linprog` from `scipy.optimize` — almost every code package has it built in.

## Detailed Notes

### From Unconstrained to Constrained Optimization [00:08-01:55]
The lecture shifts to optimization with constraints, introducing linear programming as one of the most standard ways to solve constrained optimization [00:19]. As the name implies, linear programs have linear constraints together with a linear objective function of the control variable [00:28]. Unlike the previous unconstrained work, we now have constraints on the control variables: we start with something we want to minimize, but now "subject to" a condition [00:52]. Constraints such as `f(x) = 0` (an equality) or `g(x) > 0` (an inequality) let us enforce reality — for example, when solving for optimal concentrations of gases in a mixture, all gases must have positive densities, since an unphysical negative density is not allowed [01:23]. Constraints help find models where mass is positive and concentrations are positive [01:48].

### The Generic Linear Model [01:55-03:37]
The model is a linear objective with constraints, which is exactly the architecture linear programming handles [02:00]. The first line is what we minimize: a linear combination of the control variables with given constants `c1` through `cn` [02:10]. We must choose `x1, x2, ..., xn` to minimize this. This is harder than unconstrained optimization, where gradient descent alone would suffice; here there may be M exact constraints (held exactly, not inequalities) plus inequalities such as all `x1` through `xn` being greater than zero [02:39]. Written in linear-algebra form, the problem becomes: minimize `cᵀx` (with `c` the constants acting on `x`) subject to `Ax = b`, with all values of `x` positive (`≥ 0`) [03:13]. This is the generic linear model to work with [03:32].

### Slack Variables and Inequality Constraints [03:37-05:00]
Many constrained optimization problems are formulated with inequality constraints, where M equations are each less than or equal to some constant `b` [03:42]. These are solved by introducing slack variables: for each of the M constraints, a slack variable `y1` through `yM` is added to convert an inequality into an equality [04:03]. The slack variables must all be positive for the inequality to hold [04:24]. This gives extra variables and, since M constraints on N variables form an underdetermined system, a lot of flexibility — many feasible solutions to choose from out of an infinity of possibilities [04:36]. The task is to find the ones best for the problem [04:49].

### The Fundamental Theorem of Linear Programming [05:00-06:11]
The slack-variable setup leads to the fundamental theorem of linear programming [05:05]. Given a linear program in this form, if there exists a feasible solution there also exists a basic feasible solution [05:16]. A feasible solution simply satisfies all the constraints [05:26], whereas a basic feasible solution exploits the underdetermined system by setting as many variables to zero as possible [05:33]. Likewise, if there is an optimal feasible solution, there is an optimal basic feasible solution — again with as many zeros as possible [05:45]. This structures how the slack variables are used: not only to find feasible solutions, but to find the ones with the most zeros, which are the most interpretable [05:57].

### A Worked Example and the Feasible Region [06:11-08:30]
A concrete example minimizes `-2x1 - x2` subject to three constraints and to `x1, x2` being greater than zero [06:20]. Because there are three constraints, three slack variables `x3, x4, x5` are added, all required to be positive, turning the inequalities into equalities and expanding the problem from two variables to five [06:36]. Setting each slack variable to zero (`x3 = 0`, `x4 = 0`, `x5 = 0`) defines dotted lines in the `x1`–`x2` parameter space [07:10]. These lines set the boundaries of the feasibility region — the gray box into which the slack variables constrain everything [07:44]. Evaluating the function across this box, the corner where `x3 = x4 = x5 = 0` is the solution [07:57]. Inside the region the slack variables are nonzero (feasible but not basic feasible); walking to the edge of the box gives the basic optimal feasible solution, with value 1.5 [08:16].

### Setting Up and Solving with linprog [08:30-11:04]
To set this up as a linear program, the basic architecture is `Ax ≤ b`, converted with slack variables into equality form [08:35]. The three original constraints, extended to the five variables including slack variables, become equalities for `x1` through `x5` [09:15]. The job is to define matrix A (where `x` now runs all the way to `x5`), along with b and c [09:26]. Once you have A, b, and c, using linear programming from `scipy.optimize` is easy: bring in `linprog`, set up the matrices, and call it with c, A, and b to get the answer [09:48]. The solver searches through the feasibility sets, finds the optimal feasible solution, and always tries to return the basic optimal feasible solution — which is why it does not report values for `x3, x4, x5`, assuming they can be driven to zero at the end [10:16]. If a problem fits this constraint structure, linear programming is very easy to implement because almost any code package already has it built in [10:52]. This serves as the first introduction to constrained optimization problems [11:01].
