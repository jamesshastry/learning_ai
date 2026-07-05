---
type: Lecture Notes
title: "Diffusion and the Heat Equation for Image Processing"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "75"
video: https://youtube.com/watch?v=tyhoX7byE0k
tags: [heat-equation, diffusion, image-denoising, laplacian, fourier-transform, gaussian-filter, pde, finite-differences]
timestamp: 2026-07-05T00:00:00Z
---

# Diffusion and the Heat Equation for Image Processing

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=tyhoX7byE0k)

## TL;DR
The heat (diffusion) equation, normally used to model how thermal energy spreads through a medium, can be repurposed as a band-pass filter that denoises images. Taking the Fourier transform of the diffusion equation reveals that its solution is a Gaussian kernel — exactly the Gaussian filter used for denoising in the previous lecture. Treating a noisy image as the initial condition of a 2D PDE and evolving it in time smooths out high-frequency noise, with the key advantage that a spatially varying diffusion coefficient can localize smoothing to only the noisy patches of an image.

## Key Takeaways
- The heat equation, `∂u/∂t = D∇²u`, uses the Laplacian (two derivatives in x plus two derivatives in y) and a diffusion coefficient D; here D plays the role of band-pass filter strength.
- Fourier transforming the diffusion equation in x and y gives an exact analytic solution in the Fourier domain whose kernel is a Gaussian with `D(kx² + ky²)` — so solving the heat equation is equivalent to multiplying by a Gaussian filter.
- The huge advantage of the diffusion equation over a fixed Gaussian filter is that the diffusion coefficient can depend on position (x, y), letting you diffuse only where noise exists instead of everywhere.
- To solve the PDE numerically, discretize the two x-derivatives and two y-derivatives with standard finite differences (point in front + point behind − twice the current point), turning the PDE into an ODE system with a matrix A modeling the derivatives.
- The noisy image itself serves as the initial condition for the heat equation, which is then evolved forward in time.
- Longer evolution means more band-pass filtering: high-frequency content (including noise) is progressively removed, but too much evolution blurs away the image's real features.
- Denoising is about stopping at the right time — a balance between cleaning high-frequency noise and preserving image features; localized diffusion can clean a single noisy patch without touching the rest of the image.

## Detailed Notes

### From Heat Conduction to Image Denoising [00:07-00:59]
The lecture continues the topic of image processing by connecting it to PDEs and diffusion, framing the heat equation as a way to band-pass filter images to denoise them, just as in the previous lecture [00:07]. Normally the heat equation describes conduction of heat — thermal energy moving around and diffusing [00:35]. In this equation, del squared (`∇²`) is the Laplacian, typically two derivatives in x and two derivatives in y in two dimensions, and D is the diffusion coefficient [00:43]. Here these quantities play the role of a band-pass filter strength, and the process essentially creates a Gaussian structure [00:51].

### The Fourier Solution Is a Gaussian Filter [00:59-01:37]
To see why this creates a Gaussian, take the Fourier transform of the equation in x and y, which allows it to be solved analytically [00:59]. In the Fourier domain you obtain the exact solution for this linear equation [01:12]. The kernel is a Gaussian, with the form involving `D kx² ky²` (i.e., `D(kx² + ky²)`) [01:16]. This is exactly like the filters used previously — in the last section a Gaussian filter was multiplied in — so that is precisely what the heat equation is doing [01:24].

### The Advantage: Spatially Varying Diffusion [01:37-02:07]
There is one huge advantage to the diffusion equation over a plain Gaussian filter [01:37]. Instead of just a fixed Gaussian filter, you could solve the heat equation with a diffusion term that depends on position in x and y [01:46]. This matters because if noise is present in only one part of an image, you can diffuse only around that noise rather than everywhere [01:55].

### Discretizing the PDE with Finite Differences [02:07-02:55]
To solve this PDE, you discretize it: take two derivatives in x and two derivatives in y using standard finite differences [02:07]. As covered in earlier book sections on solving PDEs, you discretize a PDE (in 1D you lay down a set of points and arrange the data), producing an ODE system of differential equations where the matrix A models the two derivatives [02:21]. With finite differences, the second derivative is approximated by the point in front plus the point behind minus twice the current point [02:38]. In 2D you do the same thing, obtaining the same kind of equation with a slightly different arrangement of the data [02:47]. The crucial step: the image is taken as the initial condition for the heat equation [02:55].

### Worked Example: Denoising Latte Art [03:03-04:04]
For the example, the instructor takes an image (latte art), converts it to black and white, and adds noise to it [03:11]. This noisy image is run through the heat equation — thrown into a 2D PDE — and as it evolves it acts as a filter [03:22]. The longer it evolves, the more it band-pass filters; eventually you see heavy blurring because all the high-frequency content is gone [03:35]. For denoising you stop at some intermediate point to get a nice balance: cleaning up the high-frequency noise without diffusing so much that all the features are lost [03:48].

### Localized Diffusion and Further Reading [04:04-04:44]
If noise existed in only one patch, you could apply diffusion only in that patch, which is very nice because it leaves the rest of the image untouched [04:04]. This is one way to use the diffusion equation for image processing, and there are entire books on image processing with PDEs — Tony Chan wrote one on the subject [04:16]. The lecture closes by emphasizing the deep and beautiful connections between solving PDEs and image processing [04:30].
