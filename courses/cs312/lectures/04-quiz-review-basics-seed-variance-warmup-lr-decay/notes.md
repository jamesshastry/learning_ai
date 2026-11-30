---
type: Lecture Notes
title: "Quiz Review: Basics (Seed Variance, Warmup & LR Decay)"
course: CS 312 Deep Learning Alchemy
university: Stanford
lecture_id: "04"
video: https://youtube.com/watch?v=GaUI0MqNx-Q
slide_url: https://deep-learning-alchemy.github.io/assets/quizzes/basics_answer_slides.pdf
tags: [quiz-review, seed-variance, training-noise, batch-size, warmup, wsd-schedule, weight-decay, scaling-ladders, qk-norm]
timestamp: 2026-09-29T00:00:00Z
---

# Quiz Review: Basics (Seed Variance, Warmup & LR Decay)

**Course:** CS 312 Deep Learning Alchemy
**Video:** [YouTube](https://youtube.com/watch?v=GaUI0MqNx-Q)
**Slides:** [PDF](https://deep-learning-alchemy.github.io/assets/quizzes/basics_answer_slides.pdf)

## TL;DR
This is the answer session for Quiz 1, which has eight prediction questions about the training setup from the first assignment (small pre-norm transformers on a depth ladder d4 to d16). For each question the instructors give the ground-truth answer, the experiment that reveals it, the papers that make related claims, and a "mental model update". The main results: run-to-run noise in validation loss is about 0.003 and about the same whether you vary the data seed, the init seed, or both. Train-loss jitter is about 0.04 and scales as $1/\sqrt{B}$. Skipping warmup costs about 0.1 loss. A warmup-stable-decay (WSD) schedule needs about 20% of training for the decay phase. Warmup raises the best learning rate. Weight decay together with a decaying schedule can shrink the parameter norm. Scaling-law fits on small models rank recipes correctly but extrapolate imperfectly. A single flipped token early in training recovers a large share of the full run-to-run variance. The staff stress that the experiments are real but the takeaways are opinionated and often wrong outside this setting.

## Key Takeaways
- **Know your noise floor before reading any result.** Run-to-run validation-loss std is about 0.003, so a loss change of that size is not a real win, while a change near 0.02 probably is. Use validation loss rather than train loss, because validation loss is much less noisy.
- **One source of randomness is enough.** Varying only the init seed, only the data seed, or both gives roughly the same std. Variances do not simply add (no $\sqrt{2}$ factor). Training is chaotic enough that any small perturbation spreads across the whole trajectory.
- **Jitter is a batch-sampling effect, so it follows $1/\sqrt{B}$.** Batch size 16 has about 2x the jitter of batch size 64, and batch size 256 has about half. Learning rate barely changes jitter. This question can be answered without running anything.
- **Warmup buys tolerance to high learning rates.** With more warmup the optimal peak LR rises (about 1e-3 to 2e-3 with almost none, about 5e-3 with 30%), and the LR curve gets smoother. The optimum here is 20-30% warmup, not the 1% default. It probably depends on the number of steps more than on the fraction.
- **WSD needs a real cooldown.** The loss stays high on the constant-LR plateau and drops sharply once LR decays, and a decay that is too short hurts. About 20% of training worked here, similar to MiniCPM-style recipes.
- **Parameter norm is governed by LR and weight decay together.** With scale-invariant (pre-norm) weights the gradient is orthogonal to the weights, so updates inflate the norm. A low LR slows that, and weight decay pulls the norm back. Together they can reduce it. The gradient norm did not double, contrary to the AdamC paper.
- **Scaling ladders predict rankings, not exact values, and papers are only hypotheses.** A fit using d4-d9 got the ordering of recipes right but not the exact numbers, and a fit on all points always looks good. Papers were right in shape and wrong in magnitude several times.

## Detailed Notes

### Framing: how to use the quiz review [00:00–01:41]
- Format for each question: ground truth plus the experiment that shows it (these are also ideas for your own assignment experiments), then related papers, then potential mental-model updates.
- The instructors warn that papers are "a launching point": many are true only in their own setting. The mental-model updates are opinions, "the experiment itself is real, these mental model updates are not." Part of the course is testing such models.
- Slide calibration: instructors without running experiments score about 70%, and Opus without running experiments scores about 70%. Opus with experiments and access to the report scores about 100%. Not getting 100% is expected, and there are six more quizzes.
- Grading note: answer bins are factors of 3, so landing one bin off (within a factor of about 9) earns partial credit.
- Linked lecture: the setup and the measurement habits come from lecture 03.

### Q1: What normal training noise looks like [01:41–07:28]
- **Setup/prediction:** (a) the run-to-run std of final validation loss when varying both seeds, and (b) the typical "jitter" (loss fluctuation within a late-training window).
- **Answer 1a:** std $\approx 0.0028$ (about 0.003).
- **Seed ablation:** varying only init, only data order, or both gives nearly the same std. A deterministic-code check reproduces the run exactly. Summers & Dinneen 2021 and Jordan 2024 report the same finding, but they see a larger gap between one-seed and all-seed variance, especially at low epochs. The speaker's lesson is that the shape was right but the magnitudes were wrong.
- Student question: if each source gives 0.003, shouldn't both give $\sqrt{2}\times$ as much? Answer: that is the natural expectation and it is false for deep nets. One source of randomness is enough to "expand the full range" (see Q8). There is no clean explanation. Empiricists know it, and theory could argue either way.
- **Answer 1b:** jitter is close to 0.04 in all four settings (the plot's y-axis is deceptive).
- Train vs validation jitter: train-loss jitter is much larger than validation-loss jitter, so most of it comes from the samples changing every step. Jitter may grow slightly over training. The LR schedule has little effect, which suggests a data-order artifact. Different data seeds give similar shapes, so it is a property of the training dynamics.
- **Mental model updates:** (1) differences around or below 0.003 are not significant. (2) Training is inherently unstable, and one perturbation expands to the full spread. (3) Evaluate on validation loss, since train loss is noisy.
- Links: lecture 03 (noise and debugging), lecture 08 and lecture 09 (loss landscapes).

### Q2: Loss-curve microstructure [07:28–10:01]
- **Setup/prediction:** how jitter changes when the batch size goes from 64 to 16 and to 256.
- **Answer:** 16 gives about 2x jitter and 256 gives about 0.5x jitter. Plotting the $1/\sqrt{B}$ reference against the measured jitter fits well.
- **Reasoning:** if the examples in a batch are independent random variables, the variance of the batch mean scales as $\sigma^2/B$, so the std scales as $\sigma/\sqrt{B}$. $4\times$ the batch gives $\tfrac{1}{2}\times$ the std.
- **Key fact:** batch-sampling variance is much larger than the variance caused by model parameters, so you only need to scale the batch term from the baseline. Jitter is nearly flat across learning rates, unlike batch size. The late window is also roughly flat in loss, so the jitter is not dominated by loss improvement.
- Instructors say this one could be answered with no experiment. Extra reading: Malladi 2024 and Zhang et al. 2019. Variance of the loss and gradient is the next assignment's focus (noisy quadratic model, lecture 05).
- **Mental model update:** jitter comes from variance in the training data and is mostly controlled by batch size.

### Q3: Skipping warmup [10:01–11:56]
- **Setup/prediction:** how much worse is the final loss with no warmup (warmup 1% vs 0)?
- **Answer:** the loss difference averages 0.106 over 5 seeds, and all five fall in the 0.05-0.15 bucket.
- Parameter statistics (global parameter norm, gradient norm, activation norm): the parameter and gradient norms look normal. The main change is a spike in activation RMS at the start while the LR is high, which then comes down. The speaker has no full mental model for this. Related reading: Wortsman et al. 2023. Q5 covers warmup in depth.

### Q4: Trimming the decay phase [11:56–15:43]
- **Setup/prediction:** with a WSD schedule (warmup, constant plateau, then decay), what is the shortest cooldown fraction whose loss is within 0.02 of the best?
- **Answer:** about 20%. The sweep runs from 0% decay (flat) to 99% decay (essentially linear decay over the whole run).
- **Curve shape:** loss stays high along the plateau and drops quickly once the LR falls, so the loss curve mirrors the shape of the LR schedule. Too short a decay hurts final loss.
- **Explanations:** Wen et al. 2024 give a river-valley landscape in which a high LR bounces around the valley top while moving along the river, and a low LR reaches the valley floor (lectures 08 and 09). Schaipp et al. 2024 derive the same shape from convex-optimization theory.
- **Confounder:** the LR was fixed to the linear-decay optimum and not re-tuned per schedule. Schaipp et al. suggest WSD has a different optimal LR than linear or cosine.
- **Mental model updates:** WSD has a sharp annealing phase and needs time to decay (about 20% for d8). The speaker guessed about 10% on the quiz. Real recipes vary: MiniCPM uses about the last 10%, and DeepSeek uses staged decays (about 60% and a later one). Warmup and decay matter more in this small setting than at large scale.
- Student asked why linear is not better than WSD at 50% decay. The reply is that linear or cosine is a popular default because it has one less hyperparameter to tune, not because it is optimal.

### Q5: Peak learning rate and warmup [15:43–20:03]
- **Setup/prediction:** loss after changing the peak LR and warmup fraction. The answer given: LR 0.009 with 5% warmup comes in below 2.94, which is better than the baseline. LR 0.027 with 5% or 20% warmup lands in 2.94-3.05.
- **Instructor sweep** (far denser than the students could run): loss vs LR for many warmup fractions. Warmup raises the optimal LR (with 0 to 0.1% warmup the best LR is about 1e-3 to 2e-3, with 30% it is about 5e-3) and makes the scaling smoother.
- The optimal warmup is closer to 20-30%, not the default 1%. This is surprising, possibly because the step count is low. The result is similar for d4 and d12 on the same token horizon. On a longer horizon the optimal warmup fraction shrinks, which suggests defining warmup as a fixed number of steps rather than a percentage.
- Student hypothesis: warmup is really about filling the Adam momentum buffers, which depends on steps. The proposed test is to vary Adam's $\beta$ values and see whether the optimal warmup moves.
- Wortsman et al. 2023 compare stabilizers (QK-norm, weight decay, warmup, muP, AdamW) and find that warmup mainly improves tolerance to high LR. More warmup costs some loss, so it is not unlimited.
- **Mental model updates:** warmup improves tolerance to high LR and gives more stable scaling, and model size does not matter much here.
- Links: lecture 03 (LR tuning), lecture 06 (muP LR transfer).

### Q6: Norm trajectories under schedule and weight decay [20:03–25:05]
- **Setup/prediction:** (a) how far the final parameter norm sits below its peak for four settings (linear or constant schedule, weight decay 0 or 0.1), and (b) whether the gradient norm doubles.
- **Answer 6a:** the norm is 3-15% below peak only for linear with weight decay 0.1. For linear with WD 0, constant with WD 0, and constant with WD 0.1, the norm peaks at the end, within 3% of the peak.
- A lower LR gives less parameter growth, and weight decay also slows growth. Only the combination of the two reverses growth. WD is strong enough to beat the linear schedule's tail, but not the constant schedule.
- **Answer 6b:** none of the gradient norms doubles. The gradient norm starts very high. This disagrees with AdamC (Defazio 2025), which reports a rapid gradient-norm rise late in training. The difference may come from initialization or the shorter horizon. The gradient norm seems driven more by weight decay.
- Constant LR with warmup changes the loss and activation norm but not the parameter norm.
- **Mechanism** (van Laarhoven 2017): with pre-norm, most layers satisfy $f(cw)=f(w)$. The gradient is then orthogonal to $w$, so each step increases $\|w\|$ and makes the gradient even smaller. Larger LR means a larger step and faster growth. Weight decay pulls the norm back toward 0, so it equilibrates. A student noted that AdamW's decay is multiplied by the LR. The reply is that the schedule also acts on the other side: it controls why the norm grows in the first place.
- **Mental model updates:** lower LR and higher WD control the norm, enough to shrink it. Warmup mainly affects activation norm and slightly the gradient norm.
- Links: lecture 05 (weight decay) and lecture 06.

### Q7: Extrapolating your scaling ladders [25:05–28:22]
- **Setup/prediction:** (a) which recipes (dropout, fixed high LR, constant LR schedule) have a gap that grows or shrinks with scale, and (b) what happens when going from d4 to d9 under 8 epochs or without QK-norm.
- **Answer 7a:** dropout is fine (its loss falls faster than the others, so it is worse at small scale and better at large scale). A fixed high LR is okay. A constant LR schedule is much worse.
- **Ladder fits:** the staff built scaling laws from d4 to d16 and fit using only d4-d9. The fits are imperfect but predict the ranking of recipes and roughly the right gaps. Some extrapolations are great (purple line), some suspicious (light blue). A fit on all points looks excellent, which is the trap: "scaling laws are hard".
- **Answer 7b:** the d9-vs-d4 benefit is 0.41 for the reference. With 8 epochs d9 still helps but less (about 0.23), and with no QK-norm d9 hurts significantly (about 0.57 in the wrong direction). Larger models relative to token count tolerate fewer epochs (Kim et al. 2025). QK-norm helps at high LR, which matters for larger models.
- A student asked if retuning the LR would remove the penalty. The speaker predicts d9 would beat d4 without QK-norm once the LR is retuned, and the high LR is the real culprit.
- **Mental model updates:** hyperparameter recipes give different scaling, some cleaner than others, and you cannot judge a fit's quality without extrapolating.
- Links: lecture 01 and lecture 03 (scaling ladders and laws).

### Q8: One flipped token [28:22–29:50]
- **Setup/prediction:** (a) the peak train-loss difference between two runs where one token differs, and (b) how the final-loss std compares with the seed std.
- **Answer 8a:** the 5-seed average peak $\Delta$ train loss is about 0.09 (range 0.05-0.16). It appears early and fades by the end.
- **Answer 8b:** at LR 0.003 the final-loss std is between 0.2$\sigma$ and 5$\sigma$ of the standard seed std (close to 1$\sigma$). A single token flip yields about half the std of fully re-randomizing. The gap is larger at higher LR (this is a validation gap).
- Summers & Dinneen 2021 flip one bit of one initial parameter and get basically all of the variance. This agrees qualitatively and disagrees quantitatively: at a matched LR the instructors got about 3x lower std.
- Links: this ties back to Q1 (chaos from any perturbation).

### Next assignment preview [29:50–end]
- Assignment 2: how LR relates to token horizon and to weight decay, plus tests of the noisy quadratic model (lecture 05) and Maximal Update Parametrization (lecture 06). Instructor sweeps are provided to save compute. Launch runs early.

## Notable Quotes
- "The experiment itself is real. These mental model updates are not." [01:03]
- "A lot of papers are also true, but for their specific setting and are not true for your setting." [00:25]
- "This is an example of something where maybe the shape was right, but the exact numbers were wrong." [03:05]
- "Scaling laws are this really tricky thing that takes a lot of empirical skill to get right." [26:35]

## Concepts Introduced
- [[Run-to-Run Seed Variance]] — std of final validation loss across seeds (about 0.003 here), the noise floor for judging any result
- [[Training Loss Jitter]] — step-to-step fluctuation of train loss in a late window, about 0.04, set by batch sampling
- [[Batch Size Jitter Scaling]] — jitter scales as $1/\sqrt{B}$ because batch-mean variance goes as $\sigma^2/B$
- [[Learning Rate Warmup]] — ramp-up of the LR that raises tolerance to high peak LRs, optimum 20-30% here
- [[Warmup-Stable-Decay Schedule]] — constant LR followed by a sharp cooldown, needing about 20% decay here
- [[River Valley Loss Landscape]] — picture where high LR moves along the valley and low LR descends to its floor
- [[Parameter Norm Dynamics]] — norm growth driven by orthogonal gradients, countered by lower LR and weight decay
- [[Weight Decay]] — pulls the norm toward 0, interacting with LR and schedule
- [[Scale-Invariant Weights]] — pre-norm weights with $f(cw)=f(w)$, so gradients are orthogonal to the weights
- [[Scaling Ladder Extrapolation]] — fitting small depths (d4-d9) to predict larger ones and rank recipes
- [[QK Norm]] — query/key normalization that stabilizes high-LR training of larger models
- [[Initialization Perturbation Sensitivity]] — a single flipped token or bit gives much of the full seed variance
- [[Learning Rate]] — peak LR interacts with warmup, schedule, and weight decay
- [[Scaling Laws]] — fitted trends in loss vs size, used here to compare recipes

## Connections to Other Lectures
- **Lecture 01 and 03:** the hyperparameter-tuning and debugging habits, and the scaling ladder, behind every question.
- **Lecture 05:** noisy quadratic model, momentum, and weight decay formalize the variance and norm effects in Q2 and Q6.
- **Lecture 06:** muP and Muon, which relate to LR transfer and stability (Q5, Q7).
- **Lecture 07:** the next quiz review (Optimization 1).
- **Lecture 08 and 09:** loss-landscape picture behind the WSD results in Q4.
- **Lecture 13:** architecture stability, which extends QK-norm and activation-norm observations.
- Other courses: cs336 style scaling and training recipes, if present in the repo.

## Open Questions
- Why does one source of randomness reproduce nearly all of the variance, and why does a one-token flip give only about half the std here but almost all in Summers & Dinneen?
- Is the best warmup really a fixed step count, and does it depend on Adam's $\beta$ values?
- Would WSD's 20% cooldown change if the LR were re-tuned per schedule?
- Why does activation RMS spike when warmup is skipped?
- Why does AdamC's late gradient-norm growth not appear here (init, horizon, or something else)?
