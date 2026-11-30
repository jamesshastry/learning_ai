---
type: Lecture Notes
title: "Quiz Review: Architecture 1 (Stability)"
course: CS 312 Deep Learning Alchemy
university: Stanford
lecture_id: "13"
slide_url: https://deep-learning-alchemy.github.io/assets/quizzes/stability_answer_slides.pdf
tags: [quiz-review, architecture, stability, residual-connections, normalization, rnn, transformer, gradient-flow]
timestamp: 2026-10-29T00:00:00Z
---

# Quiz Review: Architecture 1 (Stability)

**Course:** CS 312 Deep Learning Alchemy
**Slides:** [PDF](https://deep-learning-alchemy.github.io/assets/quizzes/stability_answer_slides.pdf)

*Notes generated from slides only; no lecture recording was available.*

## TL;DR
Quiz 4 tests whether you can predict, before running anything, how norm placement, residual connections, and recurrent update rules change activation and gradient magnitudes across depth and across time. The six problems share one logic: residuals let the signal accumulate (so activations grow with depth, gradients are larger early), post-norm rescales everything (flat activations, shrunken early gradients), and recurrent nets without residuals or gating lose long-range signal exponentially.

## Key Takeaways
- **Norm placement sets the shape of the norm curves.** Post-norm pins activation RMS at 1 by definition, plain residual (no norm) grows moderately over depth, and removing residuals gives much faster, uncontrolled growth.
- **Gradients mirror activations in reverse.** Without a normalizer, earlier layers get larger gradients (the unraveled view); post-norm shrinks gradients for earlier layers because each norm rescales everything below it; no residuals gives severe vanishing gradients.
- **Stream growth with depth is not an attention artifact.** RNNs and Transformers show comparable residual-stream norm growth, suggesting later layers simply want to contribute more.
- **Architectural interventions help Transformers more than RNNs.** Pre-norm and RoPE help Transformers more, post-norm hurts them; the tanh-bounded RNN already has natural norm control and temporal structure.
- **Time behaves like depth.** For the last-token loss, RNN gradients decay exponentially with distance, GRU decays far less, and the Transformer least; for the full-sequence loss the gradient profile is flat for every model.
- **Residual norms can be pinned mid-training.** Fixing residual-stream norms after some training costs only about 0.0043 loss, but pinning them to their initialization values stops training entirely.
- **Gate flexibility matters, not the average.** A fixed write gate (0.25, 0.5, 0.75) all underperform a learned, input-dependent GRU gate, because learned gates are often near 0 or 1.

## Detailed Notes

### Problem 1: Norms of activations and gradients [slides 1-12]
**Setup.** Three block variants were compared over 8 blocks, and each had to be matched to a plot of (a) activation RMS and (b) activation-gradient RMS per block:
- "No pre-norm": $x' = x + F(x)$ (residual, no normalization)
- Post-norm: $x' = N(x + F(x))$
- No residual: $x' = F(N(x))$

**(a) Activations.** Plain residual starts around $10^{-1}$ and grows slowly; post-norm is flat at RMS 1; no-residual starts low but climbs by orders of magnitude (to roughly $10^{3}$ at block 8).

**Why.** Post-norm fixes RMS 1 by construction. Without residuals nothing bounds the growth. For the residual variant, the intuition is the unraveled view of a residual network: a stack of residual blocks is equivalent to an ensemble of paths of different lengths, so deeper blocks contribute exponentially less of the final signal and must grow larger to matter. This view is from the Deep Residual Learning line of work (lecture 11 covers it).

**(b) Gradients.**
- Residual without norm: larger gradients for earlier layers, as the unraveled view predicts.
- Post-norm: smaller gradients for earlier layers (rising toward the output), because every norm rescales all gradients flowing to earlier layers. Pre-norm, by contrast, keeps an unscaled identity pathway to early layers.
- No residual: gradients fall to extremely small values ($10^{-20}$ range at early blocks), a clear vanishing-gradient case.

**Principle.** Residual identity paths set whether gradients stay balanced; a norm on the main path rescales them at every layer.

### Problem 2: Depth in RNNs vs Transformers [slides 13-22]
**(a) Does the residual stream grow more for RNN, Transformer, or neither?** Answer: comparable growth in both. Implication: activation growth over depth is not specific to attention; later layers may just want to contribute more.

**Ablation.** A plain RNN (no MLPs, no residuals, no pre-norm) shows no norm growth after layer 2. This may explain why plain 4-layer RNNs did not train well in the assignment.

**(b) Which intervention helps which architecture more?** Answers: (i) pre-norm helps the Transformer more, (ii) post-norm hurts the Transformer more (so the RNN comes out better), (iii) RoPE helps the Transformer more.
- Reasoning for (i)-(ii): the RNN has natural norm control from tanh (outputs in $[-1,1]$), so normalization has little effect on its stability or loss, though either norm reduces tanh saturation. The assignment already showed pre-norm helps and post-norm hurts Transformers.
- Reasoning for (iii): RNNs already carry temporal order in their recurrence, so they do not need positional encodings; Transformers do.

### Problem 3: Time in RNNs vs Transformers [slides 23-30]
**(a) Which model matches each loss profile after context removal?** Answer: B is Transformer, A is GRU, C is RNN. Reasoning: the Transformer actually uses its context, so deleting tokens hurts it most; a plain RNN barely exploits context; GRU is slightly better than RNN.

**(b) Gradient of the loss with respect to the $i$-th hidden state.**
- Last-token loss: gradient decays exponentially with distance from the last token (plot C).
- Full-sequence loss: gradient is flat across positions (plot D).

**Reasoning.** For the last token, an RNN has weak long-range dependence, so early tokens barely affect it. GRU is much better but still much less even than the Transformer. For the full-sequence loss every token contributes through its own nearby loss terms, so the aggregate depends roughly equally on all positions (obvious when each loss depends only on the previous token, and true more generally).

**Aside.** The Transformer plot also shows extra sensitivity to the most recent tokens, and an uptick at index 0 (roughly 10x larger gradient for the first token) that reveals attention sinks.

### Problem 4: Pinning residual stream norms [slides 31-34]
**Question.** After training for a while, can the residual-stream norms be pinned (fixed) without hurting the model?

**Answer.** Yes: the loss gap is 0.0043, effectively no impact (choice B).

**Reasoning.** Part-way through training the norms are still changing, but the shape is stable, so the model keeps its expressivity. An earlier plot showed larger regret the longer one waits.

**Aside.** Pinning to initialization-time norms prevents training altogether (same loss as no residuals), so the timing of the pin matters.

### Problem 5: Residual design [slides 35-39]
**(a) Residual per block (two layers) instead of per module.** Costs about 0.1 loss regret (choice D). The surprise is that it trains at all; two-layer subnetworks without internal residuals are not catastrophic.

**(b) Attention residuals: what does the final layer attend to across previous layers?** Answer D: slightly more attention to later layers. In the assignment's heatmap, later layers consistently favor the latest layers over the earliest. Intuition: later layers already contain the content of earlier ones.

### Problem 6: Changing the recurrent update [slides 40-47]
**(a) Rank the recurrent updates by final validation loss (lowest first).** GRU < RNN < normed time residual < time residual. On a shared LR grid the best final losses were GRU 3.18 (best LR 0.004), modern tanh RNN 3.52 (LR 0.002), normalized time residual 3.56 (LR 0.002), and the plain time residual 5.48 (LR 0.001), which also diverges further as LR grows. Adding an un-normalized residual in time ($h_t = h_{t-1} + c_t$) lets the hidden state grow without bound. Normalizing it fixes most of the damage but doesn't beat the baseline, and the gated GRU wins.
- Adding a residual in time makes the hidden-state norm accumulate over time.
- As with depth, this gives larger gradients to earlier time steps: vanishing for the default RNN, exploding for time residuals, so unstable gradients overall.
- Normalization repairs gradient stability, yet still hurts performance (hard to predict in advance). One intuition: normalization removes input-dependent norm changes the model may use.

**(b) Fixed vs learned write gate in a GRU.** Fixed gates of 0.25, 0.5, and 0.75 performed about the same, but all significantly underperformed the data-dependent gate. Tracking gate statistics shows layers have different mean values and inputs get different gates. The write gate is often near 0 or 1 (about 40% of values fall outside 0.1-0.9), so the ability to switch on or off matters, not just the average.

### Transition to the Capacity unit [slide 48]
Having covered stable training and signal propagation, the course turns to capacity: how expressive a model is, how much capacity fixed compute or parameters buys, and how to overcome bottlenecks.

## Concepts Introduced
- [[Post-Norm]] — normalizing after the residual add, $N(x+F(x))$; flat activation RMS but shrinking early-layer gradients
- [[Pre-Norm]] — normalization inside the branch so an unscaled identity path to early layers remains
- [[Residual Connection]] — identity skip path whose presence drives activation growth and gradient balance
- [[Unraveled View of Residual Networks]] — a residual stack as an ensemble of paths of varied length
- [[Residual Stream Norm Growth]] — activation norm increasing with depth, comparable in RNNs and Transformers
- [[Exploding and Vanishing Gradient Problem]] — gradients shrinking or growing exponentially across depth or time
- [[Recurrent Neural Network]] — tanh-bounded recurrence with natural norm control and weak long-range gradient
- [[Gated Recurrent Unit]] — gated recurrence that preserves context far better than a plain RNN
- [[Data-Dependent Gating]] — input-dependent write gates that beat any fixed gate value
- [[Time Residual Recurrence]] — adding a residual to the hidden-state update, accumulating norm over time
- [[Gradient Decay Over Context Distance]] — last-token gradient profile versus the flat full-sequence profile
- [[Attention Sink]] — disproportionate gradient and attention on the first token
- [[Residual Norm Pinning]] — freezing residual-stream norms partway through training at negligible cost
- [[RoPE]] — rotary positional encoding that helps Transformers more than RNNs

## Connections to Other Lectures
- Lecture 11 (Signal Propagation in Depth): source of the unraveled view, pre-norm vs post-norm gradient behavior, and residual-stream growth tested in Problems 1, 2, 4, and 5.
- Lecture 12 (Signal Propagation in Time): RNN, GRU, and Transformer gradient flow over time, tested in Problems 3 and 6.
- Lecture 14 (Architecture 2: Expressivity) and 15 (Quiz Review: Architecture 2): the capacity unit that follows.
- Lecture 4 and 7 (earlier quiz reviews): same format of predicting outcomes from first principles.

## Open Questions
- Why does normalizing a recurrent update hurt performance even when it fixes gradient stability?
- Does the pinned-norm result hold at larger scales or longer training horizons?
- How much of the Transformer's attention-sink behavior is a stability mechanism versus a byproduct of softmax?
