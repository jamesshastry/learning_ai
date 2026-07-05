---
type: Lecture Notes
title: "SHRED for Sensing: Reconstructing High-Dimensional Fields from Sparse Sensors"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "88"
video: https://youtube.com/watch?v=OPL76N00yvk
tags: [shred, sparse-sensing, reconstruction, lstm, shallow-decoder, mobile-sensors, pod-modes, dynamical-systems]
timestamp: 2026-07-05T00:00:00Z
---

# SHRED for Sensing: Reconstructing High-Dimensional Fields from Sparse Sensors

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=OPL76N00yvk)

## TL;DR
This lecture applies the SHallow REcurrent Decoder (SHRED) architecture to sensing problems: reconstructing a high-dimensional state (e.g., sea-surface temperature) from a handful of sparse sensor measurements. It contrasts static reconstructions — linear POD-based methods and shallow decoder networks that use only current measurements — with SHRED, which feeds an entire trajectory of sensor measurements through an LSTM to exploit temporal history. SHRED dramatically outperforms linear and static methods, needs far fewer sensors, and extends naturally to mobile sensors and parametrically varying data.

## Key Takeaways
- The static sparse-sensing problem seeks a map F from a small set of sensor measurements y ∈ R^M to a high-dimensional state x ∈ R^N (with M ≪ N), using only measurements at time t to reconstruct the field at time t.
- Linear data-driven reconstruction takes the SVD (POD) of a training data matrix to get POD modes, uses a measurement matrix C made of rows of the identity (each row picks out one sensor location), and reconstructs by inverting C restricted to the first r modes — which demands well-conditioned, principled sensor placement.
- Nonlinear reconstructions, such as a shallow decoder network (a feed-forward neural net from y to x), relax sensor-placement constraints and handle strongly nonlinear systems better.
- Both linear and shallow-decoder methods are "static": they ignore that a dynamical system evolves in time, discarding valuable temporal information — analogous to a control engineer using a single snapshot instead of a Kalman filter.
- SHRED runs an entire trajectory of sensor measurements through an LSTM and feeds only the last hidden state into the shallow decoder, incorporating temporal history without inflating the decoder's input dimension by stacking time-delayed copies.
- SHRED is a minimal PyTorch model (just an initialization and a forward function) yet greatly outperforms linear (QR/POD, "qrp") and static methods on atmospheric ozone and sea-surface temperature, staying robust to noise and needing only one to three sensors.
- SHRED supports time-varying (often periodic) measurement operators, enabling mobile-sensor applications: sea-surface temperature from shipping lanes, reconstruction of a propagating detonation wave, and mapping ankle angles to full-body biomechanics — generalizing across parametric variation and to withheld subjects.

## Detailed Notes

### Framing the Static Sparse-Sensing Problem [00:00-02:52]
The speaker, Yan Williams (a mechanical engineering PhD student at UW), continues from Nathan Kutz's prior lecture on SHRED (shallow recurrent decoders) as an architecture, now focusing on its use for sensing [00:00]. Two papers ground the talk: "sensing with shallow recurrent decoder networks" and a follow-up on leveraging arbitrary mobile sensors, with GitHub links in the description [00:28]. The static sparse-sensing problem has a high-dimensional state X ∈ R^N (guiding example: sea-surface temperature) and a set of measurements y ∈ R^M with M ≪ N; the goal is to reconstruct the whole field from sparse sensor measurements [00:46]. Mathematically we seek a map F from sensor measurements to (an approximation of) the high-dimensional state [01:22]. It is "static" because it relies only on measurements at time t to reconstruct the global field at time t — a limitation that SHRED will later relax [01:32].

