---
aliases: ["Softmax Function", "Softmax Layer", "softmax function"]
tags: [architecture, theory, probability, classification]
type: concept
first_seen: MIT15.773/03
sources:
  - course: MIT15.773
    lecture: "03"
    timestamps: ["01:09:17", "01:09:59"]
  - course: cs221
    lecture: "03"
    timestamps: ["55:58", "56:26", "58:11"]
---
# Softmax

A function that turns a vector of logits into a probability distribution by exponentiating each entry and dividing by the sum. It generalizes the logistic function to K classes. Adding a constant to all logits leaves the output unchanged, which allows a shift trick to avoid numerical overflow.

## Key Points from Sources

- **MIT15.773 Lecture 03**
- **cs221 Lecture 03**

## Related Concepts

- [[Sigmoid]] (contrasts with) — Sigmoid outputs one probability; softmax outputs K probabilities summing to 1
- [[Categorical Cross-Entropy]] (related to) — Categorical cross-entropy is the loss function used with softmax outputs
- [[Cross-Entropy Loss]] (prerequisite for) — Gives the predicted distribution that cross-entropy scores
- [[Sigmoid]] (related to) — Generalizes the logistic function
