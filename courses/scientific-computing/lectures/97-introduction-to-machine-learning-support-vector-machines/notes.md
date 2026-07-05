---
type: Lecture Notes
title: "Support Vector Machines: Maximum-Margin Classifiers and the Kernel Trick"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "97"
video: https://youtube.com/watch?v=4x-yROTZ7RU
tags: [support-vector-machines, maximum-margin, hyperplane, kernel-trick, hinge-loss, radial-basis-function, covers-theorem, supervised-learning]
timestamp: 2026-07-05T00:00:00Z
---

# Support Vector Machines: Maximum-Margin Classifiers and the Kernel Trick

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=4x-yROTZ7RU)

## TL;DR
Support vector machines (SVMs) are a supervised-learning method that classifies labeled data by finding a separating hyperplane, and were one of the leading pre-neural-network classification techniques. Rather than solving an eigenvalue problem as in linear discriminant analysis, SVMs set up a constrained optimization that finds the hyperplane giving the maximum margin between classes while minimizing a loss penalty for misclassified points. To handle data that is not linearly separable, SVMs lift the variables into higher-dimensional feature spaces — either explicitly or via the kernel trick (e.g., radial basis functions) — so a linear hyperplane can cleanly separate the classes.

## Key Takeaways
- SVM is a supervised-learning classifier: you train on labeled data (e.g., magenta vs. green balls) and the trained model assigns labels to new data.
- The classifier is a hyperplane defined by `wx + b = 0`; a point is labeled by the sign of `wx + b` (positive → one class, negative → the other), reduced to +1 or -1 via an indicator function.
- The training goal is the maximum margin — the hyperplane that gives the broadest, best separation between the data sets, not just any plane that separates them.
- The optimization minimizes a loss function that adds a +1 penalty for every misclassified point (0 if correct), subject to constraining the length of `w`; this makes it a constrained, non-smooth, discrete optimization.
- The non-smooth loss can be replaced by the smooth hinge loss `h(z) = max(0, 1 - z)`, enabling smooth optimization routines.
- Nobody uses linear SVMs in practice; instead you lift the variables into functions of x (x², x³, sin x, etc.) so that a linear classifier works in the enriched higher-dimensional space — Cover's theorem (1965) guarantees perfect discrimination in sufficiently high dimensions.
- The kernel trick (e.g., radial basis functions) captures an entire Taylor-series worth of higher-dimensional features in one compact function, making the lift to near-infinite dimensions computationally tractable and scalable.
- Underneath it all — SVMs, classification trees, and neural nets — machine learning is optimization.

## Detailed Notes

### SVM as Supervised Learning [00:08-01:26]
The lecture frames SVM as the final piece of supervised learning and one of the top non-neural-network machine-learning methods, paired with the classification trees covered previously [00:10]. Support vector machines were one of the leading pre-neural-network methods for classification and clustering [00:43]. Like other supervised techniques, it is a training paradigm using labeled data: you provide data plus labels, build a classifier, and then the classifier provides labels for new data [00:52]. SVM is described as a generalization of linear discriminant analysis, which serves as a foundational stepping stone for understanding what SVM does [01:08].

### The Separating Hyperplane and Maximum Margin [01:26-03:58]
Starting from data with known labels — magenta and green balls — the goal is to separate (discriminate between) the two classes [01:34]. One way is to draw a line, or a hyperplane in higher dimensions, through the data [01:50]. A vector `w` points out to the plane, which is defined by `wx + b = 0` [02:02]. If `wx + b > 0` you are in the space of the green balls; if `wx + b < 0` you are in the space of the magenta balls, so either side of the plane gives the needed classification [02:14]. The key training goal is to build the plane that yields the maximum margin — the largest, broadest separation between the data sets [02:45]. A plane with a broad margin (with `w` orthogonal to it) is preferred over one that separates the data but with thin margins [03:00]. This mirrors discriminant analysis, which sought the projection maximizing the distance between class means while minimizing variance [03:20]. An optimization algorithm is set up to find this best plane — specifically the vector `w` and the scalar `b` [03:52].

### Indicator Function and the Sign of the Projection [03:58-06:02]
A linear SVM is simply this discrimination plane; rather than the eigenvalue problem used previously, the problem is formulated as an optimization and then generalized [03:58]. For higher-dimensional data, we seek a hyperplane of separation — an n-dimensional plane cutting through an (n+1)-dimensional data set [04:12]. An indicator function `y` is evaluated at every data point: plug the point into `w·x + b` and take its sign [05:00]. A positive value is labeled a green ball and a negative value a magenta ball; the actual value does not matter, only whether it maps to +1 or -1, indicating which side of the plane the point lies on [05:25].

### The Loss Function and Optimization Framework [06:02-08:16]
The indicator becomes the basis of the optimization: the predicted label is compared to the true label to evaluate how well the hyperplane performs, and the plane is constructed to get as many labels correct as possible [06:05]. A loss function `L` compares the actual label `y_j` (+1 or -1) with the predicted label `ŷ` obtained by projecting the point onto the hyperplane and taking the sign [06:38]. If the prediction is correct, the loss contribution is zero; if it is wrong (e.g., true label +1 but predicted -1), it picks up a +1 penalty [07:21]. Succinctly, every data point contributes zero if classified correctly and +1 if wrong; the penalization can be adjusted, but the generic version dings you +1 per mistake [07:44]. The objective is to find the hyperplane (`w` and `b`) that minimizes the total penalty, making as few mistakes as possible [08:16].

