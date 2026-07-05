---
type: Lecture Notes
title: "Logic for Coding: If Statements and For Loops"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "03"
video: https://youtube.com/watch?v=viVztUly0T4
tags: [if-statements, for-loops, control-flow, logical-operators, bisection, root-finding, iteration, python]
timestamp: 2026-07-05T00:00:00Z
---

# Logic for Coding: If Statements and For Loops

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=viVztUly0T4)

## TL;DR
This lecture introduces the two foundational logic structures for scientific programming: `if` statements and `for` loops. It covers conditional branching with `if`/`else if`/`else`, the logical operators available (comparisons plus `and`/`or`), and how `for` loops iterate over ranges or vectors. It closes with a worked example combining both structures to numerically find the root of a transcendental function using the bisection method.

## Key Takeaways
- Almost all code is built around logic structures; `if` statements and `for` loops are the two most important building blocks.
- An `if` statement executes code when a logical expression is satisfied; you can chain `else if` branches and optionally end with `else`, which forces an action when nothing above is true.
- Without an `else`, an `if` can simply check a condition and, if nothing matches, do nothing and continue with the rest of the code.
- Logical operators include equal, not equal, greater than, less than, greater/less than or equal, plus `and` and `or` to combine multiple conditions.
- A `for` loop repeats an operation many times; `range(0, 5)` steps by one and excludes the last value, so it yields 0, 1, 2, 3, 4.
- `range` accepts a step (e.g. `range(0, 5, 2)` gives 0, 2, 4), and a `for` loop can also iterate directly over the elements of a vector, which is more flexible than a numeric range.
- Indentation and the colon (`:`) define what code lives inside a loop; the bisection root finder combines one `for` loop with two `if` statements (which side to cut, and when to stop).
- Adding a stopping tolerance and a `break` makes computation efficient: the example converges in 13 iterations instead of the maximum of 100.

## Detailed Notes

### Why Logic Matters in Code [00:08-01:09]
The lecture opens by framing `if` statements and `for` loop structures as the two most important blocks of logic needed for coding [00:13], all in the context of data-driven modeling and scientific computation [00:20]. These are the basic building blocks for all coding [00:39]. An `if` statement is exactly as it sounds: there is a command or logical expression, and if it is satisfied you want your code to do something [00:46]. Almost everything in code is geared toward some kind of logic structure — you compute things and, once something happens, you want the computation to react or stop [00:59].

### Structure of an If Statement [01:09-02:52]
You need a mathematical or logical expression so that if it is satisfied, some expression is executed [01:12]. If it is not satisfied but something else is, you use `else if` — another branch of logic with its own expression [01:22]. You can build this out with many different logic structures, starting with `if`, then `else if` for further conditions [01:31]. You can end with an `else` statement, meaning if none of the above are true, do this [01:39]. Alternatively you can omit the `else` and simply exit if none are true [01:42]; the `else` forces something to be done when nothing above it is true [02:02]. Removing the `else` means the code will just skip these blocks and move on down the code if no condition matches [02:24] — you are not forced to do anything with an `if` statement; it can simply check something [02:38].

### Logical Operators [02:52-04:12]
The logicals available for expressions correspond to mathematical logic questions [03:16]: is it equal to something, not equal to, greater than, less than, greater than or equal to, less than or equal to [03:26]. You can put multiple expressions together using `and` and `or` [03:36]. For instance, you can require something equal to this AND greater than that, or something equal to this OR equal to that [03:40]. The `and` and `or` operators complement all the comparison logic above them [03:48]. These are the tools you work with when constructing your code base [03:58].

### For Loops: Range and Iteration [04:12-05:58]
A `for` loop is a direct way of executing something many times in a loop structure, often changing a variable or iterating — iterations are something done routinely in computing [04:14]. To build one, import numpy as `np` [04:32]. Starting with a value `a = 0`, you enter `for j in range(0, 5):` and it is important to end that line with a colon [04:49]. This goes from 0 to 5 in steps of one but does not include the last value [05:00]: the beginning value, end value, and (if unspecified) a step of one, excluding the final value [05:07]. So `j` takes the values 0, 1, 2, 3, 4 [05:16]. If the body is `a = a + (j + 1)`, then on the first iteration j is 0 so a becomes 1; the second time j is 1, and the running sum grows [05:22]. The `display` command shows the output [05:36]. Changing the call to a step of two, `range(0, 5, 2)`, yields 0, 2, 4 [06:01]. You must control the loop so it runs a finite number of times; the colon is essential, and indentation places code inside the loop, while returning to the outer alignment exits it [06:14].

### Iterating Over a Vector [05:58-07:27]
Another version of the loop iterates over a vector instead of a range [06:47]. If `loop` is a vector such as `[1, 5, 4]`, then `for j in loop:` walks `j` through all components of the vector, adding each to `a` as you go [06:57]. This is a much more flexible architecture: if you have a vector of numbers that are not sequential — perhaps produced by some other computation — you can walk through them easily within this structure [07:08].

### Combining If and For: The Bisection Method [07:27-12:26]
The example combines `if` statements and `for` loops for root finding [07:29], a task very relevant to scientific computing [07:48]. Given a function f(x), the goal is to find where it passes through zero [08:00]. If you know two points X-left and X-right, where the function is below zero at X-left and above zero at X-right, then somewhere between them the function crossed zero [08:03]. Bisection is a classic, simple technique [08:48]: cut the interval in half, find the center point XC, plug it into the function, and ask whether it is below or above zero [09:00]. If XC is still below zero, the root lies to its right, so XC becomes the new left point [09:25]. You keep cutting in half, each time choosing the sub-interval containing the crossing, squeezing in on the root [09:58]. The logic requires one `for` loop to keep cutting — say a maximum of 100 times [10:43] — and inside it two `if` statements: one asking whether the target point is on the left or right interval to decide which side to cut next [11:00], and a second asking whether you have gotten close enough to the zero point to stop [11:28]. Because computers only have about 16 decimal places of precision, you stop within a tolerance such as 10^-6 rather than exactly zero [11:38]; the second `if` stops the iterations so you do not needlessly compute all 100 cuts [12:04].

### Worked Example: Transcendental Function [12:26-16:52]
The specific example is the transcendental function f(x) = e^x - tan(x) [12:33], which arises from a simple quantum mechanics model of an oscillator in a box [12:40]. It is transcendental because you cannot explicitly solve for the zero point [12:53], and it has multiple roots [13:05]. Zooming into one region, the values x = -4 and x = -2.8 bracket a root: one is positive and one is negative [13:14]. The code specifies the left point -4 and right point -2.8 [13:54], then runs `for j in range(0, 100):` [14:12]. Inside, it defines the center point as the average of the right and left points [14:29], evaluates F of C = e^x - tan(x) at that center [14:48], and asks: if the value is positive the new left point is the center point, otherwise the right point becomes the center point [15:04]. A final `if` statement checks whether |F of C| is less than 10^-5; if so, the `break` command exits the loop, prints X of C, and shows how many iterations it took [16:02]. The nice result is that it converges in 13 iterations instead of 100 [16:29], illustrating computational efficiency — if you can compute quicker, you should [16:46]. The entire class is built on these two foundational pieces of logic, `if` and `for` [16:52].
