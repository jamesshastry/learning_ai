---
aliases: ["compositional structure", "layered function"]
tags: [neural-networks]
type: concept
first_seen: scientific-computing/29
sources:
  - course: scientific-computing
    lecture: "29"
    timestamps: ["04:51", "07:04"]
---
# Compositional Function

A function formed by feeding the output of one layer function into the next, so a network is F_(P+1)(...F2(F1(X, Theta1), Theta2)...) yielding the approximation Y-tilda.

## Key Points from Sources

- **scientific-computing Lecture 29**

## Related Concepts

- [[Backpropagation]] (prerequisite for) — Its nested structure is what the chain rule differentiates through.
