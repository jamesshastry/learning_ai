---
type: Lecture Notes
title: "Optimization 2: Loss Landscapes (Basins, River Valleys, Critical Points)"
course: CS 312 Deep Learning Alchemy
university: Stanford
lecture_id: "08"
slide_url: https://deep-learning-alchemy.github.io/assets/slides/lecture_05.pdf
tags: [loss-landscape, mode-connectivity, weight-averaging, hessian, river-valley, polyak-averaging, learning-rate-schedule, saddle-points, critical-points, second-order-optimization]
timestamp: 2026-10-13T00:00:00Z
---

# Optimization 2: Loss Landscapes (Basins, River Valleys, Critical Points)

**Course:** CS 312 Deep Learning Alchemy
**Slides:** [PDF](https://deep-learning-alchemy.github.io/assets/slides/lecture_05.pdf)

*Notes generated from slides only; no lecture recording was available.*

## TL;DR
The lecture gives three mental models for the relationship between loss and parameters, $L(\theta)$, ranging from empirical to theoretical. **Basins**: in some regimes (fine-tuning, forked pre-training runs) the landscape is effectively convex, so averaging weights lands lower than either endpoint. **River valley**: training oscillates across high-curvature directions while making slow progress along a low-curvature "river", which explains why learning-rate annealing and Polyak/EMA averaging help. **Critical points**: the folklore fear of local minima and saddles is mostly misplaced in high dimensions, since minima are rare, nearly global, and gradient descent almost always escapes strict saddles. A Hessian primer (eigenvalues, Newton's method, Gauss-Newton) connects the three. The slides also preview the homework and the next lecture, which covers sharpness and stability.

## Key Takeaways
- **Averaging works when endpoints share a basin.** Two independently pre-trained models averaged naively give a nonsensical model (the midpoint loss is worse than both endpoints), so they are not in one basin. Fine-tunes of the same initialization are different: averaging with the initialization (WiSE-FT), across seeds or hyperparameters (model soups), and even adding or negating task vectors all work.
- **Pre-training is mode-connected within a run, not across runs.** Final checkpoints connect linearly to their own initialization, and runs forked from a shared prefix can be averaged. Permutation-aligned merging (Git Re-Basin) helps but still loses to ensembling.
- **The Hessian's eigenvalues carry the geometry.** The magnitude of an eigenvalue is sharpness, and the sign says whether that direction curves up or down. Newton's method preconditions by $H^{-1}$ (rate $O(1/T^2)$ vs. $O(1/T)$ for GD in convex theory), and the Gauss-Newton matrix is a PSD substitute that agrees with the Hessian at minima.
- **Constant-LR SGD has an irreducible steady-state risk.** In the noisy quadratic model the risk floor scales as $\alpha c_i / (2B(2-\alpha h_i))$. Classical theory gives two fixes: decay the step size (Polyak 1963) or average iterates (Polyak 1990). The river valley picture is the geometric version of this: high LR bounces on the walls while hidden progress accumulates along the river.
- **Practical consequences of the river valley.** Decaying the LR "enters the river" and reveals hidden progress. Re-warming the LR may make further progress (WSD analysis), and EMA or Polyak averaging estimates the river-bottom loss without a decay phase. The last point is useful for estimating post-annealing loss across many token horizons.
- **Don't fear critical points.** Random-matrix/statistical-physics arguments (Bray and Dean) and empirical evidence (Dauphin et al.) say high-loss critical points are saddles, and true local minima sit near the global loss. Gradient descent converges to minimizers when saddles are strict. The slides' message is "chill out" about local minima and saddles.
- **Mental models can disagree.** WiSE-FT suggests that the benefit of averaging endpoint with initialization differs from the benefit of EMA, so the basin and river-valley pictures are not one story.

## Detailed Notes

### Why Study Landscapes; High-Dimensional Intuition [slides 1–9]
- Loss landscape = the map from parameters to loss; training is $\theta_{t+1} = \theta_t - \alpha \nabla_\theta L(\theta)$. Open suspicions: how non-convex is it, do models get stuck, do runs land in the same minimum, and how sharp or flat is it?
- Real landscapes are more complicated than textbook cartoons. Li et al. 2018 (*Visualizing the Loss Landscape of Neural Nets*) showed that architecture changes smoothness a lot. Skorokhodov and Burtsev 2025 (*Loss Patterns of Neural Networks*) went further and constructed landscapes that look like literal cartoons.
- Hinton's quip ("visualize 3-D and say 'fourteen' very loudly") frames the toolbox: slices and projections, low-dimensional toy models, and summary statistics of high-dimensional properties.
- Plan: Model 1 (basins) says that if two models share a basin, averaging gives a better point. Model 2 (river valley) says training oscillates across the valley while progressing along the river. Model 3 (critical points) asks whether training gets stuck at local minima or saddles.
- Announcement relevant to the unit: the assignment builds landscape intuition, and a tutorial that week covered the assignment and quiz 2.

### Basins and Mode Connectivity: What Fails and What Works [slides 10–23]
- Traditional view: a chaotic landscape with many local minima, so independent runs should not end in the same one.
- **Simplest experiment fails.** Train two default "d8" models separately and average their weights: the result is nonsensical. Since intermediate points on the segment are worse than the endpoints, the endpoints are not in the same basin.
- **Fine-tune + its initialization (WiSE-FT, Wortsman and Ilharco et al. 2021).** Interpolating $\theta_\lambda = (1-\lambda)\theta_0 + \lambda\theta_{ft}$ improves in-distribution and out-of-distribution accuracy. The convex hull traced by $\lambda$ can beat tuning learning rate, epochs, or weight decay. Dang et al. 2025 apply the same idea to the accuracy/coverage trade-off of reasoning models.
- **Model soups (Wortsman et al. 2022).** Separate fine-tunes (different seeds, learning rates, augmentation strengths) can be averaged with no added inference cost. Geometric picture: all members sit on the basin wall at similar loss, and the mean is closer to the bottom. More angular diversity between weights gives more gain, so soups aggregate across hyperparameters, and greedily keeping only the members that improve the soup appears important.
- **Task arithmetic (Ilharco et al. 2022).** Fine-tuning weight deltas ("task vectors") compose by addition and subtraction. Negating a task vector removes the capability that fine-tuning introduced.

### Why Pre-Training Differs [slides 24–29]
- **Permutation symmetry.** Git Re-Basin (Ainsworth et al. 2022) and Model Fusion via OT (Singh and Jaggi 2019) argue that independent runs are in the same basin once hidden units are permuted. Feature matching helps, but it still underperforms alternatives such as ensembling.
- **Initialization to endpoint.** Lucas et al. 2021 (monotonic linear interpolation) suggest a final checkpoint is mode-connected to its own initialization.
- **Forked runs.** Fort et al. 2020 show runs that share the start of training and diverge later end up in the same basin, as in fine-tuning. The assignment relies heavily on this.
- Summary: fine-tuning often shares a basin, so averaging gives new capabilities. Pre-training stays connected within a run but not across runs, though it can be made to share a basin by modifying the setup.

### Hessian Primer and Second-Order Methods [slides 30–38]
- Hessian $H_{ij} = \partial^2 L / \partial\theta_i\partial\theta_j$. Eigenvalue magnitude gives sharpness or flatness, and sign gives up or down curvature in the eigenbasis. Four cases are pictured: positive definite (bowl), negative definite (dome), indefinite (saddle), and semi-definite (flat direction). Spectra are typically estimated with Lanczos iterations.
- **Newton's method:** $\theta_{t+1} = \theta_t - H^{-1}\nabla_\theta L$, i.e. GD preconditioned by the Hessian. Convex theory gives $O(1/T)$ error for GD vs. $O(1/T^2)$ for Newton.
- **Noisy quadratic model with preconditioning exponent $p$** ($p=1$ is full Hessian preconditioning):
$$\mathbb{E}[L(\theta(t))] \le \sum_i (1-\alpha h_i^{1-p})^{2t}\,\mathbb{E}[\ell(\theta_i(0))] + \sum_i \frac{\alpha c_i h_i^{-p}}{2B(2-\alpha h_i^{1-p})}.$$
  Optimal preconditioning converges much faster, possibly at the cost of a higher steady-state risk.
- **Gauss-Newton matrix.** The Hessian can have negative eigenvalues, which breaks the update. Decompose $\nabla^2_\theta L = \nabla_\theta f^\top \nabla_z^2 L\, \nabla_\theta f + \sum_a \frac{\partial L}{\partial z_a}\nabla^2_\theta [f(\theta)]_a$ with $z = f(x)$ the pre-softmax outputs. The first term (Gauss-Newton) keeps curvature with respect to outputs, is PSD, differs from the Hessian in general, and agrees with it at minima.
- Empirical spectra (Meterez et al. 2026, *A Defense of the Quadratic Model*): across batch sizes the eigenvalues decay smoothly, most (not all) are positive, and the dominant part of the Hessian and Gauss-Newton spectra mostly agree. Abreu et al. 2025 show that full Gauss-Newton training accelerates convergence per step, at extra compute per step.
- Hooks into the mental models: river valley uses high-curvature oscillation vs. low-curvature progress. Critical points use the sign pattern (saddle = mixed signs, local minimum = all one sign; the slide text writes "all negative" for minima, which appears to be a slip for all positive). Sharpness (max eigenvalue over training) is deferred to the next lecture.

### River Valley: Theory [slides 39–42]
- Noisy quadratic model per direction $i$: $\mathbb{E}[\ell(\theta_i(t))] = (1-\alpha h_i)^{2t}\mathbb{E}[\ell(\theta_i(0))] + \big(1-(1-\alpha h_i)^{2t}\big)\frac{\alpha c_i}{2B(2-\alpha h_i)}$, labeled "convergence rate" and "steady state risk". Constant LR therefore plateaus at a nonzero floor as $t\to\infty$.
- Fix 1: decrease the step size (Polyak 1963). Fix 2: average weights (Polyak 1990). For one direction with $B=1$, $h=1$ the slides compare SGD, $\frac{\alpha\sigma^2}{2(2-\alpha)}\big(1-(1-2\alpha+\alpha^2)^T\big)+\tfrac12(1-\alpha)^{2T}w_0^2$, with Polyak averaging $\bar w_T = \frac1T\sum_t w_t$, whose bound is $\frac{f(w_0)-f^*}{\alpha^2T^2} + \frac{\sigma^2}{2T}$. The picture is iterates bouncing between the valley walls ($\theta_0 \to \theta_1 \to \dots$) while the average sits near the bottom.
- The question the rest of the section answers: how well does this classical intuition hold up in deep learning?

### River Valley: Evidence, LR Schedules and Averaging [slides 43–47]
- **Oscillation measurement.** Xing et al. 2018 (*A Walk with SGD*) measure the correlation between successive updates. GD shows negative similarity (oscillation instead of consistent progress), and SGD's signal is weaker because of noise.
- **Schedules.** Hagele et al. 2024 (scaling laws beyond fixed durations): different schedule shapes show that high LR can still make hidden progress, and decaying LR reveals it by dropping into the river. Wen et al. 2024 (*Understanding Warmup-Stable-Decay Learning Rates: A River Valley Loss Landscape Perspective*): if the picture is right, re-warming the LR should make further progress. The homework tests whether re-warmup beats a single schedule.
- **Averaging.** If the model oscillates above the valley, averaging iterates (EMA or Polyak) estimates river performance. The homework measures how much this gives.
- **Disagreement with basins.** WiSE-FT suggests that the gain from averaging initialization and endpoint is different from the gain from EMA, so the two mental models don't fully reconcile.

### Case Study: Multiple Token Horizons [slides 48–52]
- Goal: estimate post-annealing performance at many training lengths without a separate schedule per run.
- **Option 1, MiniCPM (Hu et al. 2024):** one long stable phase with several decay branches at different horizons. Complication: optimal peak LR depends on horizon (assignment 2), so a shared peak incurs regret.
- **Option 2, horizon-free schedules (WSqD):** decrease the peak LR like $1/\sqrt{\text{step}}$ to track the optimal peak LR. These are assessed in the assignment.
- **Option 3, Polyak averaging:** estimate bottom-of-river performance directly from the iterate average.
- Summary: schedules and averaging are predicted by convex theory, the river valley is its geometric picture, and these models guide real runs.

### Critical Points: Folklore Arguments [slides 53–59]
- Critical point: $\nabla L = 0$. Local minimum = all Hessian eigenvalues positive. Saddle = mixed signs. Practitioners rarely use methods to avoid either. Three folklore claims: far more saddles than local minima, minima (if any) have loss close to the global minimum, and GD almost always avoids saddles. Low-dimensional intuition is a poor proxy here.
- **Bray and Dean 2006** (Gaussian random fields): error $\epsilon$ above the global minimum and index $\alpha$ (fraction of negative eigenvalues) have a monotonic one-to-one relationship at critical points. So high-error critical points are exponentially likely to be saddles, and index-0 local minima are guaranteed to have error near the global minimum.
- Random-matrix reading: a Gaussian random matrix has a Wigner semicircle spectrum centered at 0 (each eigenvalue is positive or negative with probability 1/2). At a critical point the Hessian has the same distribution shifted by an amount set by $\epsilon$. At the global minimum the shift is far enough right for all eigenvalues to be positive, and at high error most eigenvalues are negative. In 1-D an exact saddle has probability zero, and as dimension grows local minima become exponentially unlikely.
- **Dauphin et al. 2014** confirm empirically a strong correlation between $\epsilon$ and $\alpha$ in deep network training.

### Critical Points: Theory of Minima and Saddles [slides 60–65]
- **No local minima in some problems:** nonconvex matrix completion/factorization (Ge et al. 2016), and one-hidden-layer linear nets (Baldi and Hornik 1989, only saddles). Counterexamples exist where spurious local minima do exist (Yun et al. 2018).
- **Escaping saddles:** common theme is to add noise (Jin et al. 2017). But Lee et al. 2016 and 2017 show GD converges to minimizers, and first-order methods almost always avoid saddles, when all saddles are strict (nonzero negative curvature direction). This does not give a rate.
- **Saddle-to-saddle dynamics** in deep linear networks with small initialization: training passes near a sequence of saddles before reaching a global minimizer.
- **Synthesis:** saddles outnumber minima, minima are near-global, and GD reaches them unblocked, so "chill out" when running GD.
- Next lecture: how sharpness (max Hessian eigenvalue) evolves in training and how training stays stable.

## Concepts Introduced
- [[Loss Landscape]] — the map from parameters to loss, studied via slices, toy models, and spectral summaries
- [[Mode Connectivity]] — low-loss paths between solutions, and when linear interpolation does not raise the loss
- [[Weight Averaging]] — averaging parameters of models in a shared basin to get a better one
- [[Model Soups]] — averaging fine-tunes across seeds and hyperparameters, with greedy member selection
- [[Task Arithmetic]] — adding or negating fine-tuning deltas to add or remove capabilities
- [[Permutation Symmetry]] — hidden-unit relabeling that Git Re-Basin uses to align independent runs
- [[Hessian Spectrum]] — eigenvalue magnitudes (sharpness) and signs (curvature direction)
- [[Gauss-Newton Matrix]] — the PSD output-curvature term of the Hessian
- [[Second-Order Optimization]] — Hessian-preconditioned updates and their faster convergence
- [[Noisy Quadratic Model]] — per-eigendirection loss with convergence rate plus steady-state risk
- [[River Valley Loss Landscape]] — oscillation across sharp walls while progressing along a flat river
- [[Polyak Averaging]] — iterate averaging that cancels SGD noise at the river bottom
- [[Warmup-Stable-Decay Schedule]] — a stable-LR phase followed by decay, with MiniCPM-style branching and horizon-free variants
- [[Saddle Point]] — critical point with mixed-sign Hessian eigenvalues
- [[Local Minimum]] — all-positive-curvature critical point, argued to be near-global in high dimensions
- [[Strict Saddle Property]] — every saddle has a negative-curvature direction, so GD escapes
- [[Saddle-to-Saddle Dynamics]] — deep linear nets visit a sequence of saddles before the global minimum

## Connections to Other Lectures
- **Lecture 05 (Optimization 1: Noisy Quadratic Model, Momentum & Weight Decay):** the NQM steady-state risk and convergence rate are reused throughout, including the preconditioning exponent $p$.
- **Lecture 06 (Optimization 1: muP & Muon):** the random-matrix style of reasoning echoes the muP discussion, and Muon is itself a form of preconditioning.
- **Lecture 03 / 04 (Basics; Quiz Review):** learning-rate warmup and decay and the seed-variance questions reappear as river-valley and averaging effects.
- **Lecture 09 (Optimization 2: Edge of Stability):** continues with sharpness, i.e. the max Hessian eigenvalue over training.
- **Lecture 10 (Quiz Review: Optimization 2):** quiz problems on these landscape models.
- **Lecture 16 (Generalization 1: Regularization & Fine-Tuning):** weight averaging and fine-tuning geometry connect to fine-tuning behavior.

## Open Questions
- Why do independently pre-trained models fail to share a basin, while fine-tunes of one initialization succeed? Is shared initialization the only ingredient, or is it a matter of scale or learning rate?
- How do the basin picture and the river-valley picture reconcile, given that WiSE-FT shows the gain from endpoint-initialization averaging differs from the gain from EMA?
- How much of the oscillation in practice is high-curvature bouncing vs. gradient noise?
- Does Polyak/EMA averaging fully match the post-decay loss, enough to replace multi-horizon schedules?
- Can permutation alignment close the gap to ensembling in pre-training?
- Gauss-Newton speeds up per-step convergence, but is it worth the compute per step in wall-clock terms?
