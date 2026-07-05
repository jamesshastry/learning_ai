---
type: Lecture Notes
title: "Implementing the Shooting Method for Eigenvalue Boundary Value Problems"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "39"
video: https://youtube.com/watch?v=39L6Hn_XIpA
tags: [shooting-method, eigenvalue-problem, boundary-value-problem, bisection, schrodinger-equation, logic-structure, flowchart, convergence]
timestamp: 2026-07-05T00:00:00Z
---

# Implementing the Shooting Method for Eigenvalue Boundary Value Problems

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=39L6Hn_XIpA)

## TL;DR
This lecture walks through actually coding the shooting method to find the first five eigenfunctions and eigenvalues of a boundary value problem — here the Schrödinger equation with an upside-down-parabola potential. Because doubling the launch angle just rescales the solution, the parameter that is varied is the eigenvalue beta rather than the launch angle. The key deliverable is the logic structure: two nested for loops (one over the five modes, one over beta values) containing two if statements (one to detect convergence within tolerance and break, one to update beta via bisection). The lecture stresses sketching a flowchart and understanding the logic before writing any code.

## Key Takeaways
- The shooting method is applied to an eigenvalue problem: the second-order Schrödinger equation is rewritten as a first-order system with boundary conditions x1(1) = 0 and x1(-1) = 0, and solved on the finite domain from -1 to 1.
- Unlike the classic shooting method, you do NOT vary the launch angle — doubling the angle just produces the same shape twice as big, so instead you vary the eigenvalue parameter beta, which actually changes the shape of the solution.
- There is a whole family of solutions: each successive eigenfunction adds one more zero crossing (mode 1 has none, mode 2 has one, mode 3 has two, and so on), matching known quantum-mechanics "particle in a box" results.
- Before coding, you must design the logic structure — two nested for loops (outer over the 5 modes, inner over beta) with two embedded if statements (one to break on convergence, one to update beta), ideally drawn as a flowchart first.
- Convergence is judged by a tolerance (here 10^-4): if launching from one side lands on the other boundary within tolerance, you break out of the beta loop; otherwise you keep updating beta.
- Beta is refined by bisection: lower beta step by step until you overshoot past zero, then step back and halve the beta increment (d-beta) repeatedly to zero in on the eigenvalue.
- Moving to the next mode resets d-beta back to one and starts the search from the just-found beta lowered by 0.1; a (-1)^(mode+1) sign term flips whether you are approaching the solution from above or below.
- The final solution is normalized so the area under the square of the eigenfunction is one across the domain; simulation gives these solutions even when no analytic form exists for more complex potentials.

## Detailed Notes

### The Boundary Value Problem to Solve [00:07-02:16]
The lecture begins implementing the shooting method to build an algorithm that finds eigenfunctions and eigenvalues of a boundary value problem [00:07]. The example is the Schrödinger equation, which arises in quantum mechanics and in guided waves and waveguides in electrodynamics [00:33]. It has two derivatives in x, a function n(x) (the "potential" from the quantum-mechanics viewpoint), and an eigenvalue beta [00:44]. The goal is to find the first five eigenvalues (beta 1 through beta 5) and their corresponding eigenfunctions [01:01]. The potential is an upside-down parabola with a maximum of one at the origin, dropping to zero at plus and minus one and zero everywhere else [01:12]. The true boundary conditions go to zero at plus and minus infinity, which cannot be simulated directly, so for these examples they are simplified to be exactly zero at x = 1 and x = -1 on a finite domain [01:26].

### Rewriting as a First-Order System [02:16-03:08]
As always, the second-order differential equation is rewritten as a system of two first-order equations [02:16]. In the new coordinates, x1 and x2 are the function and its derivative [02:42]. The boundary conditions become x1(1) = 0 and x1(-1) = 0 [02:50]. So the problem is this first-order system with those two boundary conditions [03:00].

### Varying Beta Instead of the Launch Angle [03:08-04:09]
Normally the shooting method changes the launch angle to see where the trajectory lands on the other side [03:08]. But this is an eigenvalue problem, and doubling the launch angle from a to 2a just produces the same shape twice as big [03:17]. So instead of changing the launch angle, you change the parameter beta — the eigenvalue — because that is what actually changes the shape of the resulting function [03:36]. The aim is to launch from zero on one side and land at zero on the other, finding a non-trivial solution (the trivial x = 0 solution is easy but useless) whose area under the curve is normalized to one [03:44].

### Building Intuition by Varying Beta [04:09-06:06]
Simulations launching at zero show what happens as beta changes [04:09]. For beta = 98 the solution comes up, over, and lands above zero; for beta = 95 it lands below zero — so the correct beta lies somewhere between 95 and 98 [04:32]. There are many solutions: between beta = 85 and 95 a second solution appears where the curve comes up, turns down, and comes back up above zero [05:04]. The first solution has no zero crossings on the way over; the second has one zero crossing; the third comes up, down, up with two crossings [05:41]. As beta is lowered, you find the first solution, then a second, third, fourth, and more — a multitude of solutions to search for [06:04].

