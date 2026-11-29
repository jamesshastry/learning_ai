---
aliases: ["digital image", "RGB image", "pixel array", "RGB array", "image tensor", "Pillow", "image"]
tags: [computer-vision, digital-imaging, representation, image-representation, pixel, colorspace, rgb, greyscale, python, animations]
type: concept
first_seen: cs4756/15
sources:
  - course: cs4756
    lecture: "15"
    timestamps: []
  - course: cs4756
    lecture: "16"
    timestamps: []
  - course: scientific-computing
    lecture: "33"
    timestamps: ["02:01"]
---
# RGB Image Representation

A 2D array representation of a scene captured by a camera sensor. An RGB image of width W and height H is represented as a [W, H, 3] array where each entry is an integer in [0, 255] encoding the red, green, or blue channel intensity at that pixel. The pixel is the smallest addressable element; its value is determined by the light intensity received at the corresponding photodetector on the CMOS sensor. In the camera model, the output of projection is a 2D pixel coordinate P' = [x', y']^T pointing to a specific location in this array.

## Key Points from Sources

- **cs4756 Lecture 15**
- **cs4756 Lecture 16**
- **scientific-computing Lecture 33**

## Related Concepts

- [[Perspective Projection]] (part of) — The image is the target of the perspective projection mapping.
- [[Principal Point]] (related to) — The principal point locates the optical axis within the image coordinate system.
- [[Camera Calibration]] (related to) — Calibration uses detected image coordinates of checkerboard corners as 2D observations.
- [[Convolutional Neural Networks]] (prerequisite for) — CNNs take raw image arrays as input and learn to extract features from them
- [[Hand-Designed Visual Features]] (prerequisite for) — Classical feature extractors (HOG, SIFT) operate on the raw pixel array
- [[Frame]] (related to) — Appends each frame in sequence to build the movie.
- [[FuncAnimation]] (related to) — Paired with Matplotlib's animation feature in this workflow.
