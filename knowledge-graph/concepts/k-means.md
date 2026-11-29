---
aliases: ["k means", "cains", "c means"]
tags: [k-means, clustering]
type: concept
first_seen: scientific-computing/94
sources:
  - course: scientific-computing
    lecture: "94"
    timestamps: ["01:21", "03:34", "06:00"]
---
# K-Means

An iterative clustering algorithm that randomly initializes K cluster centers, assigns each point to its nearest center, recomputes each cluster's center of mass, and repeats until membership converges.

## Key Points from Sources

- **scientific-computing Lecture 94**

## Related Concepts

- [[Number of Clusters]] (prerequisite for) — You must choose how many clusters K before running k-means.
- [[Distance Computation]] (related to) — Each round assigns points by computing distances to cluster centers.
- [[Hierarchical Clustering]] (contrasts with) — K-means fixes K centers iteratively rather than building a merge tree.
