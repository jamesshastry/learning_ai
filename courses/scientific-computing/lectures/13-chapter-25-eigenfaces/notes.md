---
type: Lecture Notes
title: "Eigenfaces: Face Recognition with Eigenvalues and Eigenvectors"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "13"
video: https://youtube.com/watch?v=eREZEfoNfDc
tags: [eigenfaces, eigenvectors, correlation-matrix, face-recognition, dimensionality-reduction, image-as-vector, projection, computer-vision]
timestamp: 2026-07-05T00:00:00Z
---

# Eigenfaces: Face Recognition with Eigenvalues and Eigenvectors

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=eREZEfoNfDc)

## TL;DR
Eigenfaces were one of the earliest computer-vision applications of the eigenvalue/eigenvector problem, developed in the 1980s and 90s for human face recognition. The idea is to flatten face images into vectors, stack them into a data matrix, form a correlation matrix from inner products, and compute its eigenvectors — the "eigenfaces" — which capture the dominant shared features of faces. Any new face can then be projected into this low-dimensional eigenface coordinate system and compared to known faces, moving recognition out of raw pixel space and into an intuitive feature space.

## Key Takeaways
- Eigenfaces originated in early-1990s computer vision as a way to extract features from images for face recognition, built directly on the eigenvalue problem.
- Images must be preprocessed to be comparable: converted from RGB to grayscale, cropped roughly the same, and resized to a common resolution (here 120 × 80 pixels).
- Each image is unrolled into a row vector of length 120 × 80, and the 20 images (five each of five people) are stacked into a data matrix B.
- Correlation between images is captured by inner products (dot products): a high value means high correlation, a low value means the images are nearly orthogonal.
- The correlation matrix (B·Bᵀ) scores how every image projects onto every other; faces correlate highly because everyone shares eyes, nose, and ears.
- The eigenvectors of the correlation matrix are the eigenfaces; the dominant ones visibly resemble faces and encode the largest shared features, ordered by eigenvalue magnitude.
- Any face can be projected onto the 20 eigenvector directions to get a compact representation; different people occupy visibly different regions of this eigenface coordinate system, which is the basis of early facial recognition.
- Projecting a new (out-of-set) face into eigenface space and comparing its correlation with known faces identifies who it most resembles — a low-dimensional approximation and reconstruction of the original.

## Detailed Notes

### What Eigenfaces Are [00:08-01:00]
The lecture introduces eigenfaces as a fun exercise and one of the more interesting early applications of eigenvalues and eigenvectors in computer vision, dating to the early 1990s [00:11]. The problem it addresses is how to extract features from images to do face recognition, and it is built directly on the eigenvalue problem covered earlier [00:27]. The name "eigenfaces" comes from those early 1980s and 90s developments when image recognition for human faces was first being built [00:45].

### Bringing In and Preprocessing Images [01:00-02:44]
The first step is to bring in images using specialty Python image packages, reading files such as `fed1.jpeg` (an image of Roger Federer) [01:13]. Each color image is converted from RGB to grayscale and resized to a common pixel size so comparisons are fair — you cannot mix high- and low-resolution images or differently cropped faces [01:23]. The images were scraped from the internet and cropped roughly the same, keeping most of the face proportioned similarly [01:38]. The demo uses five faces — George Clooney, Barack Obama, Margaret Thatcher, and Matt Damon — all standardized to 128 pixels in height and 80 in width (120 × 80) [02:00].

### Average Faces and Thinking in Pixel Space [02:44-03:24]
With standardized images, the goal is to think about pixel space and look for features and commonality among the faces [02:44]. One simple operation is to compute the average face of each person by taking their five images and averaging them [03:03]. Even though the images are not perfectly aligned — which produces blurriness — you can still recognize who each averaged face is [03:14].

### Correlation as Inner Products [03:24-04:13]
Next the lecture looks for correlations among the images, where correlation means the dot product (inner product) between images [03:29]. Taking the dot product of a Matt Damon picture with a Barack Obama picture answers how much of Matt Damon is projected in the Obama direction (or Clooney, or Thatcher) [03:37]. Inner products thus represent how much the images are correlated — the correlation of two vectors is just their dot product [03:57].

### Building the Data Matrix [04:13-04:44]
Everything is arranged into a big matrix B where each image is a row vector of length 120 × 80 [04:13]. There are 20 images total — five each for Obama, Matt Damon, Clooney, and Thatcher — so the matrix is 20 rows by (120 × 80) columns [04:27]. This is the matrix of data used for the analysis [04:40].

### The Correlation Matrix [04:44-05:54]
From the data matrix, the correlation matrix is computed as B·Bᵀ (the lecture notes it should be B·Bᵀ, correcting a spoken "B transpose B") [04:45]. Each entry asks how one image's inner product compares against itself and against every other image — a Matt Damon image against all five Matt Damons, and against the Clooney, Obama, and Thatcher images [04:54]. The result is a score for how each of the 20 images projects onto all 20 others: a large value means strong correlation, a low value means little correlation or near-orthogonality [05:29]. With faces the correlations tend to be high because everyone has eyes, a nose, and ears, so there is a lot of shared commonality captured by these inner products [05:40].

### Eigenvectors as Eigenfaces [05:54-07:19]
Once the correlation matrix is formed, its eigenvalues and eigenvectors are computed using NumPy's linear algebra module (`LA`), applied to the B·Bᵀ product [05:56]. These eigenvectors are the eigenfaces and represent the features used to build face-recognition algorithms [06:02]. The first five eigenvectors are returned along with eigenvalues for all 20 [06:32]. The most dominant eigenvectors actually look like faces — capturing eyes, hair, and facial structure — because they encode the dominant shared features across all faces, with the first being most dominant and later ones filling in additional features [06:45].

### Projecting Faces into Eigenface Space [07:19-09:11]
Any image can be represented in the new eigenface coordinate system by projecting it onto the eigenvectors and asking how it looks in those natural coordinates [07:19]. Projecting an image onto the 20 eigenvector directions yields a set of bars showing the strength of the projection in each direction [07:56]. The average Clooney face is spread out across directions, Obama has strong features in the first two directions plus the fifth, Thatcher projects strongly onto the second and third directions, and Matt Damon is strong in the first, third, and fifth [08:14]. In eigenvector space, Clooney, Thatcher, Obama, and Damon all look very different, which is the basis of early facial recognition [08:54].

### Recognition of New Faces [09:11-11:47]
Recognition moves out of pixel space into this feature (eigenface) space: each person has a characteristic representation, and a new picture is projected in to see what it looks like and which known person it matches [09:21]. A new Margaret Thatcher picture not in the training set is projected onto the 20 eigenvectors, giving a 20-dimensional reconstruction, and its dot products against the five original images are examined [10:08]. Meryl Streep — who played Thatcher in a movie — is projected in and shows high correlation with the Thatcher pictures, in some projections looking even more like Thatcher than Thatcher herself, whereas Hillary Clinton's projection matches the Thatcher modes far less [10:38].

### Wrap-Up: Projection, Coordinates, and Beyond [11:47-14:16]
As a final experiment, the instructor projects his own picture into the 20-dimensional eigenface space, producing a blurred low-dimensional approximation, then checks which known face he most resembles (turning out to be Matt Damon and Thatcher rather than the hoped-for Clooney) [11:47]. The example highlights two core ideas — projection and the use of a coordinate space built from eigenvectors — and notes that eigenfaces are intuitive because you can literally see the exploitable structure in them [13:17]. It closes by placing eigenfaces as an early computer-vision framework that used eigenvalues and eigenvectors in a new way, a foundation that has since matured into neural-network-based technologies [13:48].
