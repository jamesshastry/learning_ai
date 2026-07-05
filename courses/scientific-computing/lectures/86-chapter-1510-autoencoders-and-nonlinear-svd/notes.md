---
type: Lecture Notes
title: "Autoencoders as a Nonlinear Generalization of the SVD"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "86"
video: https://youtube.com/watch?v=NlkKjlvPUBQ
tags: [autoencoders, nonlinear-svd, latent-space, pytorch, dimensionality-reduction, yale-faces, neural-networks, hyperparameters]
timestamp: 2026-07-05T00:00:00Z
---

# Autoencoders as a Nonlinear Generalization of the SVD

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=NlkKjlvPUBQ)

## TL;DR
The SVD (and DMD) are linear dimensionality-reduction tools — interpretable and easy to work with, but limited when data has strong nonlinearities. Autoencoders generalize the SVD concept by mapping input data through a deep neural network into a low-dimensional latent space and back out, trained so the reconstruction matches the input as closely as possible. Demonstrated on the Yale Faces dataset in PyTorch, an autoencoder learns a non-orthogonal, nonlinear basis that can represent faces better than SVD/PCA — even with a single latent mode — at the cost of training effort and some loss of interpretability.

## Key Takeaways
- SVD and DMD are essentially linear mappings: decompose a matrix into orthonormal components and project into those subspaces — interpretable but limited in performance, especially for strongly nonlinear data.
- An autoencoder generalizes the SVD by mapping the input X through a deep neural network into a low-dimensional latent space Z, then decoding back to a reconstruction X-tilde.
- Training minimizes the L2 norm of (X − X-tilde) across a batch of training data, so the network learns to reproduce its inputs after passing through the bottleneck.
- The encoder plays the role of the U matrix (projecting into a low-dimensional space) and the latent dimension acts like the rank of the approximation, but everything is now a nonlinear transfer function rather than a matrix multiply.
- On Yale Faces, SVD/PCA gives orthonormal "eigenfaces" that any face is a linear combination of; the autoencoder instead learns a completely different, non-orthogonal basis.
- The autoencoder can represent the faces well even with a single latent mode, whereas SVD needs five to ten modes to reach a comparable regime.
- Training exposes several hyperparameters (learning rate, batch size, optimizer, loss function, number of epochs, latent dimension); inactive latent variables reveal that the chosen latent dimension can be reduced.

## Detailed Notes

### Motivation: Generalizing the Linear SVD [00:07-01:12]
The goal is to find machine-learning tools that generalize the SVD or DMD concepts used up to this point. Both SVD and DMD are essentially linear mappings — ways of taking a matrix, decomposing it into linear components (orthonormal units), and projecting into those spaces, all built on linear-algebra concepts underneath [00:22]. This is nice because it is interpretable and easy to work with, but there can be a limit on performance [00:46]. When the data has strong nonlinearities, the question becomes how to generalize these reduction concepts — and one answer is autoencoders and decoders, essentially a way to do a nonlinear SVD [00:53].

### Autoencoder Structure and Training [01:12-02:07]
Where an SVD gives a linear map into a subspace, an autoencoder takes the input space, maps it through a deep neural network into a low-dimensional latent space, and then maps it back to the output [01:27]. X comes into the latent space and back out as X-tilde, and the two should be as close as possible — that is how the network is trained [01:42]. The training objective is to minimize the L2 norm of the difference X − X-tilde across a batch of training data [01:55]. Part of the network acts like the U matrix, projecting into the low-dimensional space Z [02:08].

### Latent Space as a Nonlinear Rank Approximation [02:07-03:15]
The latent space example shown uses two latent variables, like a rank-two approximation, but one could use five, ten, or twenty — analogous to picking the rank of the approximation [02:19]. Coming in with U and back out with U-star, these are now nonlinear generalizations of the SVD's linear factors [02:32]. How the data looks in that space is captured by the values that "light up" Z in the latent-space matrix [02:42]. Unlike the SVD, which is just a matrix multiply, the autoencoder passes through a set of layers with nonlinear transfer functions, and all the weights must be trained to map the data [02:57].

