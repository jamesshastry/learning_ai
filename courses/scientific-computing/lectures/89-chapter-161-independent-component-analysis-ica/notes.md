---
type: Lecture Notes
title: "Independent Component Analysis and Blind Source Separation"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "89"
video: https://youtube.com/watch?v=TCCtXhwugRA
tags: [independent-component-analysis, blind-source-separation, cocktail-party-problem, statistical-independence, non-gaussianity, mixing-matrix, pca-contrast]
timestamp: 2026-07-05T00:00:00Z
---

# Independent Component Analysis and Blind Source Separation

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=TCCtXhwugRA)

## TL;DR
Independent component analysis (ICA) separates a set of mixed measurements back into the individual statistically independent source signals that produced them. Unlike PCA, which finds dominant correlated directions in data, ICA assumes the underlying sources come from different sources and are statistically independent, and it exploits their differing (non-Gaussian) distributions to pull them apart. The canonical framing is the cocktail party problem — recovering separate conversations from mixed microphone recordings — where neither the mixing matrix A nor the original signals S are known, only the recordings X.

## Key Takeaways
- ICA differs from PCA: PCA (via the SVD) finds dominant features and correlations in data, while ICA seeks statistically independent components buried inside mixed data.
- The core model is a linear mix: recordings X are produced by a mixing matrix A acting on independent source signals S, framed as an AX = B type problem where you know only X.
- The central difficulty is that neither the mixing matrix A nor the original signals S are known — only their mixed versions — so you cannot simply invert A to recover the sources.
- ICA is also called blind source separation and appears in radar, separating conversations, and separating images — any setting with independent statistical quantities to disentangle.
- The key assumption that makes the problem solvable is that the source signals are statistically independent, which lets you approximate A.
- Statistical independence works only because the sources have different distributions; if both sources were Gaussian you could not tell them apart.
- PCA on data with two very different independent directions would pick one dominant direction, whereas ICA identifies both independent directions correctly.
- A concrete example is a photo of a painting behind glass: the picture and the reflected room are two statistically different superimposed images that can be separated (here using two polarizer angles to get two measurements).

## Detailed Notes

### From PCA to ICA [00:07-01:13]
The lecture transitions from principal component analysis (PCA) to independent component analysis (ICA) [00:12]. PCA, computed via the singular value decomposition (SVD), examines how data is correlated together and pulls out dominant features or correlations [00:15]. ICA is different: it still looks at features in data, but under a major assumption — that the collected data comes from different sources, and inside that data are the independent components [00:39]. Here "independent components" means statistically different components, and the goal is that given a mixed signal, you pull out the individual components that make up the data [00:56].

### The Mathematical Model and the Cocktail Party Problem [01:13-02:36]
The problem is formulated with two signals S1 and S2, and two recordings or data streams, but you never get to listen to S1 or S2 independently — you always have them mixed, with the mixing given by coefficients Aij [01:14]. This is the classic cocktail party problem: with two conversations and two microphones, can you pull the two conversations apart, since everywhere in the room you hear both at once? [01:37]. In this scenario S1 and S2 are the conversations, X1 and X2 are the microphone recordings, and the mixing relates to the room layout [02:04]. Typically you do not know how they are mixed (you do not know the Aij), and all you have are the recordings X1 and X2 — not the original signals [02:18].

### Blind Source Separation and the AX = B Framing [02:36-04:19]
Stated generally: with N signals recorded independently and N recordings, the aim is to determine the N independent signals actually being recorded and separate them [02:36]. This is also called blind source separation, an important problem arising in radar, pulling apart conversations, and pulling apart images — anywhere two independent statistical quantities must be separated from measurements [02:57]. Mathematically, each recording is a mix of all the signals with different coefficients, reducing to an AX = B type problem where X is the signal (recordings), A is the mixing matrix, and S are the independent components [03:15]. The apparent easy solution is to invert A and apply it to the recordings to reconstruct the signals [03:42]. The real problem is that neither A nor S is known — only the mixed versions — which is where all the interesting mathematical structure comes from [03:56].

### The Key Assumption: Statistical Independence [04:19-05:03]
Because A is unknown, some assumption about the signals is required. The main assumption is that the signals are statistically independent, and this framing is what allows the problem to be solved [04:19]. Even without knowing A, it can be approximated by using the concept that the two signals are statistically independent [04:37]. That is what ICA does: it determines statistically different signals [04:48].

### Contrast with PCA: Why Distributions Matter [05:03-06:45]
Graphically, take a long, skinny statistical distribution; applying PCA (least-squares fitting in this space) yields a principal component lying along that direction [05:03]. A more interesting second case has an additional independent set that clearly looks different from the first data set [05:26]. Applying PCA there gives a single "most important direction" (the magenta curve), but with two very different directions you really want ICA to report both directions separately [05:40]. This all hinges on the sources having different distributions — you can see with your eye that the thin distributions look quite different [06:04]. If both were Gaussians, they would look the same and you could not tell the two signals apart, which is why statistical independence really matters: you exploit the different statistical distributions so you can tell which data belongs to which signal [06:20].

### Image Separation Example: Painting Behind Glass [06:45-09:10]
ICA is presented through image separation, where two images get mixed together [06:51]. This happens naturally with a painting or picture behind glass, as seen at a museum: photographing it captures both the painting behind and the reflection off the glass of the room the image is in, giving two superimposed, statistically different images [06:56]. The reflected room differs statistically from the painting, so that statistical difference can be used to subtract out the reflection [09:00 context, 07:34]. The instructor's own experiment photographed "The Judgment of Paris" by John Flaxman hanging behind glass, with the office window and bookshelf visible as a reflection superimposed on the etching [07:49]. Two pictures were taken with a polarizer at two different rotations, producing two measurements (effectively two mixing conditions) of the two statistically independent images [08:41].

### Toward a Solution via the SVD [09:10-10:15]
Humans naturally subtract out reflections in their brain to see the painting behind; the goal here is to do the same separation computationally [09:20]. The approach is motivated by separating the sources using the singular value decomposition [09:35]. Restating the setup: independent signals come in, get mixed by an unknown mixing matrix, and produce the output measurements; the task is to estimate the mixing matrix so the original signals can be estimated [09:45]. This entire program, motivated by the SVD, is the idea of independent component analysis, which the next material will develop [10:07].
