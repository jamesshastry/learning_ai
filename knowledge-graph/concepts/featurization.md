---
aliases: ["Feature Extraction for Sensor Data"]
tags: [machine-learning, sensing, features]
type: concept
first_seen: cs347/02
sources:
  - course: cs347
    lecture: "02"
    timestamps: []
---
# Featurization

The step that transforms raw sensor input into a form that is informative for a machine learning algorithm, with the exact transform depending on sensor and application. Examples are spectrograms for audio, MFCCs for surface acoustics, MPF features for sEMG, and bandpass filters for watch IMU data.

## Key Points from Sources

- **cs347 Lecture 02**

## Related Concepts

- [[Spectrogram]] (uses) — Audio features come from STFT, MFCC, and log mel spectrograms
- [[End-to-End Sensing Pipeline]] (part of) — Step 2 of the pipeline
- [[Sensor Foundation Model]] (contrasts with) — Learned backbones reduce the need for hand-designed features
