---
type: Lecture Notes
title: "Generalization 1: Regularization & Fine-Tuning"
course: CS 312 Deep Learning Alchemy
university: Stanford
lecture_id: "16"
slide_url: https://deep-learning-alchemy.github.io/assets/slides/lecture_10.pdf
tags: [generalization, regularization, data-efficiency, weight-decay, ensembling, distillation, fine-tuning, catastrophic-forgetting, out-of-distribution, scaling-laws]
timestamp: 2026-11-12T00:00:00Z
---

# Generalization 1: Regularization & Fine-Tuning

**Course:** CS 312 Deep Learning Alchemy
**Slides:** [PDF](https://deep-learning-alchemy.github.io/assets/slides/lecture_10.pdf)

*Notes generated from slides only; no lecture recording was available.*

## TL;DR
Compute-efficient training (Chinchilla and its descendants) quietly assumes infinite data, so train loss equals test loss and overfitting cannot happen. This lecture asks what to do in the opposite regime, where data is fixed and compute keeps growing about 5x per year. It builds from classical statistics (bias-variance, double descent, ridge regression) to an empirical study of a 200M-token DCLM setting, following "Pre-training under infinite compute". Heavy weight decay, ensembling, and distillation each give clean power laws with their own asymptotes, and they compose. The second half treats fine-tuning as the reason to pre-train, and covers how to hand off between stages, forgetting, and out-of-distribution (OOD) behavior.

## Key Takeaways
- **Compute-optimal recipes assume infinite data.** Chinchilla uses a 1:20 parameter-to-token ratio with no repetition, and inference-aware over-training uses about 1:2000. Many domains (agents, finance, biology, robotics, personalization) are data-limited. Web text grows only about 3% per year while pre-training compute grows about 5x per year.
- **Overparameterization has implicit regularization, but explicit regularization is better.** Gradient descent finds the minimum-norm interpolator, which is why bias-variance peaks turn into double descent. Properly tuned ridge regression removes the peak and gives monotone improvement in $p$.
- **Standard recipes overfit when you epoch and scale parameters.** Repeating data over-fits, and growing $N$ barely helps even after tuning epoch count. Weight decay tuned jointly with learning rate and epochs (optimal values up to 30x the usual 0.1) restores a clean law $L = 0.05/N^{1.02} + 3.43$.
- **Ensembles beat bigger models.** Averaging logits of $K$ independently trained 300M models gives $L = 0.25/K^{1.02} + 3.34$, a lower asymptote than parameter scaling. The best ensemble members are less regularized and over-fit in different ways, which fits a multi-view-data story.
- **Recipes compose, and the win is a constant factor in data.** Taking $K \to \infty$ and then $N \to \infty$ reaches an asymptote of 3.17 at 200M tokens. The baseline needs about 5x more data to match ensembling, and the gap persists across 209M to 1.67B seed tokens.
- **Distillation moves the benefit into one model, and self-distillation works.** Distilling an 8-ensemble into one 300M student reaches 3.36. Self-distillation (teacher identical to student) improves loss, but it does not stack with ensembling, which suggests they are the same benefit.
- **Pre-training is a prior that makes fine-tuning orders of magnitude cheaper.** In-context learning and fine-tuning can both be viewed as re-weighting capabilities inside the pre-trained mixture. Fine-tuning needs care with LR schedules (rewarming), forgetting (mitigated by replay), and OOD (most robustly helped by more diverse pre-training data).

## Detailed Notes

### Motivation: Compute-Efficient vs Data-Efficient Training [slides 1–13]
- Pre-training is expensive, so recipes are chosen under compute constraints. Example 1 is train compute: Chinchilla (Kaplan 2020, Hoffmann 2022) sets $N{:}D \approx 1{:}20$ with no repeated data. Example 2 is inference compute: small models are over-trained at about 1:2000 (Sardana 2025, Llama, Qwen). Example 3 is this course's setting, with inference fixed at 30M parameters and training compute proportional to 600M tokens.
- Implicit assumption: infinite data. Each step sees fresh samples, so train loss equals test loss, nothing can be over-fit, and the whole game is generalizing to the test set.
- Data is not infinite. Agent trajectories, stock prices, DNA, robot trajectories, and personal data are scarce. Internet text grows about 3% per year (Villalobos 2024), while compute spent on pre-training grows about 5x per year (Sevilla and Roldán 2024).
- Question: how should you train when data-constrained but willing to spend compute? This resembles pre-LLM ML (MNIST, Penn Tree Bank), which lacked rigorous scaling studies.
- Five classical principles for squeezing value from limited data:
  1. Regularization (statistics).
  2. Sharpness (optimization).
  3. Description length (architecture).
  4. Conditioning on less related data (fine-tuning, in-context learning).
  5. Procuring more related data (augmentation, filtering).
- Today covers 1 and 4. Principles 2, 3 and 5 are deferred to the next lecture.

### Statistical View: Bias-Variance, Double Descent, Ridge [slides 14–25]
- Setup (Belkin 2018, Hastie 2021): $y^{(i)} = w^\top x^{(i)} + \varepsilon^{(i)}$, with $x \sim \mathcal{N}(0, I_p)$ and $\varepsilon \sim \mathcal{N}(0, \sigma^2)$.
- For $p < n$, OLS is $w^* = (X^\top X)^{-1} X^\top y$. For $p > n$, many weights interpolate the training set. A natural tie-break is the smallest norm, and gradient descent from zero converges to the minimum-norm interpolator. This is implicit regularization, or the algorithm's inductive bias.
- Problem with plain linear regression: the underlying problem changes as $p$ grows. The fix is a latent-space model: $z \sim \mathcal{N}(0, I_d)$, $x \sim Wz + \text{noise}$ in $\mathbb{R}^p$, and $y \sim \theta^\top z + \text{noise}$. Now $p$ can scale while the true complexity $d$ stays fixed.
- Classical picture: too few parameters give high bias$^2$ (cannot fit the target), and too many fit the noise (high variance). The remedy is to choose complexity (PAC learning, VC dimension, Rademacher complexity).
- Double descent: test loss spikes at the interpolation threshold $p/n = 1$ and then falls again as $p/n$ grows to 10, because min-norm bias helps in the overparameterized regime.
- Explicit regularization: assume a prior $w \sim \mathcal{N}(0, \tau^2 I_p)$. The Bayes-optimal estimator is ridge regression, $w^* = (X^\top X + (\sigma^2/\tau^2) I_p)^{-1} X^\top y$. It is defined for every $p$, and with $\lambda$ tuned (the plot shows $\lambda$ from 0.01 to 100, with $\lambda = 1$ best near the peak) the double-descent bump disappears and scaling is monotone.
- Two lessons for deep learning: (1) SGD-style training may have an inductive bias toward the right complexity measure, and (2) we should still look for explicit regularizers that improve performance and scaling, because we do not know the right complexity measure.

### Experimental Setup: Pre-training under Infinite Compute [slides 26–28]
- The study follows "Pre-training under infinite compute". It fits scaling laws in the compute-to-infinity limit.
- Fixed 200M training tokens from DCLM, a held-out validation set, a standard recipe (transformer, AdamW), and a default 300M-parameter model, 30x larger than Chinchilla-optimal. The assignment uses DNA data instead of DCLM.

### Current Recipes and Regularized Parameter Scaling [slides 29–45]
- Epoching (Muennighoff 2023): repeating data too many times over-fits. Scaling parameters on top of epoching (Kaplan, Hoffmann) barely helps even with tuned epoch count, so loss is nearly flat in $N$ (red curve at roughly 3.75 to 3.85 across 150M to 1.4B).
- Prescription (Nakkiran 2021): regularize the norm. Tuning learning rate, epoch count, and weight decay jointly per parameter count gives:

| N | 150M | 300M | 600M | 1.4B |
|---|---|---|---|---|
| LR | 3e-3 | 3e-3 | 1e-3 | 1e-3 |
| Epochs | 16 | 16 | 8 | 8 |
| Weight decay | 0.8 | 1.6 | 3.2 | 3.2 |

- Optimal weight decay is over 30x the standard 0.1, likely because models are now larger than the data and we repeat it. Weight decay rises with $N$.
- The regularized recipe follows a clean power law with a constant offset: $L(N) = 0.05/N^{1.02} + 3.43$. The asymptote 3.43 estimates the best loss at infinite parameters.
- The exponent 1.02 is much steeper than Chinchilla's 0.34. Data-constrained scaling theory (Bahri 2021) predicts exponent 1 when the other resource is finite, and a non-1 exponent only when the other resource is effectively infinite.
- Sensitivity analysis and extrapolation are discussed on slide 44.
- Open question raised: from earlier assignments, weight decay is "secretly" a way to control optimization speed via norm. Is it really regularization here? The assignment studies how weight decay, learning rate, and loss interact in the epoched regime and tests Hyperball in it.

### Ensemble Scaling, Multi-View Data, and Dropout [slides 46–53]
- Ensemble: train $K$ models with different data orders and initializations, and average logits at inference.
- Total parameters matter less than the number of members. Ensembles of 300M members follow $L = 0.25/K^{1.02} + 3.34$. The exponent matches parameter scaling (1.02), but the asymptote is lower (3.34 vs 3.43). At 1.4B total parameters, a 300M ensemble sits near 3.38 against 3.46 for a single regularized 1.4B model.
- Why? Allen-Zhu and Li (2023) model data as multi-view: several features each classify the data correctly, but the best performance uses all of them, and a single model tends to learn only one view.
- Evidence: the best asymptote uses members trained with more epochs and less regularization. Infinite-member asymptote is best at 32 epochs and weight decay 0.8 (3.271), while the best single model uses 16 epochs and weight decay 1.6 (3.587). Fit for the best asymptote: $0.44/K^{1.03} + 3.27$. Each member over-fits in its own way, and averaging cancels the idiosyncratic parts.
- Seed science: one randomness source is almost enough. Varying only the data seed gives $0.24/K^{1.10} + 3.34$, only the training seed gives $0.20/K^{1.13} + 3.38$, and both give $0.26/K^{0.97} + 3.32$. Varying nothing gives no gain.
- Dropout (Hinton 2012) simulates an ensemble by randomly masking activations every step. The assignment compares dropout to true ensembling.

### Composing Recipes and Scaling the Seed Data [slides 54–75]
- Compose: send $K \to \infty$ at fixed $N$ and $D$ with hyperparameters (weight decay, LR, epochs) picked for the asymptote, then send $N \to \infty$. Fits for the member-count asymptote per size: $0.32/K^{1.06}+3.49$ (150M), $0.44/K^{1.03}+3.27$ (300M), $0.58/K^{1.06}+3.21$ (600M), $0.52/K^{1.06}+3.17$ (1.4B).
- The resulting curve in $N$ is $0.01/N^{1.62} + 3.17$, so the double-limit asymptote is 3.17, lower than regularized-only (3.43) and the standard recipe (about 3.75).
- Summary at 200M tokens: (1) current approaches over-fit, (2) regularization has a scaling law and asymptote, (3) ensembling has a lower asymptote, (4) the recipes compose.
- Do gains vanish with more data? For seed sizes $D$ = 209M, 419M, 839M and 1.67B, best-possible loss is fit for each method:
  - Standard: $1.30/D^{0.23} + 1.89$.
  - Regularized asymptote: $1.03/D^{0.23} + 1.96$.
  - Ensemble asymptote: $0.88/D^{0.24} + 1.90$.
- Interpretation: the baseline needs about 5x more data to match ensembling at 200M tokens. Exponents and asymptotes are surprisingly similar across methods, so the methods look like a constant data-efficiency multiplier that holds at larger token counts.

### Distillation and Self-Distillation [slides 76–85]
- Question: do we need huge parameter counts at inference, or even during training? Algorithm (sequence KD, Kim and Rush 2016): train teacher $M'$ on $D$ tokens, sample $D'$ tokens unconditionally from it, then train a fresh student $M$ on $D \cup D'$.
- Ensemble distillation: an 8-member ensemble distilled into one 300M model gives 3.36, keeping most of the ensemble gain and beating parameter scaling at the same size. Implication: the ensemble benefit comes from optimization dynamics, not limited expressivity of a single model.
- Self-distillation: teacher and student are identical in architecture and size, and training on self-generations is claimed to cause mode collapse (Dohmatob, Gerstgrasser, Shumailov 2024). Yet the student improves: a 300M teacher at 3.71 (the single-member loss under ensemble-tuned hyperparameters) yields a 300M student at 3.43.
- Allen-Zhu and Li: self-distillation implicitly ensembles the trained teacher with the fresh student. Test: ensemble several independently self-distilled models (Kim et al 2026). It does not compose with ensembling. The self-distill curve $0.15/K^{1.00} + 3.32$ is nearly flat against the real-data curve $0.38/K^{1.12}+3.31$, which suggests the two benefits are equivalent. Rephrasing-based synthetic data variants have asymptotes around 3.18 to 3.19.

### Out-of-Distribution and Downstream Transfer [slides 86–90]
- Many algorithms were designed to improve OOD performance by explicit regularization, but for most methods OOD accuracy tracks ID accuracy linearly (Recht 2019, Miller 2021).
- In this setting, lower validation loss translates to better averages on ARC Easy, PiQA, and SciQ, so optimizing validation loss is a sound target.
- Takeaway: a lot of compute-efficient algorithms may need reworking for data efficiency. Next lecture covers optimizers, architectures, and data processing.

### In-Context Learning and Fine-Tuning as Mixture Reweighting [slides 91–97]
- "Pre-training" so far was just training. The real purpose is to precede training on a target domain.
- In-context learning: provide $(x, y)$ pairs in the prompt. An optimal pre-trained model does Bayesian inference over the latent task (Xie 2021), then solves it. Inferring the concept takes far fewer samples than learning the underlying capability.
- Fine-tuning does the same implicit inference with gradient descent. View the pre-trained model as a mixture $f_{PT}(y|x) = \sum_i \alpha_i(x) f_i(y|x)$ over capabilities $f_i$ (coding, writing, and so on), where $\alpha_i(x)$ infers which capability $x$ needs (ideally proportional to the posterior that $f_i$ is used given $x$ and its prior).
- Fine-tuning can quickly reduce loss by reweighting $\alpha_i$ for the target task while keeping other capabilities.

### Fine-Tuning Empirics: Effective Data and the Handoff [slides 98–107]
- Effective data transferred (Kaplan 2021): pre-training on text lets a Python fine-tuning set $D_F$ behave like $D_E = D_F + D_T$ examples. The gap between pre-trained and from-scratch curves shows orders of magnitude of data efficiency, and it closes only near $10^{10}$ characters.
- Better base models fine-tune with better slopes. Han et al 2026 get over 100x data efficiency (Qwen3 1.7B to 14B, log-linear gains in QuALITY accuracy with synthetic tokens), and the same pattern appears in chess RL (Shen 2026).
- General data-efficiency interventions transfer to fine-tuning: Kim et al 2025 with 4B tokens beat standard continued pre-training with 73B tokens (17.5x). Averages from the table: Llama 3B 24.25, default CPT on 4B tokens 30.59, lower batch size 34.48, epoching 35.82, $K=8$ ensemble 40.58, CPT on 73B tokens 39.23.
- Learning-rate handoff: a joint cosine decay means fine-tuning data arrives when the loss is changing least. A WSD (warmup-stable-decay) schedule would be ideal, since most progress happens in the final decay phase. In practice, released checkpoints are already decayed and optimizer state is not shared, so you compromise by rewarming the LR before decaying again.
- Pre-training loss does not fully predict fine-tunability. Watts et al 2026: flatter solutions from higher pre-training LR fine-tune better even when pre-training loss is worse. Li et al 2026: Muon improves pre-training but can hurt fine-tuning, shown by the fine-tuning loss vs forgetting trade-off across 2.4B to 38.4B pre-training tokens.

### Catastrophic Forgetting and OOD Generalization [slides 108–116]
- Catastrophic forgetting (McCloskey and Cohen 1989): learning a new task erodes the old one. Replaying the original data makes it almost a non-issue (Schaul 2015). Marek et al 2026 train a 2M transformer sequentially on add, reversal, sort, and modadd: without replay old accuracy collapses to near 0, and with self-generated replay all four tasks remain near 100%.
- Marek et al also argue forgetting is driven mostly by capacity. It is most severe during pre-training on mixed text and mildest when fine-tuning a model that has seen few tokens. The Chinchilla (20 tokens per parameter) model trades English loss for Spanish loss differently than an overtrained (17K tokens per parameter) one, with the regularization coefficient controlling the trade-off.
- OOD: ID and OOD accuracy are linearly related across many datasets (ImageNet, CIFAR, ImageNetV2, WILDS), with iWildCam-WILDS as a visible exception. After many attempts, the most robust OOD intervention is pre-training on more diverse data (Fang 2022). CLIP zero-shot lies on a steeper line than ImageNet classifiers.
- Summary: treat the task as fine-tuning, be careful about the handoff, expect forgetting to be mitigable, and expect pre-training to help OOD in qualitatively different ways. Next week revisits optimizers (sharpness), architecture (description length), and data processing.

## Concepts Introduced
- [[Data-Constrained Training]] — regime of fixed data and growing compute, where Chinchilla-style recipes break down
- [[Bias-Variance Tradeoff]] — classical decomposition of test error into bias$^2$ and variance as model complexity varies
- [[Double Descent]] — test loss spike at the interpolation threshold followed by a second decline for larger models
- [[Minimum-Norm Interpolation]] — implicit regularization: gradient descent picks the smallest-norm solution among those fitting the data
- [[Ridge Regression]] — Bayes-optimal explicit regularizer under a Gaussian weight prior, which removes double descent
- [[Weight Decay]] — norm regularization, tuned up to 30x higher than usual in the epoched, over-parameterized regime
- [[Regularized Parameter Scaling]] — power law $L = 0.05/N^{1.02} + 3.43$ obtained after tuning weight decay, learning rate, and epochs
- [[Model Ensembling]] — averaging logits of $K$ independently trained models, with a lower asymptote than parameter scaling
- [[Multi-View Data]] — hypothesis that data has several predictive features and ensembles learn more of them
- [[Dropout]] — random activation masking as a cheap simulation of ensembling
- [[Distillation]] — sequence KD: sample from a teacher and train a fresh student on the mixture, which compresses an ensemble into one model
- [[Self-Distillation]] — training a student of identical size on teacher samples, which beats the teacher and is equivalent to ensembling
- [[Effective Data Transferred]] — the number of extra target-task samples that pre-training is worth
- [[Catastrophic Forgetting]] — loss of earlier capability during fine-tuning, mostly fixed by replaying data
- [[Out-of-Distribution Generalization]] — OOD accuracy tracks ID accuracy, with diverse pre-training the most robust fix
- [[Rewarming Learning Rate]] — re-raising the LR at the start of fine-tuning because released checkpoints are fully decayed

## Connections to Other Lectures
- **Lecture 03 (Basics: Scaling Laws):** this lecture reuses the scaling-law-with-asymptote form and extends it to the infinite-compute limit.
- **Lectures 04 and 05 (warmup, LR decay, weight decay):** weight decay as a norm and speed controller is revisited here as an explicit regularizer, and the WSD and rewarming discussion extends the LR-schedule material.
- **Lecture 06 (muP & Muon):** Li et al 2026 shows Muon can hurt fine-tuning even when it helps pre-training.
- **Lectures 08 and 09 (loss landscapes):** flatness from higher LR predicts better fine-tuning, previewing the sharpness view in lecture 17.
- **Lectures 14 and 15 (expressivity, capacity):** ensemble distillation suggests ensemble gains come from optimization, not capacity, and forgetting is tied to capacity.
- **Lecture 17 (Generalization 2: Compression):** continues with sharpness, description length, and data augmentation and filtering.
- **Lecture 18 (Generalization quiz review).**
- Other courses: CME295 covers SFT and fine-tuning and in-context learning at the LLM level.

## Open Questions
- Is weight decay in the epoched regime acting as regularization, or only as an optimization-speed knob through the weight norm?
- Why do ensembles and self-distillation give the same benefit, and does a multi-view mechanism hold for language data?
- Do the constant-factor data-efficiency wins hold well beyond 1.67B seed tokens and for much larger models?
- Can we predict fine-tunability (flatness, optimizer choice) from pre-training quantities?
- How should a joint pre-train/fine-tune LR schedule be designed when optimizer state is unavailable?
- Which complexity measure should we regularize for deep networks, given that parameter count and norm only suffice for linear models?
