---
type: Lecture Notes
title: "Randomized Linear Algebra for Scalable SVD and DMD"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "85"
video: https://youtube.com/watch?v=ezEMYCN_FLo
tags: [randomized-linear-algebra, scalable-svd, dmd, random-projections, low-rank-approximation, qr-decomposition, big-data, scikit-learn]
timestamp: 2026-07-05T00:00:00Z
---

# Randomized Linear Algebra for Scalable SVD and DMD

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=ezEMYCN_FLo)

## TL;DR
Directly computing the SVD (and therefore DMD) on very large data matrices becomes prohibitively expensive because the scaling laws are unfavorable, and modern problems can reach state spaces of millions to billions of cells. Randomized linear algebra sidesteps this by assuming the data has low-rank structure (almost always true for physical data) and using random projections to sample and approximate the column space. The algorithm is a two-stage process: first estimate an orthonormal basis Q of the column space via random projections and a QR decomposition, then project the full data into that small subspace, do the SVD there, and project back out. This gives dramatic speedups (e.g. a 30-minute SVD reduced to 20 seconds on a laptop) and is built into scikit-learn.

## Key Takeaways
- The SVD is scale-limiting: applying direct SVD or DMD to ever-larger matrices eventually fails because the scaling laws are unfavorable, and modern grid sizes can reach billions of cells.
- Randomized linear algebra makes SVD/DMD scalable by using random sampling to estimate a low-rank decomposition, capitalizing on the near-universal low-rank structure of physical data.
- The core assumption is that the large data matrix actually has low-rank structure — true for essentially every physical dataset unless artificially generated otherwise.
- Stage one approximates the column space: multiply the data matrix A by random (typically Gaussian) vectors omega to produce R random samples Y, then do a QR decomposition to get an orthonormal basis Q.
- Stage two projects the full data matrix into Q to form a much smaller matrix B, runs the SVD on B, and projects the resulting modes back out (U = U tilde times Q) to recover modes in the original space.
- The two-stage process passes through the data twice but never requires holding all the data in memory at once, so it works on datasets larger than laptop or cluster memory by reading in portions.
- Practical impact is large: a 30-minute laptop SVD becomes a 20-second randomized SVD, and for billion-dimensional state spaces this is essentially the only feasible way to approximate an SVD.
- It is easy to use — scikit-learn provides `randomized_svd` where you just specify the number of components; the pylon package adds parallel QR for very tall or very fat matrices.

## Detailed Notes

### Why the SVD Breaks at Scale [00:08-01:08]
The lecture pivots from matrix decompositions to a practical problem: how to apply decomposition techniques to real datasets of significant scale and size [00:08]. The SVD itself can be scale-limiting — applying direct DMD to bigger and bigger matrices eventually causes problems because the scaling laws are not favorable for computing the SVD decomposition, and the same holds for DMD [00:23]. Modern problems such as computing flows around airfoils or cars can have state-space variables in the millions, which is "not even that big"; today computations use grid sizes on the order of billions of cells, raising the question of how to handle problems at that scale [00:41].

### Randomized Linear Algebra and the Low-Rank Assumption [01:08-02:52]
People have developed nice architectures for this, and the instructor introduces one scalable approach usable even on a laptop when large datasets start locking it up; supercomputing centers can push to even bigger scales where state-space snapshots are on the order of a billion cells [01:08]. These techniques are known as randomized linear algebra and move toward scalable SVD and DMD algorithms [01:45]. The strategy for computing linear algebra at massive scale is to use random sampling to estimate the low-rank decomposition [01:57]. The massive underlying assumption is that the data has low-rank structure — which is almost always the case for physical data unless it was artificially generated to not be low rank [02:15]. Since the data is very large but the target is low rank, the method targets and goes after that low-rank structure through random sampling [02:36].

### The Two-Stage Process Overview [02:52-04:18]
The procedure is a two-stage process [02:52]. The first stage takes the data matrix A and finds a way to approximate its column space, called Q [03:00]. The goal is to find a subspace that approximates the column space, because once you have it, stage two projects the entire data matrix into that column space, producing a much lower-dimensional problem on which the SVD can be done, then comes back out [03:12]. This requires passing through the data twice, so it is still expensive, but you do not have to hold all the data in memory [03:35]. You can read through the data in portions — bring in data, sample it, bring in the next set — so if the data exceeds your laptop or cluster memory, the algorithm does not need it all present at once [03:43].

### Stage One: Random Projections and QR [04:18-06:37]
Stage one finds the optimal basis set Q, whose columns are the optimal span of the column space of A [04:18]. A is approximated by QQ transpose — projecting A into the column space and back out — giving a low-rank approximation where the columns of Q are orthonormal, obtained through a standard QR decomposition [04:34]. To do this, create random projections of the space: multiply A by random vectors omega to produce random samples Y, using R such random matrices so Y has R columns [04:58]. The random matrix is typically a vector of normally distributed (Gaussian) variables [05:41]. Y is thus random samples of the matrix A [05:55]. Performing a QR decomposition on this smaller R-dimensional matrix gives Q, an orthonormal (unitary) matrix that spans Y — an orthonormal coordinate system in which to project the data, completing stage one [06:00].

### Stage Two: Project, SVD, and Project Back [06:37-08:37]
Once Q is obtained, project all the data onto it to form the matrix B [06:37]. Having projected the massive data into something much smaller, do the SVD on B, which is a much, much smaller matrix [06:53]. To project back out to the original space, take the resulting U tilde and multiply it against Q to recover the original U modes (U = U tilde times Q) [07:06]. That is the entire algorithm: go into the lower-dimensional space through Q, do the SVD there, and come back out through Q [07:21]. The picture summarizes it: hit data matrix X with the random matrix omega to produce Y with K random samples, do an economy QR to get orthonormal basis Q, project A into Q to get the smaller matrix B, do the SVD on B, and multiply U tilde by Q to get back the U modes [07:36].

### Performance, Scaling, and Practical Use [08:37-10:43]
The scheme handles big data well: on the instructor's laptop, a data matrix A whose direct SVD took about 30 minutes takes only 20 seconds with the randomized SVD [08:37]. For truly large data — billion-dimensional state spaces with many snapshots — there is essentially no other way to approximate an SVD [09:03]. For very tall matrices you can use parallel QR algorithms via the pylon package, which also supports randomization for both tall and very fat matrices efficiently [09:18]. At laptop level the method is easy to call: it is already in scikit-learn, so you import it and specify how many components you want, then execute [09:37]. Because numerical linear algebra underlies nearly all computing, this is the standard approach when problems get big [09:57]. The closing message: all these methods break at scale unless handled cleverly, so randomized linear algebra is now something to know and use, especially for bigger and bigger computations [10:13].
