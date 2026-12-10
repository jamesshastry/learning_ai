---
type: Lecture Notes
title: "Quiz Review: Optimization 2"
course: CS 312 Deep Learning Alchemy
university: Stanford
lecture_id: "10"
video: https://youtube.com/watch?v=EIxxGpRHZHQ
slide_url: https://deep-learning-alchemy.github.io/assets/quizzes/optimization2_answer_slides.pdf
tags: [quiz-review, mode-connectivity, weight-averaging, lr-schedules, ema, edge-of-stability, sharpness, weight-decay, adam]
timestamp: 2026-10-20T00:00:00Z
---

# Quiz Review: Optimization 2

**Course:** CS 312 Deep Learning Alchemy
**Video:** [YouTube](https://youtube.com/watch?v=EIxxGpRHZHQ)
**Slides:** [PDF](https://deep-learning-alchemy.github.io/assets/quizzes/optimization2_answer_slides.pdf)

## TL;DR
Tatsunori Hashimoto walks through the answers to Quiz 3 (Optimization 2) in about 23 minutes. Each question is a small change to an Assignment 3 (A3) experiment: mode connectivity, mid-run learning-rate (LR) fixes, EMA of weights, LR dips and rewarms, edge of stability, weight decay and sharpness, and Adam fed only the top Hessian directions. The answers come from a few rules: the weight-decay timescale $1/(\eta\lambda_{wd})$ (about 3,000 updates) sets how long an LR change is felt, the LR area you remove sets the overshoot, a bigger weight norm means a smaller effective LR, and Adam rescales any gradient to unit size, however small.

## Key Takeaways
- **Higher LR raises the barrier between modes.** At LR .01, only the grid cell closest to the barrier (short prefix, long branch) flips so that weight averaging loses to the best endpoint. The prediction ensemble is always at least as good as the weight average.
- **An LR change is felt for about $1/(\eta\lambda_{wd})$ updates.** Here that is about 3,000 updates. A too-high start fixed at 3,750 is first ahead, then behind. A too-low start fixed at 60% of training is worse than never fixing it.
- **A larger weight norm means a smaller effective LR.** The too-high run has bigger weights, so when the LR is set back, the model sees it as a cooldown. This [[Implicit Cooldown]] gives a short win.
- **EMA helps a too-high constant LR but does not change the LR ranking.** With decay to zero, EMA is competitive until the very end of the cooldown, where it becomes slightly worse.
- **The LR area you remove controls the overshoot.** The depth of an LR dip controls the trough. Removing high-LR steps (a dip or a slow rewarm) costs progress, so an instant rewarm beats a gradual one.
- **Large LR pushes sharpness far above $2/\eta$, and depth makes the edge arrive sooner.** A bigger dataset makes the run stay on the edge longer.
- **Weight decay sets sharpness, not $\eta \cdot \lambda_{wd}$.** Decay pushes scale into the RMSNorm gains and makes the net sharper. Decaying the gains too stops this, so sharpness falls.
- **Adam blows up on tiny gradients.** The top-10 Hessian directions hold little gradient energy, but Adam's second-moment normalization makes them unit-sized, so the loss climbs to about 7.

## Detailed Notes

### Q1a: Average, ensemble, or best at LR .01 [00:06–02:05]
- The question repeats the A3 fork grid (shared prefix of $x$ updates, then two branches of $y$ updates) at LR .01 instead of .003. Rank Best (better endpoint), Ens (prediction ensemble) and Avg (weight average).
- A3 refresher: the ensemble is always equal to or better than the average. If the shared prefix is too short, there is a barrier and Best beats Avg.
- **Answer (2, 4, 3).** Cell 1 is short, so little can change: Avg = Ens < Best. Cell 3 has a long prefix, so it stays the same as at .003: Ens < Avg < Best. Only cell 2 is "closest to the barrier", so it flips to Ens < Best < Avg.
- Reason: raising the LR makes the barrier between the modes a bit higher. Papers on [[Linear Mode Connectivity]] report the same (slides cite Altintas et al., arXiv 2312.09832).

### Q1b: How the fork point changes the averaging gap [02:05–03:23]
- Plot $D(x) = L(\text{Avg}) - \min(L_1, L_2)$ against the fork point $x \in \{0, \dots, 4000\}$ in a 9,375-step run.
- **Answer: option 2 (falls steadily).** Options 1 and 3 are too dramatic. Even $x = 4000$ is small next to the 9,000 updates still to run.
- Between options 2 and 4: $D$ should not go much below 0. With linear decay to zero, averaging gives no big win over the best endpoint.

### Q2a: Too-high LR fixed at update 3,750 [03:23–06:34]
- Practical setting: in a big run you notice the LR was wrong and change it mid-run. Here the peak LR starts 4x too high (.012) and is set to .003 at 3,750.
- Rule of thumb from A3: an intervention is good at first, then a penalty lasts. The timescale is set by LR times weight decay, here about 3,000 updates. This is the [[Learning Rate Transient Timescale]].
- **Answer: option 3 (ahead at 5,000, behind at the end).**
- Why it gets ahead at all: in the river valley picture, a high LR bounces at the top of the valley and grows a larger weight RMS norm. After the fix, the larger norm means a smaller effective LR. The model sees this as a cooldown and gains for a while.
- Later the correct run's real cooldown kicks in and it pulls ahead at the end.

### Q2b: Too-low LR raised at 20%, 40%, 60%, or never [06:34–07:45]
- **Answer: 20% < 40% < never < 60%**, with good, nearly even gaps.
- The two plausible choices were "20, 40, 60, none" and "20, 40, none, 60". At 60% the run is close to the end. The roughly 3,000-step transient then lasts to the end of training, so a late fix is risky and ends up worse than no fix.

### Q3a: Constant LR plus EMA, which peak LR wins [07:45–09:18]
- Constant LR at .0015, .003 and .006, each scored with an [[Exponential Moving Average of Weights]].
- A3 refresher: constant-LR EMA closes some of the gap to linear decay. EMA hurts slightly at the very end, most for the constant run.
- **Answer: option 1 ($L_{.0015} < L_{.003} < L_{.006}$).** Constant LRs at these values are too high. EMA helps, but not enough to move the best LR past the optimum, so the ranking matches the LR ranking.
- Papers relate EMA at constant LR to cosine or linear schedules (slides cite Hägele et al.).

### Q3b: When EMA stops helping in a cooldown [09:18–10:14]
- **Answer: option 3.** EMA stays competitive almost to the end and is worse only when the cooldown nearly finishes.
- Papers agree that EMA is quite competitive, but at the very end a cooldown is still the best choice.

### Q4a: Two LR dips with the same area [10:14–12:13]
- A deep, narrow dip and a shallow, wide dip at 45% of training.
- **Answer: different troughs, same overshoot (option 2).** The trough depth follows the depth of the LR cut (the transient). The overshoot after the dip follows the [[Annealing Area]] removed, which is the same for both dips.
- Independent researchers make a similar claim, with scaling laws that predict the validation loss for this kind of change (slides cite Tissue et al., arXiv 2408.11029).

### Q4b: Instant vs gradual rewarm [12:13–13:41]
- After a cooldown, jump back to the peak LR at once (A) or warm back up slowly (B)?
- **Answer: gradual rewarm is clearly worse (option 1, $L_A - L_B$ below -.005).** The tuned run for this class is "up, flat, down". Both A and B remove useful high-LR steps and undertrain. The removed area is about the size of the penalty, so you want to remove as little as possible.
- Lesson across Q4a and Q4b: area removed is a key driver of progress. [[Learning Rate Rewarm]] will come back later for adaptation, where dynamics differ.

### Q5a: How far above 2 at a large step size [13:41–16:29]
- Full-batch GD again, now with more sequences ($N = 256$) and a larger LR ($\eta = 0.2$). Students had been making the "EoS hand shape" before the quiz.
- In A3, the shape of the [[Edge of Stability]] curves depends on both LR and dataset size. In this setting sharpness always overshoots $2/\eta$, then slowly drops back.
- The drop depends on dataset size. A bigger dataset overfits more slowly, so the run falls off the edge more slowly. The EoS paper's appendix shows similar overshoot for softmax-trained nets.
- **Answer: median $\eta\lambda_{\max}$ in $[3, 6)$ (option 3).** Two factors: the higher LR pushes the overshoot higher, and the larger $N$ keeps the run in the 3-6 band for a long time. At assignment LRs it would be closer to 2.

### Q5b: Depth and how fast the edge arrives [16:29–17:55]
- **Answer: deeper reaches the edge sooner ($t_{16} < t_8 < t_4$).** Deeper, more expressive networks have more [[Progressive Sharpening]]. The original EoS paper shows this too.
- Caveat: a net that trains faster also enters and leaves the edge faster. Plot against training loss and you see loss drives much of the EoS behavior.
- Student question: do shallow nets train faster? Per step, losses (train and test) usually drop faster for bigger networks.

### Q6a: Weight decay on every tensor, including RMSNorm gains [17:55–19:45]
- In A3, more weight decay gave higher final sharpness. Decay shrinks the matrices and pushes constants into the RMSNorm gains, which makes the whole net sharper.
- This is [[Sharpness Reparameterization]]: scale one part down and another part up and you change sharpness at will, with the same function.
- If the gains are decayed too, this game no longer works. All parts must shrink, so sharpness goes back down.
- **Answer: ratio about 0.7, bucket 1 (below .8).**

### Q6b: Same $\eta \cdot \lambda_{wd}$, different split [19:45–20:48]
- Default mask (gains not decayed); pairs $(\eta, \lambda_{wd})$ with the same product.
- "Not a trick question." LR times weight decay matters for optimization, but for sharpness weight decay alone decides. Higher decay gives higher sharpness (option 2; slides give 11.5, 6.0, 3.0). The product is "a little distractor".

### Q7: Adam fed only the top-10 Hessian gradient [20:48–23:15]
- In A3, Adam projected its *updates* onto the top-10 Hessian eigenspace. Now the *gradients* are projected before Adam sees them. That is the key change.
- From A3: the top-10 directions hold very little gradient energy. SGD in that space does nothing.
- Adam ignores the scale of its input. It divides by the second-moment term and makes the step about unit size. Small, noisy gradients become full-size steps, and the validation loss climbs to about 7 (option 4). See [[Top Hessian Subspace Gradient Projection]] and [[Adam Optimizer]].
- Extra intuition from a student, confirmed by the instructor: top eigenvalues are the high-curvature directions, which in the river valley are the oscillating walls. Progress along the river lives in low-curvature directions.

## Notable Quotes
- "When you increase the learning rate, the height of the barrier in between these mode connectivity things will get a little bit higher." [01:39]
- "Because my weight norms are bigger, my effective learning rates are smaller. So what the model is actually kind of perceiving is that this is actually a cooldown period of a kind." [05:42]
- "We should think about area removed as being a very important ingredient in terms of how much progress we make." [13:07]
- "The bigger the data set, the slower you're going to overfit to this, and the slower you're overfitting, the slower that you're going to fall off the edge of stability." [14:54]
- "By reparameterizing your network, you can arbitrarily change your sharpness by scaling one part down and scaling another part up." [18:48]
- "Adam doesn't care what the scale of the thing you're shoving into it is." [22:15]

## Concepts Introduced
- [[Linear Mode Connectivity]] — whether loss stays low on the line between two solutions; higher LR raises the barrier
- [[Weight Averaging]] — averaging the weights of two branches; wins only inside one basin
- [[Prediction Ensembling]] — averaging the outputs of two models; always at least as good as the weight average
- [[Exponential Moving Average of Weights]] — evaluation-only EMA that partly mimics LR decay
- [[Learning Rate Transient Timescale]] — an LR change is felt for about $1/(\eta\lambda_{wd})$ updates
- [[Weight Norm Equilibrium]] — the weight norm settles to a level set by LR and weight decay
- [[Implicit Cooldown]] — a larger weight norm lowers the effective LR, like a cooldown
- [[Annealing Area]] — the LR area removed, which sets overshoot after a dip
- [[Learning Rate Rewarm]] — raising the LR again after a dip; instant beats gradual here
- [[Edge of Stability]] — $\eta\lambda_{\max}$ rises to about 2; overshoots at large LR
- [[Progressive Sharpening]] — $\lambda_{\max}$ rises in training, faster in deeper nets
- [[Weight Decay and Sharpness]] — more decay gives more sharpness unless the gains are decayed too
- [[Sharpness Reparameterization]] — rescaling parts of a net changes sharpness, not the function
- [[Top Hessian Subspace Gradient Projection]] — keep or remove the top-k Hessian component of a step
- [[Adam Optimizer]] — second-moment normalization blows up tiny gradients

## Connections to Other Lectures
- **Lectures 08 and 09 (Loss Landscapes, Edge of Stability):** basins and barriers (Q1), the river valley (Q2, Q7), EoS and progressive sharpening (Q5), top eigenspace (Q6, Q7).
- **Lecture 04 (warmup and LR decay) and Lecture 07 (Quiz Review: Optimization 1):** schedules and the weight-decay timescale used in Q2-Q4.
- **Lectures 05 and 06 (Optimization 1):** the norm equilibrium and effective LR behind Q2 and Q6; Adam behind Q7.
- **Lecture 11 (Architecture 1: Signal Propagation in Depth):** normalization and the rescaling symmetry behind Q6.

## Open Questions
- Is $1/(\eta\lambda_{wd})$ a true time constant at other scales, or just an order of magnitude?
- Why does the EoS plateau sit near 4.6 (not 2) at $\eta = 0.2$, $N = 256$, and how much is due to slow overfitting?
- Can a short cooldown before averaging restore mode connectivity at high LR?
- How does rewarming behave in the adaptation setting the instructor promised to revisit?