### Designing the Logic Structure [06:06-09:12]
Before programming, you estimate what the algorithm must do [06:37]. You need a for loop to walk through beta values, keep changing beta to find the solution [06:42]. Inside are two if statements: the first asks whether a solution was found (did you land on the boundary within a tolerance such as 10^-5, 10^-6, or 10^-4?) and if so break out of the loop [06:57]; the second tells you how to change beta [07:22]. Beta is lowered until you pass through zero, and if you go too far you come back up and perform a bisection to zoom in on the beta value [07:30]. Because the task is to find the first five solutions, there are actually two for loops: an outer loop over the five modes and an inner loop over beta, with the two if statements inside [08:13]. You should know all of this ahead of time — it is very difficult to write a program if you do not know how many for loops and if statements you need or where they go, so first gain enough understanding (partly by simulating the system) to build it [08:42].

### The Flowchart / Flow Structure [09:12-10:35]
The logic is drawn as a flow diagram [09:12]. Start with initial setup: pick a launch angle A, then choose beta — this is the beta loop, where you walk through and keep updating the beta value [09:23]. First choose a beta, solve the differential equation (march from the left to the right side of the domain), then an if statement asks whether you got the correct beta [09:41]. If correct, break out of the loop, come back out, and pick a different value of beta for the next mode [09:56]; if not converged, update beta and stay in the beta loop until you find a solution [10:05]. Having a flowchart like this before programming is important — do not just start programming; set up the logic structure first [10:18].

### Setting Up the Code: Right-Hand Side, Tolerance, Domain [10:35-12:11]
The code starts by defining the right-hand side — the first-order system of differential equations, with beta and with n picked to be a constant (100) instead of the parabola [10:35]. A tolerance is defined for knowing you have the right solution when you hit the other side; you never hit it exactly but within some tolerance, picked here as 10^-4 (adjustable) [10:59]. Colors are chosen to plot the five solutions [11:18]. The launch angle A is set to one; because the system is linear, A can be anything — doubling it gives the same solution with different area under the curve — so one is a generic choice [11:27]. The launch condition starts at zero with angle A on the domain -1 to 1 [11:48], and a linear space of a thousand points is defined across the domain so the solution has a thousand points [11:58].

### The Main Loops and Convergence Check [12:11-15:08]
The code starts with a beta-naught starting value of 100 and keeps lowering it (recall 98 was above, 95 was below) [12:11]. The first for loop is the modes loop, running one to six so that in Python it iterates 1, 2, 3, 4, 5 to find five functions [12:33]. Within it, beta is set to the starting value (100 initially), and d-beta — the amount by which beta changes — is picked initially as one, so beta walks down 100, 99, 98, 97 [12:55]. The inner for loop updates beta values: first call the differential equation solver to launch and get to the other side [13:20]. Then the first if statement asks whether you landed at zero within the 10^-4 tolerance; if so, break — that is a solution, and you go look for the next beta [13:35]. If not, the second if statement updates beta: if you are above, lower it (100, 99, 98...), and once you go below zero, come back up to where you were and cut d-beta in half — bisecting to zero in on the eigenvalue [14:00].

### Advancing Modes and the Sign-Switch Trick [15:08-17:24]
Once a solution is found, you look for the next one below it: if the solution was at 97, set the new beta start to that value lowered by 0.1, reset d-beta back up to one, and repeat the process for the second mode, then the third [15:08]. One extra piece is a (-1)^(mode+1) term: for the first mode you approach the solution by lowering beta and coming down on it, but for the second mode you come up on it as beta lowers [15:53]. This term tracks whether you are coming up or down on the solution — the sign changes between modes — so you know whether to be above or below when deciding to lower beta [16:12]. Understanding this logic structure (two for loops with two embedded if statements) teaches a lot about both coding and the infrastructure needed [16:53]. At the very end, the solution is normalized so the area under the square of the function is one across the domain [17:13].

### Results and Why Simulation Matters [17:24-19:06]
The solutions are the first eigenfunctions — the "particle in a box" from quantum mechanics — with the first mode in cyan, the second (yellow) adding a zero crossing, and each additional mode adding another zero crossing, consistent with quantum mechanics and Sturm-Liouville theory but obtained purely from simulation [17:24]. With this architecture you can solve very sophisticated boundary value problems and eigenvalue solves [17:50]. For simple cases like the particle in a box you can find analytic solutions, but for more complex potentials or eigenvalue problems no analytic solution exists, so you must rely on a simulation engine like this [18:04]. The main responsibility is creating the architecture, logic structure, and flow that recursively searches for solutions — sketch the logic first, then build the code around it [18:29]. The lecture closes having implemented the shooting routine and done convergence studies on it [18:53].
