---
aliases: ["Cost Function", "Objective Function", "squared loss", "training loss", "Error Function", "cost function", "f(x)", "f of x", "function to minimize", "loss function", "root mean square error", "least squares error", "RMSE", "loss penalty", "misclassification loss"]
tags: [training, theory, machine-learning, optimization, calculus, loss-function, curve-fitting]
type: concept
first_seen: MIT15.773/02
sources:
  - course: MIT15.773
    lecture: "02"
    timestamps: ["22:48", "23:53"]
  - course: cs221
    lecture: "02"
    timestamps: ["59:02", "01:03:15", "01:05:06"]
  - course: mit-6s191
    lecture: "01"
    timestamps: ["33:40", "34:52"]
  - course: scientific-computing
    lecture: "23"
    timestamps: ["00:53", "02:50"]
  - course: scientific-computing
    lecture: "24"
    timestamps: ["01:00", "01:11"]
  - course: scientific-computing
    lecture: "25"
    timestamps: ["02:10", "03:13"]
  - course: scientific-computing
    lecture: "28"
    timestamps: ["03:56", "04:43"]
  - course: scientific-computing
    lecture: "29"
    timestamps: ["07:36"]
  - course: scientific-computing
    lecture: "97"
    timestamps: ["06:38", "07:44", "08:16"]
---
# Loss Function

A measure of how unhappy one training example is with a given predictor. For linear regression the residual is prediction minus target and the loss is its square. The training loss averages the per-example losses, for example $(1+1+4)/3=2$ for parameters $(2,1)$ on the lecture's data.

## Key Points from Sources

- **MIT15.773 Lecture 02**
- **cs221 Lecture 02**
- **mit-6s191 Lecture 01**
- **scientific-computing Lecture 23**
- **scientific-computing Lecture 24**
- **scientific-computing Lecture 25**
- **scientific-computing Lecture 28**
- **scientific-computing Lecture 29**
- **scientific-computing Lecture 97**

## Related Concepts

- [[Gradient Descent]] (enables) — Loss functions provide the objective that gradient descent minimizes
- [[Binary Cross-Entropy]] (related to) — Binary cross-entropy is a specific loss function for classification
- [[Gradient Descent]] (prerequisite for) — Gradient descent minimizes the training loss
- [[Linear Regression]] (component of) — Squared loss
- [[Optimization]] (part of) — The objective function is the quantity an optimization procedure minimizes.
- [[Control Variables]] (related to) — Its inputs are the control variables being tuned.
- [[Gradient Descent]] (related to) — Minimized generically through gradient-descent-type optimization.
- [[Root-Mean-Square Error]] (example of) — A simple objective function is the root-mean-square error.
- [[Constrained Optimization]] (part of) — The loss penalty is the objective minimized in the SVM optimization.
- [[Hinge Loss]] (contrasts with) — The discrete misclassification loss can be replaced by the smooth hinge loss.
