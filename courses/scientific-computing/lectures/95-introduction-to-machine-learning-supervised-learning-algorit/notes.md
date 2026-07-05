---
type: Lecture Notes
title: "Supervised Learning and Linear Discriminant Analysis"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "95"
video: https://youtube.com/watch?v=zuLQqibqBHw
tags: [supervised-learning, linear-discriminant-analysis, classification, between-class-variance, in-class-variance, eigenvalue-problem, training-labels, quadratic-discriminant]
timestamp: 2026-07-05T00:00:00Z
---

# Supervised Learning and Linear Discriminant Analysis

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=zuLQqibqBHw)

## TL;DR
Supervised learning starts from data that comes with labels, using that known information to build classification models directly from the data. This lecture introduces linear discriminant analysis (LDA), a 100+ year-old method that finds the best projection line to separate two labeled classes (e.g., dogs vs. cats) by maximizing the distance between class means while minimizing the variance within each class. The resulting optimization reduces to an eigenvalue problem, produces an interpretable discriminant line, and sets the stage for more powerful but less interpretable methods like support vector machines and classification trees.

## Key Takeaways
- Supervised learning is defined by having both the data and its labels; that label knowledge is exploited to build models, which distinguishes it sharply from unsupervised learning where labels are absent.
- Linear discriminant analysis (LDA) is a classic, 100+ year-old classification method (attributed to R.A. Fisher, early 1900s) that separates classes by drawing a separating line — or, more generally, a hyperplane.
- The core idea is to project high-dimensional data down onto a single line where the two class distributions become well separated; a good projection separates the class distributions, a bad one leaves them heavily overlapping.
- The LDA optimization maximizes between-class variance (the squared difference of the class means) while minimizing in-class variance (the spread within each class), i.e., "big on top, small on the bottom."
- Solving this maximization over all projection directions `w` (an arg max) reduces to a quotient / eigenvalue problem that yields the optimal discriminant line.
- Quadratic discriminant analysis (QDA) generalizes LDA by fitting a parabola (curved boundary) instead of a straight line to separate the classes.
- Once trained on labeled data, the model becomes a classifier: a new image is projected into PCA space and assigned a class based on which side of the discriminant line it lands on — though misclassifications still occur (e.g., a Pomeranian's triangular ears getting it labeled a cat).
- LDA is highly interpretable but restrictive, so it is used less in modern machine learning; the lecture previews support vector machines and classification trees as more robust (pre-neural-network era) alternatives.

## Detailed Notes

### What Supervised Learning Is [00:07-00:56]
The lecture transitions into supervised learning algorithms, whose defining premise is that you are given both a data set and the labels for that data [00:16]. The "supervision" comes from having direct information about the data set, so you actually possess knowledge about the data that you exploit to build models directly from it [00:28]. The supervised methods shown here are framed as being related again to classification and clustering algorithms [00:50].

### Linear Discriminants: The Concept [00:56-02:51]
The first method discussed is linear discriminants, described as a classic technique more than 100 years old [01:01]. The basic idea is to take two data sets (two clusters) and draw a line between them — finding the best line that separates the data [01:11]. Using the running example of cat and dog images in some feature space that produces clustering, the goal is deciding where to draw a line between dogs and cats to optimally separate them for a classification task [01:20]. Linear discriminants are not merely lines but generalizations of lines, namely hyperplanes, that cut the data to best separate the classes or labels [01:39]. The concrete example uses 80 dog pictures and 80 cat pictures viewed through their low-rank principal component representation, where magenta points are dogs and green points are cats and a rough separation is already visible [02:15]. The essence of data science is taking this conceptual goal — separating the data — and writing down a mathematical architecture that does exactly that [02:51].

### Choosing the Right Projection [02:51-05:33]
LDA works by projecting the data onto a line where discrimination can be done [03:06]. Two candidate projection directions are compared. In a poor direction, projecting the purple (dog) and green (cat) distributions onto the line produces a huge overlap, making it very hard to distinguish the two because their statistical distributions overlap [03:37]. In a better direction, the projected purple and green distributions are well separated (with only their tails overlapping), so a discrimination line drawn at the right point cleanly separates dogs from cats [04:00]. The goal of LDA is therefore to find the projection line such that the projected data distributions are nicely separated [04:42]. The data here happens to look Gaussian distributed, but it need not be; once reduced to that projected space, making a classification decision becomes very simple [04:58]. This is historically one of the oldest techniques, dating to the early 1900s and attributed to Fisher, and serves as a baseline building block much like principal components [05:15].

### The Optimization Architecture: Between- and In-Class Variance [05:33-08:59]
Because labels are available, one knows which points are dogs (magenta) and which are cats (green) — unlike unsupervised learning [05:38]. This lets you compute the mean and variance of each labeled group, and the mean and variance are what dictate the projected distributions [06:01]. The formal optimization is a projection onto the best discriminant direction, expressed through two matrices: the between-class variance and the in-class variance [06:30]. The between-class term is a variance metric equal to the square of the difference of the means (mu1 minus mu2 squared), so it measures how far apart the two class means are, and you want it as large as possible so the classes sit far apart [07:01]. Concretely, in a poor projection the means of purple and green are very close, whereas in a good projection they are far apart, which is what you want to maximize [07:35]. The bottom term is the in-class variance — the spread within a single class — which you want as small as possible, driving the ratio toward a divide-by-zero and thus making the objective large [08:24]. In short: big on top (separated means), small on the bottom (tight variances) [08:46].

### Solving via an Eigenvalue Problem [08:59-10:32]
Restating the goal: make the means of magenta and green as far apart as possible while keeping the variance of each as tight as possible, so that well-separated, tight distributions are easy to discriminate [09:06]. Formally this is an arg max over all projection directions `w` of the between-class-to-in-class ratio [09:44]. Finding the `w` that maximizes this quantity turns out to be related to solving a quotient — an eigenvalue problem [09:56]. This technique uses information about the distributions (the variances and the means) and maximizes it so that the optimal projection, now found via an eigenvalue problem, yields the discriminant line that best separates the data under the chosen metrics [10:04].

### From Discriminant Line to Classifier [10:32-13:17]
Applied in the dog/cat space, the method draws the best line of separation; the projection is orthogonal to this line, dropping each distribution onto it to best separate dogs from cats [10:46]. A closely related variant is quadratic discriminant analysis (QDA), which fits a parabola instead of a line to separate the classes [11:15]. Both rely entirely on having labels, which is what enables computing the in-class and between-class variances that produce the separating lines — so the training labels are critical [11:35]. Once the model is trained, it becomes a classifier: a new dog or cat picture is projected into PCA space, and its position relative to the line determines whether it is called a cat or a dog [12:02]. This raises the D-prime vs. D issue — D-prime is the data you trained on and D is the real world — and even the training data shows mistakes, with some dogs classified as cats and vice versa [12:32]. A concrete failure mode: triangular ears are a principal component, so a Pomeranian (a dog with triangular ears) is easily misclassified as a cat [12:53].

### Interpretability and What Comes Next [13:17-14:53]
LDA is a classic technique built on the simple mathematics of eigenvectors and matrices, where the matrices capture the in-class and between-class variances [13:30]. It is not used heavily in modern machine learning because it is fairly restrictive, but it is highly interpretable — you can build a linear classifier, apply it, and inspect the between-class and out-of-class variance to reason about the model [13:47]. The lecture then previews more commonly used techniques that dominated before the rise of neural networks (pre-2014 era): support vector machines and classification trees [14:14]. These offer less interpretability and a much heavier mathematical lift, but generally give more robust performance than the simple linear discriminant method [14:45].
