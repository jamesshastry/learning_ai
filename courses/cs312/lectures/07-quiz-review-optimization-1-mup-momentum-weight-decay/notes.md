---
type: Lecture Notes
title: "Quiz Review: Optimization 1 (muP, Momentum & Weight Decay)"
course: CS 312 Deep Learning Alchemy
university: Stanford
lecture_id: "07"
video: https://youtube.com/watch?v=hpkd9OYyrXU
slide_url: https://deep-learning-alchemy.github.io/assets/quizzes/hyperparameter_scaling_answer_slides.pdf
tags: [quiz-review, mup, depth-mup, completep, weight-decay, momentum, hyperball, batch-size-scaling, hyperparameter-transfer]
timestamp: 2026-10-08T00:00:00Z
---

# Quiz Review: Optimization 1 (muP, Momentum & Weight Decay)

**Course:** CS 312 Deep Learning Alchemy
**Video:** [YouTube](https://youtube.com/watch?v=hpkd9OYyrXU)
**Slides:** [PDF](https://deep-learning-alchemy.github.io/assets/quizzes/hyperparameter_scaling_answer_slides.pdf)

## TL;DR
Tatsunori Hashimoto walks through the solutions to Quiz 2 (Optimizers 1). Every question is a numerical or ranking prediction that can be answered by reading off an experiment from Assignment 2 or by a short first-principles argument: residual-branch RMS ratios under depth-muP and CompleteP, the LR x WD diagonal, momentum sweeps at small and large batch, almost-muP and hyperball learning-rate transfer, and weight-decay scaling at large batch. Each problem has a "predict the direction" part and a "predict how much it costs" part, and the same rules of thumb answer both.

## Key Takeaways
- **Ratios cancel constant multipliers.** Standard muP, depth-muP and CompleteP only multiply the residual contribution by a power of the block count $r$, so the ratio of RMS between two settings is unchanged for anything entering through the residual stream. CompleteP is the exception: its tiny multiplier lets the embedding dominate, which adds a large constant offset.
- **Depth scaling should match alignment.** Random weights at init give square-root scaling, which depth-muP corrects. Fully aligned (copied) blocks give linear amplification, which CompleteP's $1/r$ corrects. For 1000 shared-parameter blocks (the copy case) CompleteP wins.
- **Track the LR x WD product.** Loss heat maps over (LR, WD) have low-loss diagonals, so the product $\eta\lambda$ is the quantity to hold fixed. Deviating from it costs roughly $0.01\,(\log_2 \text{ratio})^2$ in loss (about 0.007-0.01 per squared doubling).
- **Momentum matters only at large batch.** The momentum sweep is flat at batch 8 (optimum near 0.99) and a sharp cup at batch 256. Removing momentum costs about 0.02 at batch 8 and about 0.25 at batch 256.
- **muP-like methods transfer LR; baselines do not.** Baseline Adam's optimal LR falls like $1/\text{width}$, muP is flat, and almost-muP and hyperball land in between (closer to muP). Transfer penalties are around 0 for muP, 0.01-0.06 for almost-muP, 0.02-0.08 for hyperball, and about 0.12 for baseline Adam.
- **At large batch, scale weight decay, not LR.** The optimal peak LR bends over as batch grows (as the noisy quadratic model predicts) while optimal WD keeps rising. Keeping the original hyperparameters at batch 512 costs about 0.08-0.15.
- **Partial credit rewards the experiment you cite.** Being off by one bin is fine if you point to the relevant assignment experiment and get first-order effects right.

## Detailed Notes

### Framing and Q1a: shared blocks and the RMS ratio [00:00-03:20]
- Hashimoto calls this quiz a bit more advanced than the first, but says many answers can be reasoned through. The answers are illustrated with data from an internal play test of the assignment, which shows what is available to a student who completes it.
- **Setup (Q1a):** In Assignment 2 (section 4.1) the depth-muP experiment used 1000 *different* blocks. The quiz changes this to 1000 *shared-parameter* blocks and asks for the ratio of residual RMS (not the raw RMS) under three prescriptions.
- **Assignment evidence:** Varying depth, depth-muP keeps residual RMS stable, standard muP grows uncontrollably, and the picture is the same after five updates. This gives the impression that depth-muP beats CompleteP.
- **Answer:** Options 2, 2, 1. The ratio is the "large" option for standard muP and depth-muP and the small option for CompleteP. The ranking of raw RMS is the same in all three; only the ratios differ.
- **Rationale:** All three prescriptions scale the residual branch by $c_L$ (a power of $r$). Anything added to the residual stream is multiplied by the same constant, so a before/after ratio cancels it. The slide's table (branch-sum ratio from independent to shared blocks): standard muP ($c_L=1$) about 33 to 1062, roughly 32x; depth-muP ($c_L=r^{-1/2}\approx 0.045$) 0.89 to 38.4, roughly 43x; CompleteP ($c_L=r^{-1}\approx 0.002$) 0.036 to 1.20, roughly 34x. The branch sums behave alike; the difference is in total RMS.
- **Why CompleteP differs:** Its starting multiplier is so small that residual contributions are tiny, so the embeddings entering at the bottom of the stream dominate RMS. That fixed offset breaks the constant-factor ratio. Think of the extreme case of zeroing the residual contribution: RMS would then be only the embedding. Knowing that CompleteP "kills" the residual RMS would have gotten the direction right.

### Q1b: which prescription has the lowest loss after five steps [03:20-04:45]
- **Question:** After five updates, which of the three has the lowest loss? Hashimoto says this one is easier to know because it is a question about alignment.
- **Assignment evidence:** For 1000 independent blocks, depth-muP gave much better fitted validation losses than the others. This is because random init gives $\sqrt{r}$ accumulation, which depth-muP's $r^{-1/2}$ exactly corrects.
- **Answer:** CompleteP. It targets the fully aligned case, which is exactly what copying (sharing) the block 1000 times produces. With perfect correlation, contributions add linearly, so the correct scaling is $1/r$. CompleteP beats both depth-muP and the baseline (zero reference) by a wide margin; a student asked whether the gap was significant was told it was about 0.06, close to the 0.05 threshold.
- The principle: pick the residual multiplier by the correlation structure of the blocks. This recalls the alignment discussion in lecture 06.

### Q2a: ranking configurations on the LR x WD grid [04:45-06:20]
- **Setup:** A sweep over LR and WD with cosine decay to zero (rather than the linear decay used in the assignment). Six configurations A-F are given as (LR, WD) points and must be ranked by loss.
- **Evidence:** The quadratic loss plots in A2 show the diagonal, $\text{LR}\times\text{WD}$ constant, is the low-loss valley, and loss rises moving off it. As Hashimoto puts it: "we're not trying to trick you".
- **Answer:** A, B lowest; E, F similar; C, D highest. The closest full ordering is A B F E D C.

### Q2b: how bad is configuration C? [06:20-07:55]
- **Question:** The optimal loss is 2.83. Predict how much worse configuration C is.
- **Rule of thumb:** Plot loss against the deviation of $\log(\eta\lambda)$ from the optimum. These are roughly quadratics with coefficient about 0.007-0.01:
$$\Delta L \approx 0.007\,\big(\log_2(\eta\lambda/(\eta\lambda)^*)\big)^2.$$
- **Answer:** The rule gives about 0.03 on the slide, which resolves to option 4; the speaker says it "basically bang on predicts option four". The speaker was surprised how close it came, and says any order-of-magnitude estimate would have been good enough.

### Q3: extrapolating the hyperball scaling line [07:55-08:50]
- **Setup:** A scaled-up version of the assignment sweep, extended to larger sizes; asks for a loss or hyperparameter at a larger point.
- **Answer:** Follow the trend line to about 0.008, which falls in exactly one bin.
- **Takeaway:** On the log-log plots hyperball is mostly linear even far out, so extend the line. AdamW has "funky" scaling far out and is not safe to extrapolate. No cleverness is needed here.

### Q4: momentum sweep at two batch sizes [09:03-11:12]
- **Setup:** Momentum sweep (beta values) at batch 8 and batch 256; part (a) ranks three momentum values per batch size, part (b) asks the cost of removing momentum.
- **Shapes:** Batch 8 is nearly flat in momentum, with the optimum pushed to the right, close to 0.99. Batch 256 has a sharp, characteristic cup with steep sides on both sides.
- **Answer (a):** Rankings of option 1 (C B A) and option 4 (B C A) for the two batch sizes. $\beta=1$ is worst in both. At batch 8 the 0.9 vs 0.98 comparison is the only subtle part, and the shape says 0.98 is better; at batch 256 the cup makes B the clear minimizer. Knowing the default momentum helps.
- **Answer (b):** No momentum costs about 0.02 at batch 8 (a nearly flat line) but about 0.25 at batch 256, which the speaker calls catastrophic. Options 2 and 4. Off-by-one is reasonable on the small case; the large case should be recognized as degenerate. This is the "momentum helps at large batch" result from lecture 05.

### Q5: almost-muP and the readout [11:12-14:25]
- **Idea:** "Almost muP" is muP with a baseline-style readout. The question is what the readout contributes.
- **Part a:** Ratio of the optimal LR at width 1024 vs 512. From A2: baseline optimal LR slopes about $-1$ in width, muP is flat. Almost-muP lies in between, and because the readout is a small part of the network it is much closer to muP. So the ratio is near 1, not the baseline's 1/2. Items 2 or 3 would be defensible.
- **Part b:** Penalty for transferring the peak LR from the smaller width. The A2 table shows muP transfers directly with near-zero penalty, so almost-muP has a very small one. The measured value is a bit above zero because the comparison is against a minimizer that was not truly optimal, putting it in option 3 (about 0.01-0.06) rather than option 4.

### Q6: hyperball learning-rate scaling [14:25-17:10]
- **Setup:** Width sweep with the hyperball optimizer under standard parameterization; predict the exponent of optimal LR vs width, then the transfer penalty.
- **Part a:** From A2, baseline LR decays like $1/n$ while muP is constant, and measured alignment is about 0.75, nearer the fully aligned muP regime than the $\sqrt{n}$ regime. Mentally, hyperball normalizes the update and rescales it to $\lVert W\rVert_F$, giving a step size of about $1/\sqrt{n}$ where Adam needed $1/n$. The gap is therefore about $n^{-1/2}$. Seeded runs give exponents of roughly $-0.38$ to $-0.55$, inside the bin $[-0.75,-0.25]$. Simply guessing "hyperball stabilizes, so halfway between" also lands there.
- **Part b:** Penalty is a bit larger than for muP, but below Adam's 0.12. Answer is the middle bin $[0.02, 0.08)$. The speaker admits this was harder to guess and that you "just have to know the scales".

### Q7: large-batch recipes (batch 512) [17:10-20:15]
- **Setup:** Batch 512 gives far fewer updates. Several recipes (scale LR, scale WD, keep both, and so on) are offered; pick the best. This was the speaker's favorite question.
- **Evidence:** In A2, the optimal peak LR vs batch size follows a scaling law that bends: LR cannot be raised indefinitely, which the noisy quadratic model also predicts. Optimal WD keeps increasing with batch size.
- **Answer (a):** Option D, keep the best LR x WD-ratio structure but scale up weight decay. WD scaling is the "right" move for large batch.
- **Part b:** What if you keep the original hyperparameters at batch 512? This is deeply suboptimal, so the loss is much worse, though the 0.15 option is too pessimistic (the speaker calls it "way worse"). Two checks: (1) naive linear LR scaling with batch costs about 0.13, a comparable failure; (2) the product $\eta\lambda$ is $2^3$ off, so $\log_2(8)^2\times 0.01\approx 0.08$, which lands in the middle of the correct interval. The measured value is in that range. The same quadratic-in-log-product rule works again.

## Notable Quotes
- "I do think this quiz was maybe a little bit more advanced than the first one... you can reason through quite a few of the answers." [00:00]
- "If you get square root scaling, well, depth muP is exactly correcting for that square root scaling." [03:58]
- "This is a pretty straightforward question. We're not trying to trick you." [05:48]
- "This is a surprisingly robust rule of thumb for whatever reason in this quiz." [20:02]
- "If you get the first order terms right, you should feel pretty good about yourself." [13:18]

## Concepts Introduced
- [[Maximal Update Parametrization]] — width-stable parameterization whose optimal LR is flat in width
- [[Depth-Wise Maximal Update Parametrization]] — scales residual branches by $r^{-1/2}$ to match random-sign accumulation
- [[CompleteP]] — scales residual branches by $1/r$ for fully aligned blocks
- [[Residual Branch RMS Ratio]] — before/after RMS ratio that cancels constant residual multipliers
- [[Weight-Activation Alignment]] — correlation among contributions, deciding sqrt vs linear scaling
- [[Weight Decay]] — decoupled shrinkage whose product with LR is the key quantity
- [[Learning Rate Weight Decay Product]] — the diagonal $\eta\lambda$ that should be held constant
- [[Log-Quadratic Hyperparameter Penalty]] — loss penalty of about $0.01(\log_2\text{ratio})^2$ for off-optimal products
- [[Momentum]] — matters little at small batch, a lot at large batch
- [[Hyperball Optimizer]] — normalized update rescaled to the weight Frobenius norm
- [[Learning Rate Transfer]] — reusing the peak LR across width; the transfer penalty measures the cost
- [[Almost muP]] — muP with a baseline readout, which still transfers well
- [[Large-Batch Hyperparameter Scaling]] — scale weight decay rather than LR at large batch

## Connections to Other Lectures
- **Lecture 04 (Quiz Review: Basics):** Same format and the same habit of reading answers off assignment plots.
- **Lecture 05 (Optimization 1: Noisy Quadratic Model, Momentum & Weight Decay):** Source of the momentum-vs-batch and LR-bending-at-large-batch reasoning (Q4, Q7).
- **Lecture 06 (Optimization 1: muP & Muon):** Source of muP, depth-muP, CompleteP, alignment and the normalized-update picture of hyperball (Q1, Q5, Q6).
- **Lecture 10 (Quiz Review: Optimization 2):** Next quiz in the same format.
- Compare muP and optimizer material in cs336 if present under courses/.

## Open Questions
- Why is the quadratic coefficient (about 0.01 per squared doubling) so stable across the LR x WD, batch and width cases?
- How does CompleteP behave for real, unshared blocks, where alignment is partial rather than total?
- Why does AdamW scale irregularly far out while hyperball stays linear?
- Where does the WD-scaling advantage at large batch stop, given that LR tapers off?
