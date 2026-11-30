---
type: Lecture Notes
title: "Quiz Review: Architecture 2 (Capacity)"
course: CS 312 Deep Learning Alchemy
university: Stanford
lecture_id: "15"
slide_url: https://deep-learning-alchemy.github.io/assets/quizzes/capacity_answer_slides.pdf
tags: [quiz-review, capacity, depth-vs-width, looped-models, softmax-bottleneck, mixture-of-experts, routing, load-balancing]
timestamp: 2026-11-10T00:00:00Z
---

# Quiz Review: Architecture 2 (Capacity)

**Course:** CS 312 Deep Learning Alchemy
**Slides:** [PDF](https://deep-learning-alchemy.github.io/assets/quizzes/capacity_answer_slides.pdf)

*Notes generated from slides only; no lecture recording was available.*

## TL;DR
Quiz 5 tests how well you can predict the outcome of capacity-related architecture choices at a matched budget of parameters, FLOPs or inference passes. There are six problems: depth versus width, looped (weight-shared) models, the softmax rank bottleneck, MoE router comparisons, router balance and entropy statistics, and a combined MoE plus looping trade-off. The answers rest on the assignment's own plots, mostly validation NLL for a roughly 34.6M-parameter d8/W512 baseline trained on 614.4M tokens. Each answer reduces to a rule of thumb: go deeper rather than wider, expect no extrapolation past trained loop counts, and match a fix to the bottleneck it targets.

## Key Takeaways
- **Aspect ratio has a sweet spot, and too wide is the worse failure.** At about 34M parameters, super wide (D=1, W=1280) reaches NLL 3.43 and super narrow (D=62, W=192) reaches 3.02, against 2.93 for the normal d8/W512. For a fixed parameter count, deeper is preferable to wider.
- **Looped models do not extrapolate in loop count.** Run for more passes than it was trained with, a looped model stays flat or gets slightly worse. This is the same failure as length generalization in transformers and unseen effort levels in reasoning models.
- **Looping is a representation limit that dense training can mostly repair.** Cloning the shared block into untied copies halfway through training lands much closer to dense (2.98) than to loop (3.05).
- **Interventions only help the bottleneck they address.** MoS-4 helps only at rank 64, where the softmax bottleneck bites. CPLM helps at every rank, so it has benefits beyond rank. Sigsoftmax does nothing because a nonlinearity does not remove the bottleneck.
- **Routing matters less than you would expect, but balancing matters.** Learned and frozen routers tie, random routing loses to dense, and a plain learned router has poorly balanced experts. A tuned auxiliary balancing loss gave the best NLL.
- **Router statistics follow layer depth.** Later layers route with lower entropy (more confidence), and unbalanced load has no clean layer pattern.
- **MoE and looping compose additively, and looping loses.** About 0.02 NLL regret per loop against about 0.02 NLL gain per doubling of experts means dense wins under matched unique parameters and inference.

## Detailed Notes

### Problem 1: Depth vs Width [slides 2-4]
**Setup.** Seven models share roughly 34-36M parameters but differ in shape (D = depth, W = width, W/D = aspect ratio): super wide (D1, W1280), 8x normal ratio (D2, W960), 2x (D5, W640), normal (D8, W512, W/D=64), 1/2x (D13, W416), 1/8x (D34, W256) and super narrow (D62, W192). Peak LR is 0.003. The quiz compares four pairs: super narrow vs super wide, 1/2x vs 2x, 1/8x vs 8x, and super narrow vs normal.

**Answer.** Narrow < fat in loss (narrow wins), 2x = 1/2x (a tie), 8x > 1/8x in loss (the deep 1/8x model wins), and super narrow > normal in loss (normal wins).

**Numbers (final validation NLL).** Super wide 3.4325, 8x 3.0771, 2x 2.9526, normal 2.9318, 1/2x 2.9473, 1/8x 2.9587, super narrow 3.0173. The loss is U-shaped around the normal ratio, but the wide side is much steeper. The first two comparisons are separated by about 0.4 NLL and 0.12 NLL, while the near-optimal region (2x to 1/8x) varies by under 0.03.

**Principle.** The assignment found larger regret from going too wide after a certain point. At fixed parameters it is better to err toward depth. The scaling plot (validation loss vs total parameters, 1M to 1000M, best LR at each shape) shows curves for W/D = 16 to 256 collapsing onto one trend, with the wide-ratio runs peeling away only at large size. Taught in lecture 14 (expressivity), with the depth-stability background from lectures 11 and 12.

### Problem 2(a): Looping under extra inference [slides 5-7]
**Setup.** A looped model reuses one shared block R times. Models trained with R = 2, 3 and 6 passes are evaluated at different pass counts, plotted as evaluation passes / training passes on the x-axis. Four candidate plots (A to D) show NLL falling then flattening, falling then continuing to fall, flat everywhere, or falling then rising sharply.

**Answer: Option A.** NLL drops steeply as passes approach the trained count (about 3.46 at 0.2x for R=6, to about 3.02 at 1x). Beyond 1x it is flat, or slightly worse (R=2 goes 2.95 to 2.99 at 2x). There is no gain from extra loops and no collapse either.

**Principle.** Without explicit training, models do not generalize beyond the loop count they saw. This matches transformers that fail to length-generalize beyond training context, and reasoning models that fail to generalize to unseen effort levels. Compute at test time only helps if the model was trained to use it.

### Problem 2(b): Growing a looped model into a dense one [slides 8-10]
**Setup.** Three plans use the plain six-pass model with peak LR 0.003, the same token budget and Adam reset halfway. Loop keeps the shared block throughout, Grow clones the shared block into six independent copies at the midpoint, and Dense trains standard d8 throughout. All run eight layers of compute. With $L_\text{dense} < L_\text{loop}$ and $M = (L_\text{dense}+L_\text{loop})/2$, where does $L_\text{grow}$ fall?

**Answer: Option C**, $L_\text{dense} \le L_\text{grow} < M$, closer to dense. Final NLL: dense 2.9333, grow 2.9805, loop 3.0538, so grow recovers about 65% of the 0.12 gap. Training histories show a brief bump at the growth step, then grow tracks below loop.

**Principle.** Looping starts off much worse, but dense training lets the model recover most of what looping lost. The loss is mostly a representation constraint, and it can be overcome with enough dense training. Growth does not beat training dense from the start (that is Option D).

### Problem 3(a): Rank bottleneck interventions [slides 11-18]
**Setup.** Take the super wide D1/W1280 model. Compare a full-rank vocabulary head (r = 1280) with a head bottlenecked to rank 64. For Sigsoftmax, MoS-4 and CPLM, compare validation loss to the same-rank Softmax baseline (gaps under 0.02 NLL count as equal). Peak LR is 0.003.

**Answer.** MoS-4 helps only at rank 64. CPLM helps at both ranks. Sigsoftmax is equal everywhere. Approximate NLL at rank 64 / 1280: Softmax 3.66 / 3.43, Sigsoftmax about the same, MoS-4 3.55 / 3.44, CPLM 3.40 / 3.24.

**Reasoning, four points from the assignment plots.**
1. A width of 1280 should not suffer a rank bottleneck, so fixes aimed at rank have nothing to fix there.
2. Sigsoftmax has no effect: adding a nonlinearity does not remove the softmax bottleneck from the model.
3. MoS-4 helps most at small ranks. It acts as an effective rank multiplier, so it is unimportant without a strong rank bottleneck.
4. CPLM helps at all ranks. It does alleviate rank bottleneck, but it seems to have benefits beyond that.

**General strategy.** Use whether an algorithm helps at a given operating point to infer which problem it was alleviating.

### Problem 3(b): MoS-4's effective rank [slides 19-21]
**Question.** Which Softmax rank does MoS-4 at rank 64 match?

**Answer: about 2x rank (rank 128).** The Softmax baseline NLLs are 3.6619 (rank 64), 3.5658 (128), 3.5080 (256) and 3.4800 (512). MoS-4 at rank 64 scores 3.5514, closest to rank 128. Four mixture components make the effective dimension 4x larger, but the sweep over ranks shows a roughly 2x multiplier (arrows from MoS at 32 to Softmax near 64, 64 to 128, 128 to 256).

### Problem 4(a): Router loss comparison [slides 22-25]
**Setup.** Four packages at peak LR 0.003: A random top-1 (independent uniform routing per token, unit combine weight), B frozen top-1 (a fixed random router matrix, with the backbone and experts trained), C learned top-1 with no balancing loss, D dense d8.

**Answer: B = C < D < A in loss.** NLL: A 3.0818, B 2.8917, C 2.8916, D 2.9318.

**Reasoning.** Random routing cannot specialize experts to inputs, so with four experts each receives a fourth of the gradient and the model does worse than dense. Learned routing beats dense. The surprise is that learned and frozen routing tie; Fan et al. 2024 saw the same (layer-wise frozen 10.60 vs learned 10.67 sequence perplexity, random 11.69). Frozen routing resembles Hash layers (Roller 2021), though the frozen router still depends on the data. The intuition is that even with a frozen router, the model can adapt its embeddings to match the router.

### Problem 4(b): Picking the best router [slides 26-29]
**Setup.** Four recipes on a common LR grid: A cloned expert initialization, B auxiliary load balancing ($\lambda=.01$), C quantile load balancing, D remove the probability combine weight (use weight 1).

**Answer: auxiliary balancing wins.** Best NLL after LR tuning: B 2.8690 (at LR 0.009), C 2.8940 (0.006), A 2.9140 (0.003), D 2.9456 (0.0045). The LR sweep shows B improving steadily up to 0.009, C flatter, A erratic with a spike at 0.006, and D worst across the sweep.

**Reasoning.** Quantile balancing enforces load balance more aggressively than aux loss and is more stable. Aux loss is stable enough at this scale, so it is preferred. Larger scales may choose the safer option at a loss cost (the slides cite Marin using quantile balancing).

### Problem 5(a): Plain router load balance [slides 30-33]
**Question.** Which of four layer-wise expert-load CV curves (coefficient of variation across experts, layers 1 to 8) matches the plain learned top-1 router at LR 0.006?

**Answer: Option C**, a jagged curve (CV 1.73, 0.15, 0.71, 1.60, 1.28, 1.64, 0.82, 1.73). Option D, a flat low-CV curve, is ruled out. In the metrics table the plain router has mean CV 1.209 and max CV 1.732, against about 0.12 and 0.16 for auxiliary and 0.10 and 0.16 for quantile balancing. Entropy / log 4 is 0.534 and mean max-probability 0.717 for the plain router.

**Principle.** There is no particular layer pattern. The imbalance is mostly a failure to optimize for router balance, since no loss asks for it.

### Problem 5(b): Plain router entropy [slides 34-36]
**Question.** Which layer-wise entropy curve (negative confidence) matches the plain router?

**Answer: Option D**, normalized entropy of 0.62, 0.76, 0.66, 0.81, 0.56, 0.35, 0.40, 0.13, falling in later layers.

**Reasoning.** Later layers have better embeddings and so more information to route confidently, while earlier layers have a harder time specializing experts. Lower entropy in later layers holds across the other recipes too (aux, quantile, cloned), apart from the unit-combine run, which stays near 1.0 (entropy / log 4).

### Problem 6: MoE + Looping under matched inference and unique parameters [slides 37-41]
**Setup.** Four packages share an 8-layer compute budget and trade passes against experts: A 6 passes, 1 core block, 6 experts (29.37M unique params); B 3 passes, 2 blocks, 3 experts (30.42M); C 2 passes, 3 blocks, 2 experts (31.47M); D 1 pass, 6 blocks, 1 expert (dense, 34.61M).

**Answer: dense (D) does best**, in the LR sweep at every learning rate. At LR 0.003 the NLLs run D < C < B < A (about 2.93, 2.96, 2.98, 2.98), with D flattest across LR.

**Reasoning.** Estimate MoE benefit and looping regret separately, then compose.
- Looping regret is about 0.02 NLL per loop, from penalties of about 0.04 (R=2), 0.07 (R=3) and 0.13 (R=6) versus a unique d8.
- A plain learned MoE with 4 experts gives about a 0.04 gain over dense (2.8916 vs 2.9318), so roughly 0.02 per doubling of experts. This is established more rigorously by Tian et al. 2025.
- Composing the two, loops hurt more than the MoE helps.

**Caveat.** Part of this is a consequence of the course recipes. Better looping and better MoE recipes would shrink the gap, and could flip the trend.

## Concepts Introduced
- [[Depth-Width Tradeoff]] — at fixed parameters the loss is U-shaped in aspect ratio, and going too wide costs more than going too deep
- [[Looped Transformer]] — a model that applies one weight-shared block several times to get depth without unique parameters
- [[Loop Extrapolation]] — evaluating a looped model with more passes than it was trained with gives no gain
- [[Model Growth]] — cloning a shared block into independent copies mid-training to recover dense quality
- [[Softmax Rank Bottleneck]] — a narrow vocabulary head limits the rank of the output logits, hurting loss at low rank
- [[Mixture of Softmaxes]] — MoS, a vocabulary head that mixes several softmaxes; MoS-4 behaves like a 2x rank multiplier
- [[Sigsoftmax]] — a nonlinear softmax variant that leaves the rank bottleneck untouched
- [[CPLM]] — a vocabulary-head method that improved loss at both rank 64 and full rank, so it has benefits beyond rank
- [[Mixture of Experts]] — top-1 routed experts that buy about 0.02 NLL per doubling of experts at near-equal active FLOPs
- [[Frozen and Random Routing]] — a frozen router matches a learned one, while random routing loses to dense
- [[Load Balancing Loss]] — the auxiliary loss (here $\lambda=.01$) that keeps expert load even
- [[Quantile Load Balancing]] — a stricter, more stable balancing scheme than the auxiliary loss
- [[Router Entropy and Load CV]] — diagnostics for routing confidence and expert-load imbalance, tracked per layer

## Connections to Other Lectures
- **Lecture 14 (Architecture 2: Expressivity):** supplies the depth, width, looping, rank-bottleneck and MoE material this quiz tests.
- **Lectures 11-13 (Architecture 1):** the stability background for training deep or looped stacks, and the previous quiz (13).
- **Lecture 3 (Basics):** the LR sweeps and matched-budget comparisons used throughout.
- **Lecture 18 (Quiz Review: Generalization):** the next quiz in this series; the Generalization assignment follows this one.
- **Other courses:** cs336 and cme295, if present in the repo, cover MoE and transformer architecture.

## Open Questions
- Is the preference for aux loss over quantile balancing stable at larger scale, where stability starts to matter more?
- Would better looping recipes (for example, explicit training over several loop counts) close the 0.02-per-loop regret, or only shrink it?
- Why does a frozen router match a learned one: embedding adaptation, or because routing barely matters at this scale?
- What gives CPLM its gain beyond rank, given that it helps at full rank too?
