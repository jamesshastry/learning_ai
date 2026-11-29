---
aliases: ["eigen faces", "igen faces", "PCA faces", "PCA modes", "Yale Faces"]
tags: [eigenfaces, computer-vision, svd]
type: concept
first_seen: scientific-computing/13
sources:
  - course: scientific-computing
    lecture: "13"
    timestamps: ["00:11", "06:02", "06:45"]
  - course: scientific-computing
    lecture: "86"
    timestamps: ["04:04", "09:46"]
---
# Eigenfaces

Eigenfaces are the eigenvectors of the correlation matrix of face images, forming a feature basis whose dominant components visibly resemble faces and capture the largest shared facial features for recognition.

## Key Points from Sources

- **scientific-computing Lecture 13**
- **scientific-computing Lecture 86**

## Related Concepts

- [[Eigenvectors of the Correlation Matrix]] (example of) — Eigenfaces are precisely the eigenvectors of the face correlation matrix.
- [[Face Recognition]] (prerequisite for) — They provide the feature basis on which early face recognition is built.
- [[Singular Value Decomposition]] (example of) — Eigenfaces are the dominant modes produced by an SVD of face data.
- [[Autoencoder]] (contrasts with) — Autoencoder modes are non-orthogonal, unlike orthonormal eigenfaces.
