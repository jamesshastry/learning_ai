---
type: Lecture Notes
title: "Blind Source Separation of Images in Python"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "91"
video: https://youtube.com/watch?v=UZt_iI7Ux_s
tags: [blind-source-separation, image-separation, mixing-matrix, svd, principal-directions, kurtosis, cocktail-party-problem, python]
timestamp: 2026-07-05T00:00:00Z
---

# Blind Source Separation of Images in Python

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=UZt_iI7Ux_s)

## TL;DR
This lecture executes the image-separation problem from the previous two lectures in Python, using two statistically independent Sicilian photographs (a seascape at Ediche and a church in Pelmo) that are artificially mixed with a 2×2 mixing matrix. The goal of blind source separation is to recover the pure original signals from only the mixed data — the image analog of the cocktail party problem. The recovery is built by estimating a rotation matrix U from the maximum/minimum variance directions, undoing the stretching with a scaling matrix, and finding a second rotation V from the direction of maximal and minimal kurtosis, all downloadable as simple Python code on GitHub.

## Key Takeaways
- Blind source separation takes mixed data and reproduces the pure signals that produced it, without knowing the original sources in advance; images are just one example — the same idea applies to any data.
- Two visually distinct images are chosen because they look statistically independent, then combined with a 2×2 mixing matrix that takes each pair of images and blends them into two new mixed images.
- After mixing, each output visibly contains a ghost of the other image (the church overlays the seascape and vice versa), and the task is to clean them back apart.
- This is the same setup as the cocktail party problem: two conversations are mixed, you only hear the blend, and the goal is to cleanly pull out each conversation separately.
- The separation pipeline estimates the U matrix from the maximum-variance direction of the data (with the orthogonal direction being minimum variance), giving the two principal directions.
- A stretching (scaling) step then undoes the variance by scaling each principal direction by one over the square root of its variance (1/√σ₁, 1/√σ₂), bringing the data back into a square.
- The V matrix is found from the direction of maximal and minimal kurtosis, completing the estimate of the mixing structure; applying the recovered mixing matrix yields the cleaned original signals S1 and S2.
- Results are highly sensitive to the mixing: some mixings separate cleanly and others do not, and because real data always has some correlation, expect some crossover pollution between recovered signals.

## Detailed Notes

### Motivation and the Separation Problem [00:07-01:04]
As a final piece of the chapter related to the SVD, the lecture executes the image-separation problem from the previous two lectures in Python with an example file so the separation can be seen in action [00:07]. This is presented as not the most sophisticated method, but an intuitive one that helps you understand how to back out from the data how to undo, or estimate, the mixing matrix that produced your output signals [00:23]. Two images are used: a picture overlooking Ediche in Sicily and a church in Pelmo (Pedmo) in Sicily [00:44]. Because the two images are quite different in nature, they look like they could be statistically independent — they do not have much to do with each other [00:56].

### Mixing the Images with a 2×2 Matrix [01:04-01:47]
The two images are brought in and then mixed by defining a 2×2 mixing matrix [01:04]. Image one and image two are combined with the coefficients in the matrix, and then combined again, producing two new mixed images [01:16]. In the first mixed image you can clearly see the church in Pedmo overlaying the seascape of Ediche, and likewise the church in Palemo now has the seascape embedded upon it [01:30]. The goal is to clean these up to re-separate them [01:45].

### Blind Source Separation and the Cocktail Party Problem [01:47-02:25]
The whole idea behind blind source separation is that you are given mixed data and asked to reproduce the pure signals that produced it [01:50]. Here the original signals are known, but in general you would try to extract them [01:58]. This is the cocktail party problem: think of conversation one and conversation two that are mixed, so all you hear is the mixed version, and the goal is to pull out cleanly what the first and second conversations are [02:08]. It is done here with images, but it could be done with any kind of data [02:20].

### Estimating the U Matrix from Principal Directions [02:25-03:13]
Reviewing the previous lecture's approach, the first step was to estimate the angle — maximizing to find the maximum-variance direction of the data (one of the images), with the minimal-variance direction lying orthogonal to it [02:27]. These are the two principal directions associated with the data [02:42]. Using a formula derived last time, you take the data, compute the required quantities, and estimate the matrix, giving an estimation of the matrix U [02:50]. These are the formulas produced last time, and the Python code simply enacts them [03:05].

### The Scaling (Stretching) Step [03:13-03:38]
Next is the scaling, since there is a stretching step [03:13]. Whatever the variance is in the two principal directions, it can be undone to bring the data back into a square: one over the square root of the variance in one direction and one over the square root of the variance in the other [03:15]. With sigma 1 and sigma 2 defined, this gives the stretching matrix undone [03:26]. These computations are not very difficult and are all contained in the downloadable GitHub code [03:32].

### Finding the V Matrix via Kurtosis [03:38-03:57]
Finally, by finding the direction of maximal and minimal kurtosis, you arrive at a formula that gives the V matrix [03:45]. This is again not too hard to compute [03:51], completing the estimated components of the mixing structure.

### Results and Sensitivity of the Separation [03:57-05:45]
Showing the outcome, the two original images were mixed a couple of minutes earlier, and the code demonstrates the ability to extract them [03:57]. In one recovered image (Ediche) you still faintly see the signature of the cathedral, while the cathedral image itself is cleaned up nicely with no more of the cityscape visible [04:08]. The process is super sensitive to how the images are mixed: some mixings are very hard to separate and some are not, and here the mixing does a great job pulling out the cathedral but not as much the seascape [04:24]. This simple architecture infers or approximates the mixing matrix and pulls out the independent components; once you have your signals and mixing matrix, applying it yields your original signals S1 and S2, presumably cleaned up [04:50]. It did really well for one signal and not as well for the other, but it is an amazing feat overall [05:09]. Because the images are not completely statistically independent — and most data always has some correlations — there is always some crossover pollution of the data, though not too bad overall, and the whole example can be executed by downloading it from the Git repository [05:19].
