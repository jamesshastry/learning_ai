---
aliases: ["projection onto training modes"]
tags: [pod, train-test-split, projection, model-reduction]
type: concept
first_seen: scientific-computing/108
sources:
  - course: scientific-computing
    lecture: "108"
    timestamps: ["04:53", "07:25", "07:41"]
---
# POD Projection of Validation and Test Data

Rather than recomputing a POD for held-out data, the validation and test snapshots are projected onto the spatial POD modes obtained from the training snapshots, which requires the train/validation/test split to occur before the decomposition.

## Key Points from Sources

- **scientific-computing Lecture 108**
