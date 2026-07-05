---
type: Lecture Notes
title: "Vectors and Matrices in Python with NumPy"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "02"
video: https://youtube.com/watch?v=nqvELpeA8XY
tags: [vectors, matrices, numpy, python-indexing, arange, transpose, complex-conjugate, logical-masking]
timestamp: 2026-07-05T00:00:00Z
---

# Vectors and Matrices in Python with NumPy

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=nqvELpeA8XY)

## TL;DR
Vectors (single-row or single-column arrangements of numbers) and matrices (rectangular arrangements) are the fundamental containers for storing, manipulating, and computing on data in scientific computing. This lecture shows how to construct them in Python using NumPy (`np.array`, `np.matrix`, `np.arange`), how to index and slice out components (remembering zero-based indexing), and how to transpose, complex-conjugate, and apply logical masks to them.

## Key Takeaways
- A vector is just a "skinny matrix" — either a single row (row vector) or single column (column vector); a matrix is a rectangular grid of rows and columns that acts as the "filing cabinet" for all data and computation.
- NumPy is imported as `np`, so nearly every command is prefixed with `np.`; vectors and matrices can be built with `np.array` or `np.matrix`.
- Inside brackets, commas separate components within a row, and nested `[...],[...]` structures start new rows (used to build column vectors and multi-row matrices).
- `np.arange` generates evenly spaced vectors given a start, stop, and step; it excludes the stop value, so a stop of 10.1 is needed to include 10 — a common source of indexing bugs.
- Matrix elements are accessed with `a[row, col]` using zero-based indexing, and a colon `:` grabs an entire row or column (slicing).
- `.T` transposes a row vector into a column vector (or vice versa) but, unlike MATLAB, does NOT complex-conjugate; use `np.conj` for the complex conjugate.
- Logical comparisons like `x > 0` create masks of 0s and 1s that can be multiplied back into a vector to filter values (e.g., keep positives, zero out negatives) without writing loops.

## Detailed Notes

### Why Vectors and Matrices Matter [00:08-01:46]
The lecture opens by framing vectors and matrices as the foundation of data-driven modeling and scientific computation, with all code available on an accompanying GitHub site [00:19]. A vector is described as a "really skinny Matrix" — it has either a single column or a single row, giving row vectors (e.g., laid out horizontally) and column vectors (laid out vertically) [00:54]. A matrix is a rectangular structure with a certain number of rows and columns [01:15]. These structures are the "filing cabinets" for storing data and performing every computation, so fluency in creating, manipulating, and extracting information from them is essential [01:30].

### Creating Row and Column Vectors [01:46-03:35]
In Python, NumPy is imported as `np`, so commands are prefixed with `np.` [01:58]. Three ways to create a vector are shown, using `np.array` or `np.matrix` on `[1, 3, 2]`, all producing the same row vector where commas mean "go to the next component" [02:12]. To make a column vector, a nested bracket structure `[[...],[...],[...]]` is used, where each new bracketed group with a comma means "go to the next row" [03:00]. Both `np.matrix` and `np.array` can construct the desired column vector [03:19].

### Automating Vectors with arange [03:35-05:46]
More generic vectors can be automated with `np.arange`, which goes from a start value to a stop value in a specified step [03:50]. Python starts at zero and steps forward, but the stop value is excluded — so `np.arange(0, 10.1)` includes 10 (because 10.1 becomes effectively the boundary) while a stop of 10 would not [03:59]. Examples include steps of two (`0 2 4 6 8 10`) [04:35] and non-integer steps such as 0.2 from 0 to 1.2 (giving `0, 0.2, 0.4, 0.6, 0.8, 1.0`, excluding 1.2) [05:01]. Understanding this exclusion of the last value is critical because it is a frequent source of indexing mistakes [05:35].

### Building Matrices [05:46-06:37]
A matrix `a` is built with `np.array`, stacking rows inside brackets: `[1,3,2]`, `[5,6,7]`, `[8,3,1]` become three rows on top of each other [05:55]. A key rule for `np.array` is that every row must have the same number of components (columns) [06:16]. The command produces the intended 3×3 matrix [06:28].

### Accessing and Slicing Matrix Components [06:37-08:41]
Scientific computing often requires grabbing portions of vectors and matrices to perform operations, so fluent indexing matters [06:46]. Using `a[1, 2]`, the first index is the row and the second is the column; because Python indexes from zero, row index 1 is the second row and column index 2 is the third column, pulling out the value 7 [06:57]. A colon selects everything: `a[1, :]` grabs the entire second row (`5 6 7`) [07:55], while `a[:, 2]` grabs the entire third column (`2 7 1`) [08:19]. This slicing lets you efficiently extract only the components needed for later operations [08:33].

### Transpose and Complex Conjugate [08:41-10:15]
The transpose command `.T` turns a row vector into a column vector or vice versa, laying the values on their side [08:46]. Importantly, NumPy's transpose does NOT perform complex conjugation — this differs from MATLAB, which conjugates complex numbers on transpose [09:11]. To take the complex conjugate, use `np.conj`, which turns any `+i` into `-i` [09:29]. In NumPy the imaginary unit is written with `j` (e.g., `2j`), where `j` is the square root of minus one [09:48]. Applying `np.conj` to a complex column vector returns its conjugated row vector [10:00].

### Logical Masking and Filtering [10:15-11:56]
More advanced manipulations use logical comparisons. For a five-element row vector, `x > 0` creates a mask assigning 1 where a component is greater than zero and 0 otherwise — e.g., a vector with a negative, three positives, and a negative yields `0 1 1 1 0` [10:35]. Multiplying this mask by 1 gives the mask itself (`y1`) [10:53], multiplying by `x` returns only the positive components (negatives dropped to zero) [11:15], and multiplying by 3 scales the retained entries [11:31]. These simple built-in commands replace hand-written loops for pulling out positive or negative values and setting everything else to zero [11:44]. The lecture closes by pointing to the instructor's website and playlist on data-driven modeling and scientific computation [12:01].