### Constrained, Non-Smooth Optimization [08:16-11:15]
The linear SVM optimization finds `w` and `b` to minimize the loss penalty, subject to constraining the length of `w` (so it does not grow too large) and setting the projection `x_j · w = 1` [08:50]. It is a constrained optimization that is non-smooth because the penalty term increments in discrete steps (one wrong = 1, two wrong = 2), making it a discrete, non-smooth objective [09:27]. Two remarkable advances powered machine learning here: dramatic progress in optimization architectures that solve these problems at scale, and the computational resources to run them on large data sets [09:44]. The SVM thus has a principled mathematical architecture: find the hyperplane that best separates the data, picking up a loss term for each misclassification and minimizing it by adjusting the plane [10:34]. Everything comes down to optimization — neural nets included — so machine learning is fundamentally optimization [10:57].

### Hinge Loss for Smooth Optimization [11:15-12:29]
Because some prefer not to optimize the discrete, non-continuous loss, it can be replaced by the hinge loss to make everything smooth [11:19]. The hinge loss is `h(z) = max(0, 1 - z)`: as z goes from 0 to 1 it varies smoothly [11:40]. This turns the problem into a smooth optimization routine while still deciding whether a point is classified correctly [11:59]. This is the main idea of SVM — a generalization of linear discriminants that goes straight after the optimization, rather than casting it as an eigenvalue problem [12:04].

### Lifting Variables and Cover's Theorem [12:29-15:12]
In practice nobody uses linear SVMs; instead the variables are "lifted" — rather than working with the original x, you project x into functions of x [12:43]. This lifting procedure raises the data from a finite n-dimensional space toward very high (approaching infinite) dimensions [13:19]. Cover's theorem (1965), one of the most important theorems in machine learning, states that if you lift data into sufficiently high (infinite) dimensions, linear discriminants will achieve perfect discrimination [13:24]. So instead of working with x, you project to x, x², x³, sin x, and other functions to build an enriched, higher-dimensional space in which a linear classifier (a hyperplane) can more easily cut the data [13:50]. Lifting to higher-dimensional spaces improves classification performance, which is why nonlinear SVMs were so popular — though each lift also creates a larger, more costly optimization problem [14:35].

### Worked Example: Lifting a Ring of Data [15:12-18:06]
As a concrete example, data given in X1 and X2 is projected into three dimensions X1, X2, X3 where X3 = X1² + X2² [15:12]. The data set has magenta balls on the outside and green balls in the middle, so the ideal discrimination boundary is a circle [15:53]. In the original X1–X2 plane, a hyperplane can only cut the doughnut in half, doing a terrible job separating the classes [16:16]. But lifting into X1² + X2² raises the inner points only a little and the outer ring a lot, so a plane can be slid cleanly between the green and magenta balls [16:32]. This is the entire concept of SVM in a nutshell: lift into a good variable set where the hyperplane works beautifully [17:01]. In very high-dimensional data this is hard to visualize, so you project into many variables to find a plane that cuts the data — a technique that has worked incredibly well in practice, making SVMs and classification trees the workhorses of industry before deep neural nets [17:30].

### Kernel Methods and Radial Basis Functions [18:06-20:34]
Lifting is powerful but costs a lot in computation time, which is addressed by kernel methods for support vector machines [18:06]. Instead of projecting onto x, you make linear functionals that are projections into higher-dimensional spaces, choosing observables that encapsulate much higher-dimensional feature spaces [18:37]. One kernel trick uses a radial basis function — an exponential whose exponent is the difference between the data and your point; expanding it in a Taylor series yields 1, x², x³, and all higher powers wrapped into one simple function [18:55]. This gives a compact, computationally tractable way to represent going to infinity [19:16]. Kernel SVM is all about making computations faster; with good kernels (radial basis functions being popular) you get a compact representation spanning many directions, using the same loss function as before but projecting into a more complex kernel-spanned space rather than the linear discriminant plane [19:41].

### Computational Cost and Trained Classifiers [20:34-22:33]
Kernel SVM sets up an optimization structure and guides how to perform it [20:27]. SVMs can be very expensive to run because you must project the data, compute distances of all data points to the line, and then optimize that line across all the data [20:44]. With very high-dimensional data and a lot of data, both SVMs and classification trees require substantial compute time for these iterative optimization schemes that walk toward the best solution [21:07]. This is why kernel SVM matters — it makes the computation far more efficient and scalable [21:25]. Once trained, however, you have a classifier that can bring in new data and make classification decisions based on sound mathematical optimization [21:42]. SVMs are a very good generalization of linear discriminants and one of the most successful machine-learning techniques before neural nets; along with classification trees they are still widely used in practice and will be demonstrated in code in upcoming analysis [21:53].
