---
type: Lecture Notes
title: "Image Separation with ICA via the SVD"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "90"
video: https://youtube.com/watch?v=aRHhwbGPMAc
tags: [independent-component-analysis, blind-source-separation, svd, kurtosis, non-gaussianity, image-separation, mixing-matrix, variance]
timestamp: 2026-07-05T00:00:00Z
---

# Image Separation with ICA via the SVD

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=aRHhwbGPMAc)

## TL;DR
Independent component analysis (ICA) separates mixed images back into their statistically independent source signals when only the mixtures are observed. This lecture frames ICA through the singular value decomposition (SVD): since any mixing matrix A factors as a rotation, a stretch, and another rotation (U, sigma, V), the separation problem reduces to estimating and undoing each of those three transformations. The U rotation and sigma scaling are recovered from second-order statistics (maximal/minimal variance), while the final V rotation requires non-Gaussianity, found by maximizing the fourth-order moment (kurtosis).

## Key Takeaways
- Statistical independence means the joint probability distribution of the two images equals the product/pairing of the distributions of the two source signals; ICA tries to impose this as much as possible.
- The core difficulty of blind source separation is that we only ever observe mixtures of the signals, never the true sources S1 and S2 directly.
- Any mixing matrix A can be decomposed by the SVD into three operations — rotate (U), stretch (sigma), rotate (V) — so undoing A means undoing U, then sigma, then V.
- Step one recovers U: compute the variance of the mixed data as a function of direction theta, take the derivative and set it to zero to find the direction of maximal (and, 90 degrees away, minimal) variance, giving the unitary rotation matrix U.
- Step two recovers sigma: measure the stretch (sigma1, sigma2) along those directions and rescale by one over the square root of each singular value to squish the parallelogram back to unit variance in each direction.
- Step three recovers V: variance is already used up, so the last rotation is found by maximizing the fourth moment (kurtosis) — the angle of maximal non-Gaussianity.
- Non-Gaussianity is essential: purely Gaussian signals cannot be separated because if the sources share the same statistical distribution there is nothing to distinguish them; this same principle underlies stronger algorithms like fastICA.

## Detailed Notes

### Motivation: ICA, SVD, and Non-Gaussianity [00:07-01:13]
The lecture returns to using independent component analysis for image separation, motivated through the singular value decomposition — the key tool previously used for looking at correlations among data [00:07]. Here the SVD is repurposed to impose statistical independence as much as possible on the images being separated [00:24]. A critical requirement is non-Gaussian statistics: non-Gaussianity is needed to separate data meaningfully, not only for the SVD approach but even for the best algorithms, such as fastICA (covered two lectures later), which relies on non-Gaussianity to distinguish two independent signals [00:42].

### The Blind Source Separation Problem [01:13-02:39]
Statistical independence means the probability distribution of image one and two equals the probability distribution of signal one and signal two [01:13]. The problem is that only mixtures of these signals are available — we never have direct access to S1 or S2, only the mixed representations and measurements [01:30]. The motivating example from the prior lecture is a photograph of "The Judgment of Paris" by Flaxman, with a reflection off the glass in front of it showing the bookshelf and a view over buildings behind the camera [01:47]. Two measurements were taken at different polarization angles; the mixing matrix is unknown, and the objective is to reconstruct that mixing matrix in order to reproduce the original signal one and signal two [02:24].

### Framing Mixing as an SVD (Forward Problem) [02:39-04:00]
Contextualizing this with the SVD, the forward problem starts with two statistically independent directions, an S1 direction and an S2 direction, in some space [02:39]. The SVD consists of a U matrix, a sigma matrix, and a V matrix that rotate, stretch, and rotate [03:06]. This is how the mixing matrix arises: there is a matrix A such that A times the signal produces the mixed data, and each matrix A can be decomposed into a singular value decomposition — the product of three matrices performing rotation, stretch, rotation [03:20].

### The Separation Strategy: Undo U, Sigma, V [04:00-06:22]
The separation goal is to start from the mixed data and undo the rotations — undo U, undo sigma, undo V — to get back to statistically independent directions for the signal [04:00]. Estimating these rotations from data works because in the mixed space, PCA/SVD reveals two dominant directions: a direction of maximal variance and a direction of minimal variance, corresponding to sigma1 and sigma2 [04:32]. The assumption is that the maximal-variance direction is U1 and the minimal-variance direction is U2, computed via variance [04:59]. The variance along these directions gives the stretching (sigma) needed to rescale into a square [05:20]. The third step works on the fourth moment of statistics, finding the direction of maximal kurtosis to get the most non-Gaussianity — because if signals share the same statistical distribution you cannot tell them apart [05:32].

### Step One — Estimating U from Maximal Variance [06:22-08:38]
Step one computes the variance of the mixed signal for an unknown direction theta [06:22]. The direction orthogonal to theta (theta minus pi over two) gives the minimal variance if theta is maximal [06:39]. Writing out the variance from the measured data and simplifying with algebra, the direction of maximal variance is found by taking the derivative with respect to theta and setting it equal to zero [06:58]. One must check whether the solution is a maximum or minimum, with the direction 90 degrees away being the other extremum [07:24]. The derivative is taken, set to zero, and after manipulation yields the angle of maximal or minimal variance; plugging both in and comparing shows which is largest [07:37]. This produces the unitary rotation matrix U — estimated purely by picking the direction of maximal variance — so the rotation can now be undone [08:09].

### Step Two — Estimating Sigma (the Stretch) [08:38-09:31]
With the directions identified, step two handles the scaling. The stretch is measured as sigma1 in the maximal direction and sigma2 at 90 degrees from it [08:42]. Undoing these scalings brings the shape back to a square using one over the square root of sigma1 and one over the square root of sigma2, squishing the parallelogram back to unit variance in each direction [09:06]. This estimates the sigma matrix, so U and sigma are now both known [09:22].

### Step Three — Estimating V from Maximal Kurtosis [09:31-10:48]
The last step estimates the V matrix using higher-order statistics — the fourth-order moment, or kurtosis [09:31]. The goal is to find an angle (phi) with the maximum amount of kurtosis, i.e., maximum non-Gaussianity [09:41]. This matters because purely Gaussian signals cannot be separated; independent component analysis relies on the underlying signals having higher-order moments [09:51]. Just as variance was maximized in each direction, kurtosis is now maximized in each direction, since variance has already been used [10:06]. Writing out the kurtosis (the larger fourth moment), taking its derivative and setting it to zero gives a formula (derived in the book/notes) that, written in polar coordinates, constructs the angle and hence the V matrix [10:20].

### Summary: Reconstructing the Mixing Matrix [10:48-12:10]
The overall idea is to back out the transformation that took the data into the mixed space by treating it as an SVD, then recovering it through statistical assumptions [10:48]. Assembling the pieces gives the mixing matrix in SVD form; the matrix A (written as A inverse to undo the transformation) provides an analytic way, based on the data, to approximate the mixing matrix [11:03]. In summary, ICA assumes the two signals are statistically independent and maximizes directions to make them so — both in the second-order moment (variance) and in the kurtosis for the last rotation [11:34]. Understanding the SVD figure makes this a powerful conceptual way to handle statistically independent data [11:56].
