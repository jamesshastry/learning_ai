---
type: Lecture Notes
title: "Robust PCA: Separating Low-Rank Structure from Sparse Corruption"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "82"
video: https://youtube.com/watch?v=t_mTEfr1yzc
tags: [robust-pca, low-rank, sparse-matrix, outliers, corrupt-data, svd, l1-norm, hyperparameter-tuning]
timestamp: 2026-07-05T00:00:00Z
---

# Robust PCA: Separating Low-Rank Structure from Sparse Corruption

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=t_mTEfr1yzc)

## TL;DR
Real data almost always contains bad measurements or outliers (dead sensors, human typos) that badly distort SVD/PCA analysis. Robust PCA assumes a data matrix M is the sum of a low-rank matrix (the meaningful structure) plus a sparse matrix (the occasional corruption), and uses L1-norm proxy algorithms to separate the two automatically. Doing so recovers the true low-rank modes cleanly and dumps the corruption into the sparse component, at the cost of tuning a single sparsity-promotion hyperparameter.

## Key Takeaways
- Robustness means your analysis is not thrown off by bad measurements or outliers, which arise from things like a sensor going offline and returning fictitious values or a person typing an extra zero into a spreadsheet.
- The core model is M = low-rank + sparse (+ small noise): the low-rank part holds the correlated patterns you want to model, the sparse part holds the occasional corrupt entries, and Gaussian-like noise usually washes out under the SVD anyway.
- SVD noise tolerance: mean-zero, finite-variance noise averages out because the SVD captures correlations, so noise is far less worrisome than sparse corruption.
- Corruption destroys the singular value spectrum: perfect data needed only 2 modes for 99% of the variance, but spiky corrupted data required ~28 modes because of a long tail, and the recovered modes become terrible representations dominated by the spikes.
- Robust PCA explicitly separates M into low-rank plus sparse using L1-norm proxies, cleanly recovering the true two modes while pushing all corruption into the sparse matrix.
- John Tukey (also of the Tukey–Cooley FFT algorithm) was an early advocate that robust statistics are essential because real data always has corrupt or missing entries.
- There is one key hyperparameter — a sparsity-promotion parameter controlling how aggressively information is pushed into the sparse matrix — and it must be tuned by sweeping and inspecting the visuals; it does not come for free.
- Best practice: run robust techniques as a data-processing step BEFORE doing serious SVD analysis on real data; simulation data rarely has outliers, so this matters mainly for real-world measurements.

## Detailed Notes

### Motivation: Robustness Against Bad Data [00:09-01:38]
Before continuing with SVD applications, the lecture introduces robust PCA, an idea recognized very early in data analysis [00:19]. Robustness means that if you have bad measurements or outliers, you do not want them to corrupt your data analysis [00:30]. These can come from many sources — a sensor that stopped working, went offline for a couple of measurements, then came back returning fictitious values that now sit in your dataset [00:44], or human error like someone typing an extra zero on the back end of a spreadsheet entry [01:00]. The goal is to prevent your predictive model from being affected by this bad data [01:08]. Robust statistics methods have been developed to circumvent this in a principled way; corruption is easy to spot in simple data but hard to comb through in very large datasets, so an automated approach is needed [01:18].

### Modeling Corrupt Data: Low-Rank Plus Sparse [01:38-03:27]
Rather than dwell on theory, the point is that algorithms exist to handle corrupt data [01:47]. For a data matrix M [01:54], the assumption is that underneath everything there is a low-rank matrix — the thing of most interest, since low-rank patterns are what models should target [01:58]. On top of this sits data corruption in different components, represented as a sparse matrix: not everywhere, but occasionally some measurements are just bad and way off [02:24]. So the model is M = low-rank structure + sparsity [02:37]. More generally there is also small noise on the measurements — typically Gaussian-distributed and sitting on the low-rank-plus-sparse structure [02:43]. The noise usually gets washed out when looking at the low-rank structure, because the SVD captures correlations among the data and mean-zero, finite-variance noise averages out [02:59]. Therefore the sparse corruption (outliers), not the noise, is the thing that would throw off the analysis and must be addressed [03:19].

