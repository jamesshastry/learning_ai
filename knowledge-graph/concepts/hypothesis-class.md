---
aliases: ["model architecture"]
tags: [machine-learning, model, framework]
type: concept
first_seen: cs221/02
sources:
  - course: cs221
    lecture: "02"
    timestamps: ["59:17", "01:01:24", "01:01:44"]
  - course: cs221
    lecture: "03"
    timestamps: ["08:11", "11:41"]
---
# Hypothesis Class

The set of predictors a learning algorithm may choose from, defined by a parameterization. For linear regression, parameters (weight, bias) define predictors $wx+b$, which is infinitely many but all linear. In deep learning this is called the model architecture, and a predictor with specific weights is a model.

## Key Points from Sources

- **cs221 Lecture 02**
- **cs221 Lecture 03**

## Related Concepts

- [[Supervised Learning]] (part of) — One of the three design questions
- [[Linear Regression]] (example of) — Linear functions as the class
- [[Linear Classifier]] (related to) — Linear classifiers are this lecture's hypothesis class
