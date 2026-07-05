---
type: Lecture Notes
title: "Genetic Algorithms for Derivative-Free Optimization"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "27"
video: https://youtube.com/watch?v=tCFSTYVoy30
tags: [genetic-algorithms, evolutionary-optimization, survival-of-the-fittest, generations, differential-evolution, derivative-free, curve-fitting, least-squares]
timestamp: 2026-07-05T00:00:00Z
---

# Genetic Algorithms for Derivative-Free Optimization

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=tCFSTYVoy30)

## TL;DR
Genetic algorithms are a derivative-free, population-based search technique for optimization: you start with many guessed solutions, evaluate their fitness, keep the best ones, and perturb them to generate new guesses over successive generations. This "survival of the fittest" iteration hopefully converges toward an optimum without any gradient information. The lecture demonstrates the method by fitting a cosine model to data and compares a hand-written implementation with Python's built-in `differential_evolution`.

## Key Takeaways
- A genetic algorithm starts with many guessed solutions, evolves and perturbs them, keeps the fittest, and discards the worst — building new guesses off the survivors.
- The method requires NO derivative information; it is a pure search procedure suited to n-dimensional, possibly nonlinear functions.
- It is especially powerful for very difficult, high-dimensional optimization problems where the landscape of the objective function `f(x)` is poorly understood.
- The core loop starts with M guesses, evaluates `f(x)` for each, keeps the best P, and discards the rest — then generates new guesses from those P survivors.
- One "generation" is a full round of guessing, scoring, keeping, and discarding; iterating over generations should keep improving the best solution.
- In the worked example, 80 guesses per generation are tried, the best 40 (lowest least-square error) are kept, and this repeats for up to 1000 generations.
- Python's `differential_evolution` implements this: you supply the function, the data, and lower/upper bounds on the guessed parameters.
- Genetic algorithms are slow and their convergence is very hard to prove, but they work in practice and are commonly used on hard problems.

## Detailed Notes

### What a Genetic Algorithm Is [00:07-01:19]
The lecture introduces genetic algorithms as one more optimization technique [00:12]. The idea is to start with some guessed solutions and then evolve, perturb, or "warp" them [00:24]. You try different solutions, keep the ones that do best (the "fittest"), discard the worst, and then perturb the best solutions to try new ones off of them, walking yourself into the solution [00:35]. Crucially, this does not rely on derivative information — it is a search procedure for n-dimensional spaces that can handle nonlinear functions [00:52]. It is a powerful, commonly used technique for difficult optimization problems where you lack derivative information and may or may not have constraints; the idea is simply to try lots of things, find the best solutions, and build off them [01:05].

### The Basic Procedure: Guess, Score, Keep, Repeat [01:19-03:18]
The goal is to minimize some function `f(x)` [01:25]. You take guesses of `x` values, which can be random guesses or informed guesses constrained by knowledge of your system — even just a vector of random numbers for the control variables [01:30]. Since you may not understand the objective-function landscape and not know where to start, rather than starting with one guess you start with many (e.g., a thousand) and see which work well [01:57]. You begin with M guesses, where M may be fairly large, and evaluate the value of `f(x)` for each [02:20]. You keep the best P and throw away the rest from P+1 to M — for instance, try 100 guesses, keep the 20 best, discard 80, then guess based partly on the surviving 20 [02:38]. The instructor notes there is a lot of interesting architecture around how you modify survivors into new guesses — an art in itself — but only a basic overview is given here [03:03].

### Worked Example: Fitting a Cosine Model [03:18-05:31]
The example fits data with the model `a·cos(bx) + c`, the same problem previously solved with the Nelder-Mead method two lectures earlier, where a, b, and c are unknown [03:31]. Now it is solved with a genetic algorithm using a thousand generations — each generation being one round of guessing, producing results, keeping some, and throwing some out [03:50]. It is an iterative procedure over generations, and hopefully each generation keeps improving; this "survival of the fittest" means the best guesses keep surviving and improving toward an optimal solution [04:03]. The setup picks 80 trials (guesses) per generation and keeps the best 40 (the top half), using them as the basis for the next round [04:15]. Initialization starts from a guess (a starting near 12, drawn partly from the earlier Nelder-Mead `minimize` result) plus added random numbers, producing 80 guesses to search for the optimal a, b, and c [04:52].

### Inside the Loop and the Evaluation Step [05:31-06:53]
The full algorithm is available on the GitHub page and can simply be run [05:33]. The code loops through a thousand generations; in each generation it generates guesses and evaluates how well each guess fits [05:41]. The evaluation takes each guess, fits it, and computes a score — the least-square fit score [05:49]. The guesses are sorted and the best 40 (lowest least-square error) are kept from the 80 [05:56]. From those survivors you obtain new values of a, b, and c, then randomly generate new guesses off of them, repeating generation after generation [06:11]. In many ways it is that simple: your job is to provide the guessing — the way to create new solutions — go through many generations, keep only the best guesses, take new guesses off those, and converge to a solution [06:27].

### Python Implementation with differential_evolution [06:53-07:20]
To do this in Python, you tell the routine the function you are using and the data, and what you are minimizing is the least-square error of the fit [06:57]. You also give lower and upper bounds on what you want to guess [07:06]. This is how easy it is to do a differential evolution fit — supplying the function and the upper and lower bounds on the guesses — which can then be run in MATLAB or Python [07:10].

### Results and Convergence Behavior [07:20-09:07]
Looking at the results is fun because, while this is not the best optimization algorithm for this specific example, it is commonly used in the literature for very high-dimensional systems where the landscape of `f(x)` is poorly understood, where genetic algorithms can be quite powerful [07:20]. In generation one the distribution of errors is wide, with the y-axis of the least-square error reaching about 8,000 [07:42]. By generation 10, keeping only the best guesses and building off them, the error drops to about 4,000 [08:00]. Through 50 and 100 generations the error keeps dropping significantly, down to about 1,000 [08:09]. Generation after generation the method does better, eventually getting good values of a, b, and c that converge to the solution [08:20]. In the plotted results, the dots are the data, the solid line is the hand-written from-scratch solution, and the dotted line is Python's own solver fit; the error drops over generations as bad guesses are discarded and good ones built upon [08:41].

### Perspective: Strengths and Limitations [09:07-10:23]
Unlike gradient descent, which walks downhill, a genetic algorithm has no hill — it does not know about the objective-function landscape; it simply finds the best solutions, uses more guesses wherever it does well, and keeps improving there with the expectation of converging [09:20]. It is very difficult to prove anything about convergence in these cases, yet the method works in practice and is commonly used [09:45]. It is actually a very slow algorithm because it grinds generation after generation to converge, but it is typically applied to really difficult problems where you have no good idea of the solution landscape [09:51]. The lecture closes by framing genetic algorithms as another optimization tool, especially valuable for very difficult optimizations, with well-built algorithms available in Python [10:09].