### How Corruption Wrecks the SVD Spectrum [03:33-04:59]
The lecture returns to a space-time model example from the previous section, a low-rank dataset that could be represented with just two SVD modes [03:33]. Different components of the data matrix are then deliberately corrupted, producing giant spikes [03:55]. This corruption greatly impacts the ability to extract good modal structures [04:11]. Looking at the singular values: for perfect data with no issues, you get two modes and everything decays nicely [04:20]. But with corruption, keeping the top 99% of the variance now requires around 28 modes because of a long, long tail — all generated by the corrupt spiky data sitting inside the matrix [04:34].

### Robust PCA Recovers the True Modes [04:59-06:16]
Robust PCA explicitly targets the separation of the matrix into a low-rank structure plus sparse components by using proxies for the L1 norm, for which algorithms exist [04:59]. When applied, the low-rank structure comes back and recovers the two modes very nicely, while all the corruption gets placed into the sparse matrix [05:16]. Comparing modes directly: the perfect-data first two modes are clean [05:30], but the first four modes from the spiky data (with no correction) are terrible representations, driven by the spikes which get baked into the mode structure itself [05:40]. Running robust PCA instead returns the two clean modes as desired [06:12].

### John Tukey and the Case for Robust Statistics [06:16-07:22]
In the early days of data science, John Tukey — also of the Tukey–Cooley algorithm for fast FFTs — was a big advocate for robust statistics [06:16]. His argument was that data will always have places where it is corrupt or has missing data, and without a way to handle it you get bad results instead of the clean recovery [06:33]. Whatever robustification techniques you have, you should use them [06:52]. Much of the course uses nice data, but real data is not nice, which is why this chapter matters even though the theory is not covered in depth — the key point is that methods exist to robustify PCA analysis [06:58].

### The Recovered Low-Rank and Sparse Matrices [07:22-08:40]
Revisiting the reconstruction: from the raw data you get modes, and a two-mode approximation reconstructs it perfectly [07:22]. Comparing the modes from an SVD on the raw corrupted data against those from the low-rank/sparse separation, robust PCA splits M into a low-rank piece and a sparse piece [07:36]. The recovered low-rank reconstruction is where you do your SVD analysis and all subsequent work, assuming the removed entries are bad measurements [07:59]. The sparse matrix simultaneously tells you exactly where the bad measurements occurred and what they looked like [08:15]. Without this separation, the low-rank features you reconstruct are terrible approximations to the ground truth because the method cannot handle the spikiness [08:24].

### The Sparsity-Promotion Hyperparameter [08:40-09:44]
How you weight the removal of spikes controls the result, governed by one parameter called the sparsity-promotion parameter — how much you enforce information going into the sparse matrix [08:40]. This is a hyperparameter that must be tuned [09:02]. Tuned correctly, you get a clean separation and a beautiful reduction to two modes with the noise removed [09:05]; if you do not push enough information to the sparse matrix, it retains corruption and yields a bad approximation [09:08]. The good results shown required tuning this parameter, but the advantage is that it is only one parameter to sweep through while inspecting the visuals [09:18]. It does not come for free — some hyperparameter tuning is always required — but the payoff is proper handling of outliers [09:32].

### Practical Guidance: Robustify Before Analysis [09:50-10:36]
The overarching message: robust PCA is an important data-processing trick to run on your data before getting too far along in analysis [09:50]. You do not want to do all your SVD analysis on corrupt or missing data because the results will be garbage, so always use robust techniques in practice [10:01]. As a caveat, simulation data rarely has missing or outlier values, so this concern applies mainly to real data, where outliers are a genuine practical issue to think about [10:16].