### The Yale Faces Example and SVD/PCA Baseline [03:15-05:01]
The lecture returns to the Yale Faces dataset (available on the accompanying GitHub), a simple example that trains easily on a laptop [03:15]. Yale Faces contains faces under different shading conditions, and the interest is in finding the low-rank subspaces so classifiers or feature-space analysis can be built [03:30]. An SVD of this data yields dominant PCA modes — the PCA faces or "eigenfaces" — and any face can be constructed as a linear combination of this orthonormal set [04:04]. This is very interpretable: one person's face is one linear combination of these orthogonal modes, another person's is a slightly different combination [04:23]. Because it is a small, nicely cropped dataset, it works reasonably well but would need more data to do a good job [04:48].

### Building the Encoder-Decoder in PyTorch [05:01-07:23]
Instead of the SVD, an encoder and decoder are built using PyTorch (torch), bringing in tools like data loaders and tensor datasets [05:01]. The encoder is the top part and the decoder the bottom [05:33]. Incoming images have an input dimension; the encoder's first layer goes from that input dimension to 256, then 256 to 128, then 128 down to the latent dimension, which is a chosen parameter (e.g., five or ten) [05:45]. Three ReLU activation layers pinch the data down into the latent space [06:06]. Decoding is made symmetric — from the latent dimension back up to 128, 256, and the original input dimension — though the encoder and decoder need not be symmetric; it was done that way for simplicity [06:26]. The full neural network defines a forward pass made of the two pieces, encoder then decoder, acting as a feedforward network in and back out [07:07].

### Training Setup and Hyperparameters [07:23-08:52]
Before training, all data is turned into tensor objects and a batch size is chosen; the data is shuffled (set to true) to get ready for training [07:25]. The autoencoder uses Adam as the optimizer, minimizes the mean square error, and uses a learning rate of 0.001 [07:52]. This already introduces four hyperparameters — learning rate, batch size, optimizer choice (Adam vs. stochastic gradient descent or others), and loss function [08:02]. Training runs for 500 epochs, bringing in data and optimizing, reporting the loss every tenth epoch [08:23]. The whole network is compact, available on GitHub, and trains quickly on a laptop [08:39].

### Autoencoder Modes vs. SVD Modes [08:52-10:19]
The latent space dimension used was around 20, and the first ten autoencoder modes are examined [08:52]. To look at an autoencoder mode with a latent dimension of, say, 20, one feeds in a one-hot vector (1 0 0 0 0...), decodes it to get the first picture, then (0 1 0 0 0...) for the second, and so on [09:20]. These modes have very different structure than the SVD/PCA modes — they are not orthogonal, and they do not have to be, because the autoencoder uses nonlinear transfer functions in and out [09:46]. This is a completely different basis for building and representing the faces in the latent space [10:00].

### Reconstruction Error and Latent-Variable Utilization [10:19-13:05]
Comparing approximation error against the number of modes, the SVD requires quite a few modes — at least five to ten — to reach a good representation of the eigenface dataset [10:31]. The autoencoder, by contrast, does a really good job of representing the Yale faces even with a single latent mode, and continues to improve, generally outperforming the SVD in representation, though at the cost of training and with unclear generalization [10:53]. Running all the training data through and examining its projection onto each of the 20 latent dimensions shows that some latent variables (e.g., Z1, Z3, Z4) vary a lot while others (Z2, Z5) do essentially nothing [11:36]. About six directions are doing almost nothing, indicating that 20 latent variables were not needed — one could drop to 14 and retrain, removing the inactive ones [12:14]. The latent dimension is typically chosen through hyperparameter tuning [12:28]. This simple example shows how deep neural nets generalize SVD and PCA to find latent representations; the technique is very powerful but often sacrifices some interpretability, which matters especially in science and engineering where seeing what the tool is learning is valuable [12:41].
