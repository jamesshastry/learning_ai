---
type: Lecture Notes
title: "Unsupervised Learning: K-Means, Hierarchical Clustering, and Gaussian Mixture Models"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "94"
video: https://youtube.com/watch?v=PRknJ82XMVY
tags: [unsupervised-learning, k-means, clustering, hierarchical-clustering, dendrogram, gaussian-mixture-models, expectation-maximization, feature-extraction]
timestamp: 2026-07-05T00:00:00Z
---

# Unsupervised Learning: K-Means, Hierarchical Clustering, and Gaussian Mixture Models

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=PRknJ82XMVY)

## TL;DR
Unsupervised learning takes unlabeled data and produces labels by extracting structure, and this lecture surveys the three dominant classical methods: k-means clustering, hierarchical clustering via dendrograms, and Gaussian mixture models. All three are simple, principled, iterative algorithms whose single biggest tuning parameter (hyperparameter) is the number of clusters you decide to look for. Their main computational cost is repeatedly computing distances between data points and cluster centers, and they are built into nearly every data-analysis software package.

## Key Takeaways
- Unsupervised learning is given data and asked to produce labels — it looks for patterns and clusters in data where you don't know a priori that patterns exist.
- The number of clusters (K) is the single biggest tuning decision across all three methods; when you're truly blind to the data, you must experiment with different values of K.
- K-means works by randomly initializing cluster centers, assigning each point to its nearest center, recomputing each cluster's center of mass, and repeating until membership stabilizes (converges).
- The formal objective of k-means is to minimize the summed distance between each data point and its assigned cluster center.
- Hierarchical clustering builds a dendrogram by repeatedly merging the two closest points into a single averaged point, reducing n points to n-1, and recursing until only one point remains; the dendrogram's merge-height then lets you choose how many clusters to cut out.
- Gaussian mixture models represent the data as a weighted sum of K probability distributions (usually Gaussians), fitting each distribution's parameters (mean, variance) and weights (alphas) via maximum-likelihood estimation using the expectation-maximization algorithm.
- The main cost of these methods is computing distances — for a billion points and two clusters you compute two billion distances per round — and any distance metric (not just Pythagorean/root-mean-square) can be used.

## Detailed Notes

### Framing Unsupervised Learning [00:08-02:15]
The lecture introduces unsupervised (and later supervised) algorithms for learning from data — classic methods that have been around a long time and remain in use for data mining, finding features, and extracting patterns so models can be built [00:08]. Three popular, easy-to-understand, pragmatic unsupervised methods are chosen for their algorithmic structure for extracting structure from data [01:01]. The first is k-means [01:21]. The key emphasis carried over from the previous lecture: in unsupervised learning the goal is to be given data and output labels, and you must decide up front how many labels — equivalently, how many clusters — you believe exist, which is one of the biggest decision points and tuning parameters [01:34].

### K-Means: The Algorithm [02:15-06:14]
Starting from seven data points in two dimensions (generically an n-dimensional feature space) [02:24], the first decision is how many clusters you want [02:40]. Here two clusters are chosen, and two points are picked randomly to represent the two cluster centers — initialization itself is an interesting problem, with sophisticated modern algorithms for choosing centers, though here they are picked randomly [03:04]. Every point then joins whichever cluster center is nearest to it, coloring itself accordingly (e.g., purple or green) [03:34]. In a typical k-means command you just supply the data and the number of labels you want (here two), and it initializes and runs [04:52]. After the first assignment, you compute the center of mass of each colored group — the blue dot marking the center of all purple points and the center of all green points — and update the cluster centers away from their random starting positions [05:24]. You then repeat: with the new centers, reassign every point to its nearest center, round after round, until convergence, when membership is stable and you have your two labeled clusters [06:00].

### K-Means: The Optimization Objective [06:14-08:15]
K-means is simple and directed, requiring little mathematical sophistication, but it rests on an underlying optimization [06:53]. The formal technique is to consider K clusters and minimize the distance between each data point and its (Jth) cluster center [07:15]. By having each point closest to one of the cluster centers, you minimize the sum of the distances between individual data points and their individual clusters, summed over all clusters — the mathematical optimization strategy behind the algorithm [07:48].

