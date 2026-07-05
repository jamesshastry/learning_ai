---
type: Lecture Notes
title: "Functions, Inputs, and Outputs in Python"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "05"
video: https://youtube.com/watch?v=dvRduHHzCVA
tags: [functions, input-output, def-keyword, return-values, parameters, nested-functions, interactive-input, numpy-arange]
timestamp: 2026-07-05T00:00:00Z
---

# Functions, Inputs, and Outputs in Python

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=dvRduHHzCVA)

## TL;DR
Functions are the organizing architecture of good scientific programming: define an input/output relationship once, then let a master code call it repeatedly. This lecture covers defining functions with `def`, passing scalars, vectors, matrices, and parameters, embedding functions within functions, and adding interactive screen input/output. Most advanced computing (e.g. ODE solvers) is structured around function calls.

## Key Takeaways
- Functions let you define a repeated input/output relationship once instead of retyping operations on the fly, which is essential as codes grow larger.
- The `def` keyword defines a function; everything indented below it belongs to the function, and `return` sends a value back out.
- The same function call works flexibly on scalars, vectors (via `np.arange`), or matrices, evaluating the function elementwise and returning an output of matching shape.
- You can pass additional parameters into a function alongside the primary input, and a function can return multiple values at once.
- Functions can be nested (defined or called within other functions), enabling compact yet sophisticated code.
- Interactive functions can prompt for input on screen (e.g. `a = float(input(...))`) and read a typed value at runtime, useful in Jupyter or VS Code.
- The `display` command prints values or messages to the screen for meaningful computational output.
- Most advanced numerical programming, such as ODE solvers, is built around defining the right-hand-side function call.

## Detailed Notes

### Why Functions Matter [00:08-01:00]
The lecture continues the theme of function calls, inputs and outputs, and simple debugging. Structuring code around functions is critical for good programming, especially as codes grow larger. Functions serve as the architecture for defining more advanced computational functionalities and as a way of organizing code so you are not "doing everything on the fly." Instead you build functions that a master code can call, particularly for operations you repeat often [00:48].

### Defining a Basic Function [01:00-02:52]
The motivating example is a simple function, x cubed plus sin(x), that must be evaluated repeatedly for different x values [01:09]. The goal is to define it once, send in a value of x, and get back f(x) [01:16]. Using `def`, you name the function and its input x, then—with everything indented belonging to the function—compute `y = x**3 + sin(x)` and `return y` [01:43]. What comes in is x and what is returned is y [02:16]. To execute it, you assign the result of calling the function with an argument (e.g. one), and it computes the cube of one plus sin of one and returns the value [02:24].

### Vectors, Matrices, and Parameters [02:52-04:39]
The same function can take a vector: setting x with `np.arange(0, 11, 1)` produces 0 through 10 (11 is excluded as the endpoint) [03:00], and calling the function evaluates it at each value, returning an output vector of function values [03:19]. You could equally pass in a matrix and evaluate over its entries [03:35], making functions a very flexible and powerful object. You can also send parameters into a function: a function taking x and a parameter `a` might define an intermediate `b = a**2 + np.cos(a)` and return both the function output and the b value [03:51]. The call then supplies two parameters (or an array for x and a scalar for the parameter), evaluating across all x values for the given a [04:21].

### Nesting Functions Within Functions [04:39-05:53]
Functions can be defined and called within other functions [04:45]. A function C taking a and b can call another function (e.g. a parameter function that squares a and b, adds the squares, and returns c), whose result feeds into a further function computing something like c·sin(c·x), returning the final value [04:52]. Functions can be embedded within other functions easily [05:14]. This nested structure also accepts vectors and matrices—defining x via a range and calling the composite function returns the function evaluated at all the x values [05:30].

### Function Calls Throughout Practice [05:53-06:25]
This is a simple way to construct function calls, and you should use function calls throughout your coding practice [05:57]. When solving differential equations, the ODE solvers are structured around defining the right-hand-side function call [06:07]. Almost all such programming is structured around function calls like these [06:19].

### Interactive Input [06:25-08:02]
Functions can be made interactive. A function might set `a = float(input(...))`, which in a Jupyter notebook prints "a =" on screen and waits for the user to type a number and hit return [06:34]. Once it has that number it executes and returns, for example, sin(a)·a·x [06:47]. Interactive structure works in a Jupyter notebook or VS Code [07:04]. Interactive functions also accept vectors or matrices, prompting for a value and evaluating across all entries [07:11]. You can build reply structures such as a yes/no prompt where "yes" is the default answer if no reply is given [07:29]. The instructor notes they won't do much with interactive screen structure, but it is simple to add when needed [07:41].

### Displaying to the Screen [08:02-09:18]
The `display` command shows output to the screen—e.g. `display("hello world")` prints Hello World, or assigning `x = "hello world"` and calling `display(x)` shows it [08:04]. This is a simple way to create meaningful output or interactions for a computation [08:20]. Functions are a very important part of the programming process, so it is important to be familiar with using functions and embedding functions within functions to create sophisticated yet compact code [08:38]. More information and all the demonstrated code are available on the course website and GitHub, which the instructor encourages cloning [09:04].
