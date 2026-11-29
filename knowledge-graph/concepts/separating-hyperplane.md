---
aliases: ["separating line", "discriminant line", "hyperplane", "discrimination line", "wx + b = 0"]
tags: [classification, linear-algebra, hyperplane]
type: concept
first_seen: scientific-computing/95
sources:
  - course: scientific-computing
    lecture: "95"
    timestamps: ["01:39"]
  - course: scientific-computing
    lecture: "97"
    timestamps: ["01:50", "02:11", "04:12"]
---
# Separating Hyperplane

A plane defined by wx + b = 0 that separates two classes; a data point is classified by whether wx + b is positive or negative, indicating which side of the plane it lies on.

## Key Points from Sources

- **scientific-computing Lecture 95**
- **scientific-computing Lecture 97**

## Related Concepts

- [[Linear Discriminant Analysis]] (part of) — LDA produces a hyperplane (line) as its decision boundary.
- [[Maximum Margin]] (related to) — The chosen hyperplane is the one that maximizes the margin between classes.
- [[Indicator Function]] (related to) — The sign of wx + b feeds the indicator function that assigns +1 or -1 labels.
