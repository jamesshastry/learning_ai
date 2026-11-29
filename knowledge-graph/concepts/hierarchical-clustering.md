---
aliases: ["dendrogram", "agglomerative clustering", "merge tree", "combination stack"]
tags: [hierarchical-clustering, dendrogram, interpretability]
type: concept
first_seen: scientific-computing/94
sources:
  - course: scientific-computing
    lecture: "94"
    timestamps: ["12:56", "14:25", "16:11"]
  - course: scientific-computing
    lecture: "94"
    timestamps: ["16:27", "17:57", "18:54"]
---
# Hierarchical Clustering

A clustering method that repeatedly merges the two closest data points into a single averaged point, recursing until one point remains, and records the merges as a dendrogram whose cut height selects the number of clusters.

## Key Points from Sources

- **scientific-computing Lecture 94**
- **scientific-computing Lecture 94**

## Related Concepts

- [[Number of Clusters]] (prerequisite for) — Clusters are chosen by the height at which the dendrogram is cut.
- [[Distance Computation]] (related to) — Each iteration requires distances between all remaining data points.
- [[Hierarchical Clustering]] (part of) — The dendrogram is the geometric output of hierarchical clustering.