### K-Means: Worked Example and Cost [08:15-12:56]
A concrete example uses two stretched Gaussian-distributed data sets, picking two random gray starting points to seek two clusters [08:15]. Points are colored magenta or green by nearest center, then centers are moved to each group's center of mass, and the assign-and-update process repeats [08:53]. Notice that after updating, some bottom points flip to magenta because they are now closer to that center [09:48]. Iterating yields a final split — though the algorithm "found a slice" that a human might not have expected, cutting through the data without any prior knowledge [09:55]. Comparing to true labels shows the learned separating line gets some points wrong but many right, all without being given truth (which you may not even have) [10:30]. On withheld test data the classifier still achieves fairly high accuracy [11:16]. The costly part is computing distances from each data point to each cluster center — for a billion points and two centers, that's two billion distances per round — making it expensive, though there are faster variants [11:56]. K-means remains a great go-to first pass to see whether structure exists in a data set [12:38].

### Hierarchical Clustering and the Dendrogram [12:56-16:27]
The second method is hierarchical clustering, based on a dendrogram — a powerful, interpretable, geometrically meaningful concept [12:56]. Using four data points, each point computes its distance to all other data points, which is the expensive part (a billion points requires, for every point, a billion-minus-one distances) [13:35]. The dendrogram then asks which two points are closest — here points two and three — and merges them into a single new data point placed at their midpoint (their average), reducing n points to n-1 [14:25]. With three points remaining, distances are recomputed (often recycling earlier work), the next-closest pair is merged, and so on recursively [15:23]. For n data points the process runs n iterations until a single final point remains [16:11].

### Reading and Cutting Dendrograms [16:27-20:17]
A dendrogram graphic maps the merge process: point 2 and 3 merge first, then their merged point joins point 1, then that joins point 4 — a map of how distances correlated into the final top point [16:27]. At larger scale the dendrogram shows levels coalescing up to a single point [17:32]. Just as k-means required choosing the number of clusters, in a dendrogram you pick clusters based on the height of the combination stack — cutting lower yields more clusters, cutting higher yields fewer, with each distinct color a cluster [17:57]. Dendrograms are popular because they are interpretable: branches that connect points mean those points are close in feature space [18:54]. An example use is gene expression, revealing which genes are close to each other relative to an outcome — useful for interpretability when you don't know what to look for and are simply doing feature extraction [20:02].

### Distance Metrics [20:17-21:28]
Like k-means, the most expensive part of hierarchical clustering is computing distances between many data points, which can make it slow [20:39]. Importantly, many different distance metrics can be used — not just the typical Pythagorean root-mean-square distance — and whatever metric you use for closeness can drive the clustering [21:00].

### Gaussian Mixture Models [21:28-25:26]
The third method is Gaussian mixture models: a mixture of probability distributions, usually assumed Gaussian [21:28]. The data are represented as a sum of K probability distributions, where K is again the chosen number of clusters — how many distributions you believe should model the data [22:00]. The overall data are modeled by a probability distribution f that is a weighted sum of K component distributions, each with a weight alpha_p; because each component integrates to one, the alphas must be chosen so the whole thing sums to one [22:43]. Each component (Gaussian or otherwise) is parameterized by theta_p [23:14]. Your job is to find the weights alpha_p and each distribution's parameters — for Gaussians, just the mean and variance; three Gaussians give six distribution parameters plus three weights, nine total [23:43]. This is solved by an optimization/fitting procedure using maximum-likelihood estimators, defining the log of the probability distribution and minimizing the fit error (take the derivative, set it to zero) over both the distribution parameters and their weights [24:33].

### Expectation-Maximization and a Dogs-vs-Cats Example [25:26-29:04]
The famous expectation-maximization (EM) algorithm provides an iterative update rule — a principled way to update the parameters and march to convergence [25:26]. You start with initial parameter guesses; the E-step determines membership in each distribution, and then you iteratively update the alphas (weights), means, and variances until convergence to the best fit [25:53]. An example projects dogs (magenta) and cats (green) into two principal components and fits two Gaussians — one per cluster — giving the probability distribution of dogs and of cats in that feature space, which naturally overlap [27:01]. Here two clusters were known (dogs and cats), but normally in unsupervised learning you wouldn't know how many clusters exist [28:03]. K-means, hierarchical clustering, and Gaussian mixture models all rely critically on the chosen number of clusters, and newer algorithms try to estimate that number, though people often experiment with it [28:11].

### Summary of Unsupervised Methods [29:04-30:40]
The three dominant unsupervised methods — k-means, dendrograms (hierarchical clustering), and Gaussian mixtures — are great for feature extraction and learning from data when you have no labels or supervision [29:04]. All are algorithmic in nature: you start the process and they iterate to solutions, the biggest hyperparameter being the number of clusters, and each is an optimization routine walking downhill to the best parameter fit [29:42]. Because they are so commonly used, they are implemented in nearly every package and are easy, fast, and simple to try on data [29:47]. The lecture closes by previewing the next section, which shifts from unlabeled data to data with labels, opening up new strategies for data analytics [30:19].
