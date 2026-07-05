---
type: Lecture Notes
title: "Classification Trees and Random Forests for Supervised Learning"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "96"
video: https://youtube.com/watch?v=UKiFo_5z8_0
tags: [classification-trees, random-forests, supervised-learning, iris-dataset, data-splitting, interpretability, xgboost, pca]
timestamp: 2026-07-05T00:00:00Z
---

# Classification Trees and Random Forests for Supervised Learning

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=UKiFo_5z8_0)

## TL;DR
Classification trees are a supervised learning technique that builds a classifier by repeatedly searching through every dimension of labeled data to find the single component and threshold that best splits the classes apart. The algorithm greedily picks the best split, then repeats on the remaining variables and sub-regions until each region contains a single class, producing an interpretable tree. Because deep trees are highly sensitive to noise, random forests introduce shuffling to build more robust, probabilistic ensembles — with XGBoost being the leading practical implementation.

## Key Takeaways
- Classification trees are a supervised learning method: you train on data that already has labels, then use the learned tree to assign labels to new, unseen data.
- The data is an n-dimensional array of m points; the algorithm searches through all n components to decide which one to split on first.
- Each split scans a component, picks a threshold, and asks how accurately that cut separates the classes (e.g., 50/50 vs. 70/30) — the component giving the best separation becomes the split.
- After the first split, the algorithm repeats on the remaining n−1 variables within each region, then n−2, and so on, making it a computationally expensive routine at scale.
- A region stops splitting once it contains only one class ("one class left in that bin") — no further classification is needed there, terminating that branch of the tree.
- Trees are highly interpretable: on the Iris data the splits correspond to meaningful features like petal width and sepal width (e.g., "petal width above X means this species").
- Deep trees are very susceptible to noise fluctuations — small data changes create very different tree structures — which motivates random forests that shuffle data into more probabilistic trees.
- Classification trees and support vector machines were the two "workhorses" of the machine learning industry before neural networks took over around 2014; XGBoost is the leading modern algorithm for robust trees and random forests.

## Detailed Notes

### Introducing Classification Trees [00:07-01:02]
The lecture continues supervised learning by presenting two famous, industry-standard techniques: classification trees and support vector machines [00:13]. It starts with classification trees, examining how the algorithm works at a high level before later walking through a codebase to show practical implementation, mostly in Python [00:38]. Like the other algorithms in the course, classification trees are typically iterative structures — principled ways to look at the data — and the technique is so ubiquitous that it appears in almost every available package [00:31].

### The Supervised Learning Setup [01:02-02:22]
Classification trees are a supervised learning technique that also leads to random forests [01:07]. In supervised learning you are given labeled data, and your task is to build a classifier: you train on a labeled data set, then given new data, the objective is to provide labels for the outputs [01:26]. Because you start with data that already has labels, you know something about the data in general [01:39]. The setup consists of data and labels: the data are `x_j`, an n-dimensional data array, with m total data points [01:53]. Each of the n dimensions is a dimension the algorithm will search through to see which one can be used to make classification happen [02:05].

### How the Splitting Algorithm Works [02:22-04:06]
The vector `x` plays a central role because the algorithm searches through `x` to make splits in the data [02:27]. The routine loops through each `x_j`: the first time through it looks at all n components, one by one [02:40]. For the first component `x1`, it asks: if I pick a threshold somewhere in `x1` — values above give label 0/+1 and values below give −1 — how well does that separate the data? [02:52]. The core idea is to make a split at the best component for classification [03:14]. It scans through every component `x1, x2, x3, ... xn`, asking how well a decision cut at each classifies the labels [03:18]. For example, `x1` might give only a 50/50 split, `x2` a 70/30 (70% accurate), and `x3` some other percentage; whichever component has the best shot at splitting the data is where the first classification cut is made [03:43].

### Recursive Splitting and Cost [04:06-05:08]
After the first split there are n−1 variables left; the algorithm goes through each remaining variable and asks which gives the best classification for a second cut [04:06]. This makes it a very expensive routine [04:22]: starting along all n dimensions (n can be quite large in practice), it must scan through all the data for the best split location, do that for all n variables across all data, then repeat with n−1, then n−2 variables, and so forth until a full classification tree is built [04:26].

### Why Random Forests Are Needed [05:08-05:31]
Random forests are motivated because plain classification trees, applied to noisy data, become super susceptible to noise fluctuations as you go deep down the tree [05:08]. The data itself starts to create very different tree structures. Random forests address this by shuffling the data and building more probabilistic trees out of the structure [05:24].

### Worked Example: The Iris Data Set [05:31-09:52]
The technique is demonstrated on a simple example where `x` has only four degrees of freedom, so results can be shown from beginning to end [05:33]. This is the Iris data set, with four components: sepal length, sepal width, petal length, and petal width, labeled `x1, x2, x3, x4` [05:49]. Walking along `x1` gives an almost perfect split (near 100% accuracy) between the magenta and the green/blue balls, so the first split is along `x1`, placed equidistant between the green and magenta groups [06:54]. `x2` still separates reasonably but with a smaller gap, while `x3` and `x4` do not split the data well [07:09]. The second split then operates within each resulting region: the magenta group is already perfectly isolated and needs no more splitting, while the green-vs-blue region is best separated by split number two, giving the most accurate separation (e.g., 90–95% correct) [08:00]. This yields two regions; the blue-only region above the line is done, and the region below (mixed green and blue) gets split number three for the best green/blue separation — so with three splits the data is fully classified [09:24].

### The Resulting Tree and Interpretability [09:52-13:35]
Scaling this to thousands or tens of thousands of variables would mean doing this at massive scale, producing a large classification tree [09:52]. The splitting architecture is very visually appealing and interpretable [10:17]. The returned tree starts at the top with the first split, showing the split values — e.g., whether `x2` is less than or greater than a threshold [10:36]. Correcting a mislabeling, the first split is on `x2` at a value of about 2.35: less than or greater than 2.35 defines the first split [11:10]. That branch terminates immediately because only one class (all magenta) remains in that bin, so no classification is needed there [11:31]. The other side yields a horizontal line at 1.75, separating blue on top (done, single class) from green-and-blue on the bottom, which requires one more split to separate the greens and blues [11:44]. The splits are interpretable because the variables mean something — sepal width, petal length, petal width — so "petal width above this, or sepal width below that, means this kind versus that kind" [12:13]. At scale the tree is much more complex, but you can still return to it and ask whether the splits are meaningful for the original problem [13:11].

### Extensions, XGBoost, and Historical Context [13:35-15:28]
The same approach applies to the dog-and-cat problem in principal component space: using a low-rank PCA projection (PCA 1 and 2), you ask how well the classes separate and set up a tree architecture from the resulting splits [13:35]. The tree can be split more and more finely, but at some point over-splitting is undesirable — some dogs and cats simply look very similar in feature space, and it is not worth working hard to separate things that are not actually separable [13:59]. For coding later, XGBoost is highlighted as the leading algorithm for random forests and stable, robust classification trees [14:26]. Overall, classification trees are an interpretable way to do supervised learning; along with support vector machines they were the two workhorses of the machine learning industry, widely used by tech companies before neural networks emerged around 2014 and transformed the available toolset for data analysis [14:52].
