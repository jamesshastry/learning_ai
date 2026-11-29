---
aliases: ["indicator functions", "sign function", "label indicator"]
tags: [interpolation, classification, supervised-learning]
type: concept
first_seen: scientific-computing/20
sources:
  - course: scientific-computing
    lecture: "20"
    timestamps: ["05:03", "06:57"]
  - course: scientific-computing
    lecture: "97"
    timestamps: ["05:00", "05:25", "07:06"]
---
# Indicator Function

A quantity evaluated at each data point that takes the sign of w·x + b and maps it to +1 or -1, indicating the predicted class label based on which side of the hyperplane the point falls.

## Key Points from Sources

- **scientific-computing Lecture 20**
- **scientific-computing Lecture 97**

## Related Concepts

- [[Lagrange Polynomial Coefficients]] (part of) — Forms the L(n,k) coefficients that make the Lagrange polynomial pass through each point.
- [[Separating Hyperplane]] (composes) — It applies the sign of the hyperplane equation to produce a class label.
- [[Objective Function]] (prerequisite for) — Its predicted labels are compared against true labels to compute the loss.
