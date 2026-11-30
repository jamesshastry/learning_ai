---
type: Lecture Notes
title: "Quiz Review: Optimization 2"
course: CS 312 Deep Learning Alchemy
university: Stanford
lecture_id: "10"
slide_url: https://deep-learning-alchemy.github.io/assets/quizzes/optimization2_answer_slides.pdf
tags: [quiz-review, mode-connectivity, weight-averaging, lr-schedules, ema, edge-of-stability, sharpness, weight-decay, adam]
timestamp: 2026-10-20T00:00:00Z
---

# Quiz Review: Optimization 2

**Course:** CS 312 Deep Learning Alchemy
**Slides:** [PDF](https://deep-learning-alchemy.github.io/assets/quizzes/optimization2_answer_slides.pdf)

*Notes generated from slides only; no lecture recording was available.*

## TL;DR
Answer slides for Quiz 3 (Optimization 2). Each problem is a small variation on an Assignment 3 experiment (mode connectivity, LR schedules, EMA, edge of stability, weight decay and sharpness, Hessian subspaces). The slides show how to predict the outcome from the assignment data plus a rule of thumb: the weight-decay timescale $1/(\eta\,\lambda_{wd})$ governs LR transients, annealing area drives overshoot, large steps overshoot the $2/\eta$ edge, and normalized or adaptive optimizers blow up when gradients are tiny.

## Key Takeaways
- **Mode connectivity depends on LR and branch length.** Raising the LR from .003 to .01 moves long-branch forks out of a shared basin, so averaging weights stops beating the best endpoint. Ensembles (averaging predictions) are always at least as good as the average loss.
- **LR changes leave a transient lasting about $1/(\eta\,\lambda_{wd})\approx 3{,}333$ updates.** With $\eta=.003$ and weight decay .1, the weight norm needs this long to re-equilibrate. This explains the ahead-then-behind pattern after fixing a too-high LR, and why late LR fixes are worst.
- **High LR plus high weight norm acts like cooling early.** A too-high peak LR inflates weight norms, so the effective LR is lower and the run appears to anneal early. Dropping the LR gives a quick win, which the correctly tuned run later recovers via weight-decay-driven annealing.
- **EMA is a poor substitute for decay.** At constant LR, EMA of the weights closes about 73% of the gap to linear decay, but a still-too-high LR stays bad, so the lowest peak LR wins. EMA only starts to hurt very late in a decay-to-zero schedule.
- **Annealing area controls overshoot; the transient controls trough depth.** Deep-short and shallow-long LR dips with equal area give similar overshoot but different troughs. When undertrained, gradual rewarms waste useful high-LR steps.
- **Sharpness overshoots the $2/\eta$ edge, and depth speeds arrival.** Large $\eta$ gives $\eta\lambda_{\max}$ well above 2, and deeper nets reach the edge sooner.
- **Weight decay raises sharpness; $\eta\lambda_{wd}$ does not control it.** Decay shrinks matrices while RMSNorm gains compensate. Decaying the gains too removes this compensation. Feeding Adam only a tiny top-Hessian-subspace gradient blows up the loss.

## Detailed Notes

### Q1a: Average, ensemble, or neither at a higher LR [slides 2–5]
**Setup.** The A3 fork grid: train a shared prefix of $x$ updates (seed 42), then two branches of $y$ updates with different data orders. Compare Best (better endpoint), Ens (0.5/0.5 prediction ensemble) and Avg (0.5/0.5 weight average). At constant LR .003 the three cells were (i) $x{=}100,y{=}50$: Avg = Ens < Best, (ii) $x{=}100,y{=}250$: Ens < Avg < Best, (iii) $x{=}250,y{=}250$: Ens < Avg < Best. The question repeats the whole sweep at LR .01 (same warmup, seed, orders).

**Prediction asked.** The ordering of Avg, Ens and Best in each cell, with losses within .01 counted as equal.

**Answer: (2, 4, 3).**
- (i) Option 2 (Avg = Ens < Best): training is short, so behavior matches LR .003.
- (ii) Option 4 (Ens < Best < Avg): Best and Avg flip. At high LR with a longer branch, the endpoints are no longer in the same basin, so the weight average lands on a barrier.
- (iii) Option 3 (Ens < Avg < Best): a long shared prefix keeps the branches in one basin, same as LR .003.

**Principles.** From the A3 grid: ensemble is always at least as good as the loss average (by convexity of the loss in the predictions). For a short prefix, the average is worse than the best endpoint. The bar charts show Avg minus Best flipping positive (about +.05) only for cell (ii) at LR .01, while Avg minus Ens grows to about .15. Literature support is Altintas et al., "Disentangling Linear Mode Connectivity" (arXiv 2312.09832), where higher LR (Adam, no warmup) gives a larger error barrier (2.92% train for ADAM with higher LR versus 0.00 for lower LR; warmup brings it to 0.17).

### Q1b: How much shared training is enough? [slides 6–7]
**Setup.** The full default recipe (peak LR .003, linear decay to zero, 9,375 updates, data seed 1). Fork from the checkpoint at $x\in\{0,100,250,1000,4000\}$ with data seed 2, finishing at validation loss about 2.93. Define $D(x)=L(\mathrm{Avg})-\min(L_1,L_2)$ and pick the sketch of $D$ against $x$ (log axis, symlog $D$).

**Answer: option 2 (falls steadily).**
- Not a cliff: even the largest fork point (4,000) is a fraction of the 9k-step run, so branches have diverged a lot.
- Not below zero: with linear decay to zero there is no big win from averaging, so $D$ stays at or above about 0 (the measured curve reaches only slightly below zero at $x=4000$).
- The measured $D$ falls continuously from roughly 2 at $x=0$ through about .3 at 250 to under .01 near 1000-4000, which leaves option 2.

### Q2a: Too-high start, fixed before the cooldown [slides 8–10]
**Setup.** A WSD run (wsd0.2: constant then a final 20% linear decay) is launched at peak LR .012, 4x too high, then set to .003 at update 3,750. Compare its loss with the correct run at update 5,000 and at the end, labeling each ahead, level (within .005) or behind.

**Answer: option 3 (ahead at 5,000, behind at the end).**
- The fixed run is worse right after the switch (LR too high, norm too high).
- The LR drop gives a strong annealing effect and a win of about .02 near 5,000.
- Once weight decay catches up in the correct run, that run's equilibrium annealing is better, so the fixed run falls behind by about .035 at the end.

**Rule of thumb.** An LR change leaves a transient that decays on the weight-decay timescale, $1/(\eta\,\lambda_{wd}) = 1/(.003\cdot .1)\approx 3{,}333$ updates (A3's dip-and-rewarm experiments showed this).

**Weight-norm evidence.** RMS of the layer-3 MLP matrix is .111 (correct) vs .228 (fixed run, 2x) at the fix (3,750), and .118 vs .144 (1.22x) at cooldown start (7,500). A larger norm means a lower effective LR, "cooling down early". Konsson et al. (arXiv 2305.17212) give the equilibrium norm $\|\omega\|\approx\sqrt{\eta C/(2\lambda)}$ for $\lambda\eta\ll 2$ (here $C$ and $\lambda$ are that paper's constants).

### Q2b: Too-low start, fixed early or late [slides 11–12]
**Setup.** The wsd0.2 run is launched at .00075, 4x too low, then raised to .003 at 20%, 40% or 60% of training, or left alone.

**Answer: 20% < 40% < left alone < 60%** (final losses 2.939, 2.953, 2.964, 2.976).
- Both a high LR (for progress) and a low LR (for annealing) are needed.
- Raising the LR late is worse than never fixing, because the weight norm needs about 3k steps to adapt to the new LR and the run has no time to re-anneal before the cooldown.

### Q3a: Best peak LR with constant LR plus EMA [slides 13–16]
**Setup.** Evaluation-only EMA of weights (decay .999, window about 1,000 updates). At constant LR .003 the final loss is 3.099 raw and 2.973 with EMA. Now run constant LR at .0015 and .006 with the same EMA and rank $L_{.0015}, L_{.003}, L_{.006}$.

**Answer: option 1 ($L_{.0015}<L_{.003}<L_{.006}$);** EMA losses are 2.961, 2.973 and 3.029.
- At constant LR the LR is too high, so EMA helps but does not bring the optimum LR down far enough. The lowest peak LR still wins, and the raw losses are much higher than the EMA ones.
- A3 reminder: constant-LR EMA closes about 73% of the gap to linear decay. With decay to zero, EMA only slightly hurts at the very end.
- Literature: Hägele et al., "Scaling Laws and Compute-Optimal Training Beyond Fixed Training Durations", show SWA of a constant or cosine LR strongly boosts the loss and mimics decayed LRs, but a gap to a real cooldown remains.

### Q3b: When does EMA stop helping? [slides 17–18]
**Setup.** wsd0.5: constant .003, then linear decay to zero over the last 50% (from update 4,688). $\Delta(t)$ is EMA loss minus raw loss. When does $\Delta$ become positive for good?

**Answer: option 3 (late in the cooldown).** The EMA gain peaks near the start of the cooldown (about -.09), and $\Delta$ crosses zero only around update 9,000 (LR about .075x peak). Decay does most of the work and the EMA becomes redundant, which matches the general A2 results: decay is generally more effective than EMA.

### Q4a: Same LR area, different dip shape [slides 19–21]
**Setup.** The starter dip multiplies the wsd0.2 LR by a factor falling linearly from 1 to a floor of .1 at 45% of training (dip spans 40-50%), then back. A shallow, long dip (35-55%, floor .55) removes the same LR area (about 422 updates' worth of peak LR). Which regret curves match?

**Answer: option 2 (smaller trough, about the same overshoot).**
- Deep and shallow dips have the same area. In A2, area was the key to overshoot after the dip (the post-dip regret plateau looks alike for both).
- The trough depth (-.12 versus -.07) is controlled by the transient, not by the area.
- Literature: Tissue et al., "Scaling Law with Learning Rate Annealing" (arXiv 2408.11029), model $L(s)=L_0+A\,S_1^{-\alpha}-C\,S_2$ with forward area $S_1=\sum_i\eta_i$ and annealing area $S_2=\sum_i\sum_{k\le i}(\eta_{k-1}-\eta_k)\lambda^{i-k}$ (momentum $\lambda$ about .99-.999).

### Q4b: Instant or gradual rewarm [slides 22–23]
**Setup.** Run A cools linearly to zero between 30% and 40%, then jumps back to .003. Run B cools the same way, then re-warms linearly from 0 to .003 across 40-60%. Which interval contains $L_A-L_B$?

**Answer: option 1 ($L_A-L_B\approx-.010$, so below -.005).** Gradual rewarm costs more because it loses useful high-LR steps, and the model is undertrained and wants to spend time at high LR. Final regrets are +.004 for A and +.015 for B.

### Q5a: How far above 2 at a large step size? [slides 24–27]
**Setup.** The A3 full-batch GD experiment ($N{=}32$, $\eta{=}.01$) first gets $\eta\lambda_{\max}>2$ at update 375. Now $N=256$, $\eta=0.2$. From update 100 on, while the training loss is above 1, which interval holds the median $\eta\lambda_{\max}$?

**Answer: option 3 ($[3,6)$);** the edge sits near 4.6, not 2.
- A3 curves are EoS-like but not exact: LR sets the target and the plateau and tends to overshoot the EoS prediction. Sample size and LR affect when the edge is reached and how long the run stays on the plateau. Eventually the run falls off the edge.
- Larger $N$ means the run does not fall off the edge. Cohen et al., "Gradient Descent on Neural Networks Typically Occurs at the Edge of Stability", show cross-entropy losses deviating from the precise edge, consistent with this.

### Q5b: Depth and progressive sharpening [slides 28–29]
**Setup.** Clean case at depth 4, 8 (standard) and 16. Rank $t_L$, the first update at which $\eta\lambda_{\max}>2$.

**Answer: option 3 ($t_{16}<t_8<t_4$).** Crossing times are 225, 375 and 575 updates. Deeper networks reach the edge sooner, partly because they train faster too. The EoS paper's appendix finds progressive sharpening is stronger for narrower nets, deeper nets and larger datasets (measured with gradient flow).

### Q6a: Decaying every tensor [slides 30–32]
**Setup.** From A3 Problem 4(b), weight decay at 0, .1 and .3 gives final $\lambda_{\max}$ of 2.55 (top eigenvector: RMSNorm gains 70%, head 24%), 5.95 (LM head) and 14.9 (LM head 94%). The default mask decays hidden and readout matrices (including the LM head) but not the embedding or RMSNorm gains. Now weight decay .1 goes on every tensor. Which interval holds the ratio of the run's final $\lambda_{\max}$ to the default's?

**Answer: option 1 (ratio below .8; measured .67-.72).** More decay means more sharpness because decay shrinks the matrices while RMSNorm gains compensate. If the gains are decayed too, renormalization is no longer free, so the matrices can no longer be scaled down without cost and sharpness goes back down.

### Q6b: Trading LR for weight decay [slides 33–34]
**Setup.** The default mask with $(\eta,w)$ = (.001,.3), (.003,.1), (.01,.03), all at $\eta w = 3\times10^{-4}$. Rank final $\lambda_{\max}$.

**Answer: option 2 ($\lambda_S>\lambda_{def}>\lambda_T$);** measured 11.5, 6.0 and 3.0.
- $\eta w$ is a useful optimization variable (it sets the norm timescale), but it does not control sharpness. At fixed product, higher weight decay still gives higher sharpness.

### Q7: Adam fed only the top Hessian subspace [slides 35–37]
**Setup.** From A3, with SGDM from the 100M-token checkpoint, removing each update's component in the top-10 Hessian eigenspace costs nothing over 300 steps, while keeping only that component makes no progress. Now the experiment runs on the AdamW checkpoint: the minibatch gradient is replaced by its top-10 component before AdamW sees it, for 300 steps (eigenvectors refreshed every 25 steps, moments carried over). What happens to the validation loss?

**Answer: option 4 (loss rises by .3 or more; observed 3.32 to 6.86, +3.5).** The full gradient keeps the loss near 3.3.
- Adam's second-moment estimate carries over from the large full gradients, but the top-subspace gradient is very small. Small gradient norm combined with the normalization causes a blowup (the second moment decays and the effective step grows).

## Concepts Introduced
- [[Linear Mode Connectivity]] — whether the loss stays low along the line between two solutions, which sets whether weight averaging works
- [[Weight Averaging]] — averaging the weights of two branches (or checkpoints), which wins only when they share a basin
- [[Exponential Moving Average of Weights]] — evaluation-only EMA that mimics LR decay at constant LR
- [[Learning Rate Transient Timescale]] — an LR change relaxes over about $1/(\eta\lambda_{wd})$ updates
- [[Weight Norm Equilibrium]] — weight norm settles to about $\sqrt{\eta C/2\lambda}$, setting the effective LR
- [[Annealing Area]] — the area removed from the LR curve, which drives overshoot after a dip
- [[Learning Rate Rewarm]] — raising the LR again after a dip, with instant or gradual variants
- [[Edge of Stability]] — $\eta\lambda_{\max}$ rising to and hovering around 2 (overshooting at large steps)
- [[Progressive Sharpening]] — $\lambda_{\max}$ rising during training, faster in deeper nets
- [[Weight Decay and Sharpness]] — more decay gives higher $\lambda_{\max}$ unless the norm gains are decayed too
- [[Top Hessian Subspace Gradient Projection]] — keep or remove the update component in the top-k Hessian eigenspace
- [[Adam Optimizer]] — second-moment normalization blows up when fed tiny gradients

## Connections to Other Lectures
- **Lectures 08 and 09 (Loss Landscapes, Edge of Stability):** Q1 (basins, barriers), Q5 (EoS, progressive sharpening), Q6 and Q7 (top eigenspace).
- **Lecture 04 (Basics: warmup and LR decay) and Lecture 07 (Quiz Review: Optimization 1):** schedules and the weight-decay timescale used in Q2-Q4.
- **Lectures 05 and 06 (Optimization 1: weight decay, momentum, Adam-type updates):** the norm equilibrium behind Q2 and Q6, the optimizer behavior behind Q7.
- **Lecture 11 (Architecture 1: Signal Propagation in Depth):** normalization and the rescaling symmetries behind Q6.

## Open Questions
- Is the $1/(\eta\lambda_{wd})$ rule a transient time constant or just a rough order of magnitude at other scales?
- Why does the EoS plateau sit near 4.6 (not 2) at $\eta=.2$ with $N=256$, and how does this depend on loss and batch noise?
- Can mode connectivity at high LR be restored with a short cooldown before averaging?
- How should EMA decay and window be set to partly replace an LR decay?
