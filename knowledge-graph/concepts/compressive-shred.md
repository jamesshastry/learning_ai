---
aliases: ["SHRED", "shallow recurrent decoder", "parametric shallow recurrent decoder", "compressive shallow recurrent decoder", "sensing with recurrent decoder", "shallow recurrent decoder network", "SHallow REcurrent Decoder"]
tags: [shred, parametric-pdes, lstm, state-reconstruction, pod, state-estimation, sequence-models, reduced-order-modeling, sparse-sensing, neural-networks]
type: concept
first_seen: scientific-computing/106
sources:
  - course: scientific-computing
    lecture: "106"
    timestamps: ["04:46", "15:42", "16:14", "22:04"]
  - course: scientific-computing
    lecture: "107"
    timestamps: ["13:45", "14:07"]
  - course: scientific-computing
    lecture: "109"
    timestamps: ["01:04", "10:07"]
  - course: scientific-computing
    lecture: "87"
    timestamps: ["00:08", "01:01", "15:22"]
  - course: scientific-computing
    lecture: "88"
    timestamps: ["06:41", "07:05"]
---
# Compressive SHRED

A SHRED variant trained on sensor data drawn from many times and many parameter scenarios: an LSTM encodes the padded and lagged sensor history, a shallow decoder outputs reduced-basis coefficients, and in the online phase a new parameter's sensor readings alone yield the high-dimensional state — parameters may be unknown, and can even be estimated as an additional network output.

## Key Points from Sources

- **scientific-computing Lecture 106**
- **scientific-computing Lecture 107**
- **scientific-computing Lecture 109**
- **scientific-computing Lecture 87**
- **scientific-computing Lecture 88**

## Related Concepts

- [[Parameter-to-State Map]] (contrasts with) — SHRED uses a sensor-to-state map, so parameters need not be known.
- [[Compressive Training]] (composes) — The decoder is trained against reduced coefficients rather than the full state.
- [[Proper Orthogonal Decomposition]] (component of) — The POD/SVD basis provides the compression and the decompression step.
- [[Sensor-Position Agnosticism]] (enables) — SHRED's recurrent encoding removes dependence on optimal sensor placement.
- [[Ensemble of SHRED Models]] (extends) — Ensembling multiple SHRED models adds uncertainty quantification.
- [[SHRED Latent Space Regularization]] (composes) — Its latent space is the object being constrained.
- [[Separation of Variables]] (example of) — SHRED is a generalization of separation of variables into learned time and space pipes.
- [[Recurrent Sequence Model]] (composes) — Uses a recurrent model as its temporal (time pipe) component.
- [[Shallow Decoder Network]] (composes) — Uses a shallow feed-forward decoder as its spatial component.
- [[Sensing Problem]] (related to) — Solves the sensing problem by mapping sensor time histories to the full state.
- [[LSTM]] (composes) — The recurrent component that encodes the measurement trajectory.
- [[Static Sparse-Sensing Problem]] (contrasts with) — SHRED uses temporal history rather than a single time-t measurement.
