---
type: Lecture Notes
title: "Optimization 2: Loss Landscapes (Basins, River Valleys, Critical Points)"
course: CS 312 Deep Learning Alchemy
university: Stanford
lecture_id: "08"
video: https://youtube.com/watch?v=yYdwC786e1A
slide_url: https://deep-learning-alchemy.github.io/assets/slides/lecture_05.pdf
tags: [loss-landscape, mode-connectivity, weight-averaging, hessian, river-valley, polyak-averaging, learning-rate-schedule, saddle-points, critical-points, second-order-optimization]
timestamp: 2026-10-13T00:00:00Z
---

# Optimization 2: Loss Landscapes (Basins, River Valleys, Critical Points)

**Course:** CS 312 Deep Learning Alchemy
**Video:** [YouTube](https://youtube.com/watch?v=yYdwC786e1A)
**Slides:** [PDF](https://deep-learning-alchemy.github.io/assets/slides/lecture_05.pdf)

## TL;DR
Suhas Kotha opens unit 3, the last optimization unit, on the geometry of the loss landscape (the map from parameters to loss). He gives three mental models, from very empirical to very theoretical. **Basins:** if two models sit in the same basin, averaging their weights gives a better model. This fails for two independent pre-training runs but works well for fine-tunes (model soups, WiSE-FT, task arithmetic) and for runs forked from a shared start. **River valley:** training bounces across sharp valley walls while making slow, hidden progress along a flat river direction. This explains why learning-rate decay and Polyak/EMA averaging help. **Critical points:** in high dimensions, saddles far outnumber local minima, any local minima are close to the global loss, and gradient descent almost never gets stuck, so we can "chill out". A Hessian primer (eigenvalues, Newton's method, Gauss-Newton) links the three models and sets up Thursday's lecture on sharpness.

## Key Takeaways
- **Weight averaging is a test for a shared basin.** If the average of two models beats both endpoints, they sit in a locally convex region. Two d8 runs with seeds 42 and 43 each reach a loss of about 2.93, but their midpoint is "basically nonsensical", near random guessing.
- **Fine-tuning lives in a well-behaved, almost linear region.** Uniform soups of fine-tunes are close to the best single model, and greedy soups beat every single model. Even five same-setting seeds averaged together beat each member. Task vectors can be added or negated.
- **Ensembling is not evidence of a basin.** Ensembling (averaging predictions) almost always helps, even across basins. In model soups, ensembles win slightly in distribution and soups win slightly out of distribution.
- **Pre-training can be made to share a basin.** Permutation matching (Git Re-Basin, OT fusion) only partly closes the gap to ensembling. Sharing even a short early stretch of training, then forking, is enough to make runs averageable.
- **The Hessian's eigenvalues carry the geometry.** Magnitude means sharp or flat, and sign means curving up or down. Newton's method converges much faster per step (1/T^2 vs. 1/T), but a full p-by-p Hessian is too costly, and negative eigenvalues break the local quadratic picture. The Gauss-Newton matrix keeps only the positive curvature.
- **Constant learning rate leaves a steady-state risk.** Polyak's two classical fixes are to decay the step size or to average the iterates. In the river valley picture, high-LR training makes "hidden progress" that only shows when you anneal (WSD) or average (Polyak, EMA).
- **Basins and river valleys are not the same story.** In WiSE-FT, EMA helps, but averaging the fine-tune (or the EMA) with the pre-trained initialization helps even more. Stacking two mental models is a good test of whether they explain the same thing.
- **Don't fear critical points.** Bray and Dean tie the error at a critical point to its fraction of negative eigenvalues, so high-error critical points are saddles and local minima have near-global loss. Lee et al. show gradient descent almost surely avoids strict saddles.

## Detailed Notes

### Why study the landscape [00:05–07:24]
- Unit 3 is the last optimization unit, and its theme is loss landscapes. The assignment is already out.
- The 1-D cartoon from lecture 1 (gradient descent takes a local linear step and hopes to reach a minimum) is called "kind of shoddy". It cannot tell us how non-convex the landscape is, whether models get stuck, whether runs end in the same minimum, or how sharp or flat minima are.
- The landscape depends on the model. Adding residual connections turns a very bumpy landscape into a smooth one. A paper that optimizes the landscape itself shows you can draw any picture in it, so "there's no properties that are guaranteed about the loss landscape a priori."
- Hinton's quote frames the toolbox. People study isolated parts, slices, and summary statistics of the landscape to build useful heuristics.
- The three models, from empirical to theoretical: basins (shared minima, tested by averaging), river valley (oscillate across the valley, progress along the river, and oscillating is faster than going straight down), and critical points (local minima and saddles where the gradient is 0).

### Basins: naive averaging fails, fine-tuning works [07:27–15:56]
- Assignment 1 showed the landscape seems chaotic: changing one token, the model seed, or the data seed spreads runs across the full variance.
- **Two-seed d8 experiment.** Average the weights of seed 42 and seed 43 with mixture weight alpha. Both endpoints reach loss about 2.93, but the midpoint is near random guessing. So the two runs are not in the same basin.
- **Model soups (Wortsman et al.).** Pre-train CLIP, then fine-tune on ImageNet with many hyperparameters. Measure in-distribution (ImageNet) and out-of-distribution accuracy. Four ways to combine: best single model, ensemble (keep models separate and average predictions at inference, so 20 models cost 20 forward passes), uniform soup (average all weights), and greedy soup (sort by performance and keep only members that improve the soup).
- The uniform soup is close to the best single model and is best out of distribution. The greedy soup beats every single model.
- **Cleaner version: five seeds, same settings.** Both the ensemble and the soup are much better than each member, and the curve seems to keep rising with more members. Ensembles win slightly in distribution and soups slightly out of distribution. The assignment compares weight averaging with ensembling.
- Q&A: averaging is "very setting-dependent". The number of members (k = 5) was chosen just to make a plot. Ensembling works across basins, so it does not show a shared basin. A student notes that a converged pre-trained model sits in a region full of nearby experts, which explains why fine-tunes can be averaged. Suhas agrees.

### Basin geometry, angles, and task arithmetic [15:57–19:50]
- Picture: two fine-tunes from the same start theta_0 end on the wall of a basin. Their average moves closer to the bottom.
- Model soups measure the angle between fine-tuned weights. Larger angles (more different models) give a larger gain from averaging over the endpoints' mean. This is why they vary learning rate and data augmentation, not only the seed. With greedy selection on top, this gives the final trade-off plot.
- **Task arithmetic.** Fine-tuning weight deltas can be negated, added (best of both tasks), or combined like analogies. Negating a task vector hurts the target task while barely hurting the control task. One use: train on unsafe data, then subtract that vector to make a model safer. Fine-tuning behaves like a "very bowl-shaped, very linear regime."

### Why pre-training differs [19:51–26:14]
- **Permutation symmetry.** Permuting the hidden neurons of an MLP (rows of the incoming weights and columns of the outgoing weights) keeps the same function but changes the weights. So perhaps runs share a basin up to a permutation.
- Git Re-Basin and Model Fusion via optimal transport test this on endpoints trained on different datasets. Naive averaging fails (the gray curve). Weight or activation matching lets averaging work "to some success". But ensembling still beats it, so permutation explains some of the gap, not all, "or maybe you need a better weight matching method". Suhas calls the evidence "somewhat mixed in my opinion".
- **Forked runs (Fort et al.).** Train one joint run, then spawn two runs at a "spawn epoch". Spawning at the start is like independent pre-training, and spawning at the end is like fine-tuning. Very early in training, the forks already become averageable. Only the chaotic start of training sends runs to different basins.
- The assignment asks how much shared training is needed before forked d8 runs can be averaged.
- Summary: fine-tuning often shares a basin. Pre-training does not across runs, but it can be made to.
- Q&A: the greedy soup beats the uniform soup in one plot because many members are poor. Different hyperparameters give different weight scales, so maybe some normalization (a Re-Basin-style reparameterization) would help. Suhas points to work on weight averaging in the tangent space.

### Hessian primer [26:14–31:10]
- The Hessian is the second derivative of the loss: a p-by-p matrix for p parameters. Think in its eigenbasis.
- The absolute value of an eigenvalue tells sharp (large) vs. flat (small). The sign tells whether the direction opens upward (positive) or downward (negative).
- Four cases: positive definite (all up, a local minimum when the gradient is 0), negative definite (all down, a peak, "really sad"), indefinite (mixed, a saddle), semi-definite (some zero eigenvalues, a flat direction).
- **Newton's method** multiplies the gradient by the inverse Hessian, which "rescales the curvature in all the directions". In theory the error falls like 1/T^2 vs. 1/T for gradient descent. But squaring the parameter count is not appealing.
- In the noisy quadratic model (Tatsu's lecture), the Hessian eigenvalues are the h_i. A preconditioning exponent p goes from p = 0 (none, so the LR is limited by the largest eigenvalue) to p = 1 (optimal, where every h_i^(1-p) becomes 1 and progress is uniform across directions).

### Gauss-Newton and empirical spectra [30:49–38:04]
- Negative Hessian eigenvalues make the local quadratic predict unlimited loss decrease, which is not real. The **Gauss-Newton matrix** is one term of the Hessian (z is the pre-softmax output). All its eigenvalues are non-negative, so it only captures upward curvature.
- "A Defense of the Quadratic Model" measures both spectra for real transformers at several batch sizes. With Adam, many Hessian eigenvalues are positive but a lot are "actually pretty negative" (log scale). The spectrum has a dominant part of large eigenvalues up to about the vocab size, then a faster-decaying bulk. Gauss-Newton eigenvalues are all positive.
- "The Potential of Second-Order Optimization": full Gauss-Newton reaches a target loss in about 50 steps, vs. hundreds or thousands for Adam-style optimizers, but each step costs far more than AdamW. First-order methods may win per unit of compute. A layer-wise Gauss-Newton (one block per layer instead of the full p-by-p) is cheaper. The assignment checks whether the Hessian is block-diagonal.
- Q&A: the x-axis of the spectrum plot is the eigenvalue rank after sorting, and there is one eigenvalue per parameter. Adam is like a diagonal preconditioner, not a full quadratic one. In this class data is unlimited, so steps equal data. Suhas warns: "I find it extremely suspicious that SOAP is 10 times faster than AdamW," but the general trend that Gauss-Newton needs far fewer steps likely holds.
- Links to the models: in the river valley, sharp directions have large eigenvalues and flat directions small ones. Critical points are classed by eigenvalue signs. Sharpness, the largest eigenvalue, is Thursday's topic.

### River valley: theory [38:38–40:30]
- In the noisy quadratic model, sending steps to infinity leaves the steady-state risk. A huge batch size removes it, but with a constant LR training stalls.
- Polyak's two fixes: (1) decrease the step size, since the steady-state term scales with the LR (this is what LR schedules do, at some cost to convergence speed). (2) **Polyak averaging**: keep an equal-weight running average of all iterates. As T goes to infinity both the convergence and steady-state terms vanish. Intuition: high-LR iterates bounce around, but their average concentrates at the minimum.

### River valley: evidence, schedules, and averaging [40:30–48:12]
- **"A Walk with SGD" (Xing et al. 2018).** For full-batch gradient descent, the cosine similarity between successive gradient updates goes close to -1 after a while: updates point in nearly opposite directions. The distance from initialization still grows steadily. With SGD the signal is weaker because random noise vectors have cosine near 0.
- **WSD vs. cosine/linear decay (assignment 1).** Under WSD the loss stays high, then drops when annealing begins. In the river valley view, high-LR training makes progress the current iterate does not show. Cooling the LR lets the model enter the bottom of the valley and reveals the hidden progress, so WSD makes the same total progress as linear decay.
- Q&A: the noisy quadratic model also predicts this. A river valley is just a quadratic with one very flat and one very sharp direction, so the two models are compatible. Polyak's results were derived on quadratics.
- **Rewarming.** A cyclic schedule drops the LR, rewarms it, trains, and drops again. The river valley predicts that rewarming returns to the oscillating regime and keeps making hidden progress, and a later anneal catches up. The assignment tests whether rewarming costs performance.
- **EMA / Polyak averaging** should estimate the river-bottom loss. EMA weights recent iterates more. The assignment tests whether it matches annealing.
- **Disagreement (WiSE-FT, "Robust Fine-tuning").** Averaging a fine-tune with its pre-trained initialization traces a curve that improves accuracy a lot (a basin effect). EMA during fine-tuning also helps, as the river valley predicts, but it does not reach the full gain of averaging with the initialization, especially out of distribution. So the two models differ.
- Method tip: to test whether two mental models are the same, stack their methods. If stacking gives no extra gain, they are the same model. If the gains add up, they capture different things.

### Case study: many token horizons [48:12–51:40]
- Goal: measure performance at many token horizons with one run, not one run per schedule. Problem: a high-LR iterate hides its progress.
- **MiniCPM:** one shared constant-LR (WSD) run with short cooldowns to 0 at several points. The dotted frontier traces the cooldowns. But as assignment 2 showed, the best LR changes with horizon, so a constant LR leaves performance on the table.
- **Horizon-free schedules:** slowly lower the peak LR during the stable phase (since the best LR falls with a larger token budget), with sharp anneals at the end. This may be slightly better because it tunes the peak LR per horizon. Cyclic schedules are another option. Both appear in the assignment.
- **Polyak averaging:** estimate the river-bottom loss directly.
- Summary: Polyak's convex intuition predicts why schedules and averaging help, and these mental models guide real choices of LR, schedule, and averaging.
- Q&A on "hidden progress": WSD checkpoints at high LR improve only a little, but each cooled-down version is better and better. Why the river keeps getting deeper is saved for Thursday. Higher-dimensional intuition can come from the noisy quadratic model, since it is just independent quadratics added up.

### Critical points: folklore and random-matrix intuition [54:11–01:04:18]
- People used to fear critical points. Suhas recalls Andrew Ng drawing a saddle as "a little horsey" in his Coursera course. Today almost no part of the stack explicitly avoids local minima or saddles.
- Three folklore claims: many more saddles than local minima; local minima, if they exist, are close to the global minimum; gradient descent almost always avoids saddles. "Our low-dimensional intuitions being horrible": in 1-D we draw minima and almost never saddles.
- **Bray and Dean** study random Gaussian objectives, in the same style as the random-matrix reasoning in muP. They track the error epsilon (loss above the global minimum) and the index alpha (fraction of negative eigenvalues). The two follow a tight monotonic relationship. So high-error critical points are saddles (at extreme error, almost all eigenvalues are negative, a peak). Index-0 points (local minima) must have low error.
- **Wigner semicircle law:** a random Gaussian matrix has a semicircle eigenvalue distribution, so each eigenvalue is positive or negative with probability 1/2. At a critical point, the Hessian spectrum has the same shape but is shifted by an amount set by the error: right (mostly positive) at low error, left (mostly negative) at high error.
- In 1-D, an exact saddle has probability 0, so all critical points are minima, matching our drawings. As dimension grows, the ratio of saddles to minima grows exponentially.
- Q&A: the randomness is in the sampled objective. In practice we just measure epsilon and alpha. **Dauphin et al.** find the predicted correlation does hold roughly in trained networks.

### Critical points: theory of minima and saddles [01:04:18–01:10:28]
- Some non-convex problems have no spurious local minima: matrix completion ("Matrix Completion has No Spurious Local Minima"), and an older result for a one-layer linear MLP that has only saddles and a global minimum. Other papers construct natural models where local minima do exist.
- Escaping saddles: a common method is to randomly perturb the parameters. Saddles can also slow training.
- Theory papers (Lee et al.) show gradient descent gets stuck on a saddle with vanishing probability and almost always reaches a local minimum. (Suhas corrects himself: he said "global" but meant "local".)
- **Saddle-to-saddle dynamics** in deep linear networks: training moves from one saddle to the next, gaining positive eigenvalues, until it reaches a minimum.
- Synthesis: minima are rare and near-global, and gradient descent reaches one, so we need not worry about critical points.
- Q&A: if so, where does training get stuck? Mostly it is limited by parameter count. Suhas mentions a belief that bigger models with a reasonable optimizer can fit any natural function. Does SGD noise help escape saddles? The batch-size spectrum plot is "not very conclusive."

### Summary and wrap-up Q&A [01:10:28–01:14:38]
- Basins: some regimes share a basin, so averaging works. Ensembling almost always works. River valley: progress comes through oscillation, handled by annealing the LR or averaging weights in a trajectory. Critical points: train as normal. "This theory is created as just a reaction to the fact that in practice, people didn't really need to care about it."
- Next lecture: sharpness (the largest Hessian eigenvalue) and how it rises and falls during training.
- Q&A: real language models mix the pictures. Small-eigenvalue (bulk) directions may behave more like the river and large ones more like the valley, but there is no clean one-to-one map. Suhas restates the WiSE-FT point: averaging the EMA model with the pre-trained model is better still, so basins explain something the river valley does not.

## Notable Quotes
- "There's no properties that are guaranteed about the loss landscape a priori." [03:02]
- "To deal with hyperplanes in a 14-dimensional space, visualize a 3D space and say 14 to yourself very loudly." (quoting Geoffrey Hinton) [03:31]
- "One surprising intuition is that it's actually faster to make progress by oscillating along this valley direction, rather than going just straight down the river direction." [06:11]
- "At this middle point over here, the model is basically nonsensical." [08:36]
- "Being able to ensemble two models doesn't suggest they're in the same basin." [14:51]
- "You can really think of it as this really nice, well-behaved, very bowl-shaped, very linear regime." [19:45]
- "I find it extremely suspicious that SOAP is 10 times faster than AdamW." [37:39]
- "If they offer complementary performance gains, then there must be something separate about these models that offers different benefits to training." [48:02]
- "This part of the lecture is going to be an example of our low-dimensional intuitions being horrible." [56:25]
- "This theory is created as just a reaction to the fact that in practice, people didn't really need to care about it." [01:11:25]

## Concepts Introduced
- [[Loss Landscape]] — the map from parameters to loss, studied with slices, toy models, and summary statistics
- [[Mode Connectivity]] — when the straight path between two solutions does not rise in loss
- [[Weight Averaging]] — averaging the weights of models in one basin to get a better model
- [[Model Soups]] — averaging fine-tunes across seeds and hyperparameters
- [[Greedy Soup]] — a soup that keeps only members that improve it
- [[WiSE-FT]] — averaging a fine-tune with its pre-trained initialization
- [[Task Arithmetic]] — adding or negating fine-tuning deltas to add or remove skills
- [[Permutation Symmetry]] — relabeling hidden neurons, which Git Re-Basin uses to align runs
- [[Forked Training Runs]] — runs that share early training, then split, and stay averageable
- [[Hessian Spectrum]] — eigenvalue sizes (sharpness) and signs (curve direction)
- [[Second-Order Optimization]] — Hessian-preconditioned updates such as Newton's method
- [[Gauss-Newton Matrix]] — the positive semi-definite output-curvature term of the Hessian
- [[Noisy Quadratic Model]] — convergence term plus steady-state risk per eigendirection
- [[River Valley Loss Landscape]] — oscillation across sharp walls, slow progress along a flat river
- [[Hidden Progress]] — progress at high LR that only shows after annealing or averaging
- [[Polyak Averaging]] — iterate averaging that removes the steady-state risk
- [[Warmup-Stable-Decay Schedule]] — a constant-LR phase then a decay, with MiniCPM-style branches
- [[Horizon-Free Learning Rate Schedule]] — slowly lowering the peak LR so one run covers many horizons
- [[Critical Point Index]] — the fraction of negative Hessian eigenvalues at a critical point
- [[Wigner Semicircle Law]] — the semicircle eigenvalue law of random Gaussian matrices
- [[Saddle Point]] — a critical point with mixed-sign curvature
- [[Local Minimum]] — an all-positive-curvature critical point, near-global in high dimensions
- [[Strict Saddle Property]] — every saddle has a downward direction, so gradient descent escapes
- [[Saddle-to-Saddle Dynamics]] — deep linear nets pass a series of saddles before a minimum

## Connections to Other Lectures
- **Lecture 05 (Optimization 1: Noisy Quadratic Model, Momentum & Weight Decay):** the convergence and steady-state terms and the preconditioning exponent p are reused here. Suhas credits "Tatsu's noisy quadratic model lecture."
- **Lecture 06 (Optimization 1: muP & Muon):** the random-matrix style of Bray and Dean is compared to the random-initialization reasoning behind muP.
- **Lecture 03 / 04 (Basics; Quiz Review):** assignment 1's seed variance and WSD vs. cosine curves come back as evidence for chaos and hidden progress. Assignment 2's horizon-dependent best LR motivates horizon-free schedules.
- **Lecture 09 (Optimization 2: Edge of Stability):** Thursday's lecture on sharpness, and on why the river keeps getting deeper.
- **Lecture 10 (Quiz Review: Optimization 2):** quiz problems on forking, averaging, and these landscape models.
- **Lecture 16 (Generalization 1: Regularization & Fine-Tuning):** ensembling and fine-tuning geometry return there.

## Open Questions
- Why do independent pre-training runs not share a basin while forks from an early shared start do? How early must the fork be in the d8 setting?
- Can a better permutation-matching method close the gap between weight averaging and ensembling?
- Why do ensembles win in distribution while soups win out of distribution?
- What does basin averaging capture that EMA does not, given WiSE-FT's result?
- Is rewarming the LR really lossless, and does EMA fully match an annealed model?
- Are the large Gauss-Newton step savings real at equal compute, given the doubts about the SOAP result?
- Does SGD noise change the index of the critical points training passes near? The batch-size plot was inconclusive.