### Linear Data-Driven Reconstruction with POD Modes [02:52-04:53]
For a linear reconstruction, one assumes training data assembled into a matrix X whose columns are the high-dimensional state (e.g., sea-surface temperature) at successive times, then takes its singular value decomposition (SVD / POD) [00:52 context, 01:57]. The SVD is a workhorse in machine learning; here it yields POD modes (the U sub-r matrix) [02:34]. The measurement matrix C is linear and should consist of rows of the identity matrix, so it picks out individual sensor locations rather than a linear combination of temperatures across places [02:52]. Given C, the training data, and the first r POD modes, a reconstruction is obtained by multiplying the POD modes by the inverse of C restricted to r modes and the measurements y [03:26]. Intuitively, the sensor measurements yield estimates of the coefficients of the first r POD modes; for this to work well, the conditioning of the inverse must be manageable, which requires a principled sensor-placement scheme — and lack of control over placement plus the desire to handle nonlinear PDE-governed fields motivates nonlinear reconstructions [03:45].

### The Shallow Decoder Network (Static Nonlinear) [04:53-06:11]
A shallow decoder network keeps the same training-data-plus-measurements setup but replaces the linear operator with a feed-forward neural network trained to map sensor measurements y directly to the high-dimensional state x [04:53]. This gives greater flexibility in the systems considered — more strongly nonlinear systems — and better performance when sensors cannot be placed where desired [05:23]. However, it is still static, which is a fundamental limitation for dynamical systems. These methods have been applied both to sea-surface temperature and to data sets like eigenfaces; eigenfaces have no temporal history to leverage, but for a dynamical system ignoring that the system evolves in time discards a great deal of information [05:41].

### Motivation from Control: SHRED and Recurrence [06:11-07:56]
A control engineer would never estimate a system from a single time-t measurement; instead they devise a Kalman filter to get a more nuanced full-state estimate from limited measurements [06:11]. This inspires SHRED: a neural architecture that incorporates not just the current measurement y_t but a history of sensor measurements when reconstructing x_t, naturally done via a recurrent network [06:41]. Whereas a plain shallow decoder feeds only the last sensor measurement into the decoder, SHRED runs entire trajectories of sensor measurements through an LSTM and feeds the LSTM's last hidden state into the shallow decoder [07:05]. This incorporates all the temporal information without augmenting the decoder's dimension by stacking time-delayed copies of the measurements — the recurrent network is naturally designed for such sequential data and yields significant performance gains [07:35].

### A Minimal Model and Benchmark Results [07:56-10:07]
SHRED is remarkably simple: a minimal PyTorch instantiation with just an initialization and a forward function suffices in many cases, yet the recurrent architecture achieves excellent performance [07:56]. On an atmospheric ozone data set (~2,600 samples across latitude, longitude, and elevation), SHRED visually and greatly outperforms the linear "qrp" (QR/POD) reconstruction, and this holds under increasing noise while requiring far fewer sensors [08:41]. Sea-surface temperature shows similar results: SHRED captures fine-grained flow details the linear method cannot, using essentially one to three sensors where qrp/POD and other shallow decoder networks need far more sensors to reach even comparable performance [09:36].

### Mobile Sensors and Parametric Variation [10:07-13:54]
So far C was fixed in time ("immobile" sensors), but SHRED also allows a time-varying measurement operator, though usually with restrictions such as periodicity of C(t) [10:07]. This enables reconstructing sea-surface temperature from global shipping lanes running back and forth rather than fixed buoys [10:39]. In a mobile-SHRED example, a model reconstructs the propagation of a detonation wave from a single moving sensor's trajectory, evaluated on an initial-detonation parameter not seen in training — pointing toward training SHRED across parametrically varying data sets [10:53]. A final biomechanical example maps ankle angle measurements of a person walking on a treadmill to other joint angles and body-wide biomechanical measures, using both individual models and a population model trained on 11 subjects and applied to a withheld subject; SHRED outperformed shallow decoder and linear reconstructions, sometimes by an order of magnitude [11:59]. The speaker closes by previewing future lectures on alternative temporal models (replacing the LSTM with other recurrent models or a transformer), regularizing the latent state for interpretable evolution, parametric variations, compressive training in nuclear and control systems, and a software package under development [13:02].
