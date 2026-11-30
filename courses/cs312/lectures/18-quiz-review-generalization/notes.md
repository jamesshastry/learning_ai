---
type: Lecture Notes
title: "Quiz Review: Generalization"
course: CS 312 Deep Learning Alchemy
university: Stanford
lecture_id: "18"
slide_url: https://deep-learning-alchemy.github.io/assets/quizzes/generalization_answer_slides.pdf
tags: [quiz-review, generalization, regularization, fine-tuning, lr-schedules, ema, sharpness, mixture-of-experts, data-constrained]
timestamp: 2026-11-19T00:00:00Z
---

# Quiz Review: Generalization

**Course:** CS 312 Deep Learning Alchemy
**Slides:** [PDF](https://deep-learning-alchemy.github.io/assets/quizzes/generalization_answer_slides.pdf)

*Notes generated from slides only; no lecture recording was available.*

## TL;DR
Answer slides for Quiz 6, which covers the generalization unit (lectures 16-17) in the data-constrained "DNA" setting from the assignment. Seven problems cover MoE expert count, attention residuals, dropout/ensembling/stochastic depth, fine-tuning initializations, LR schedules, batch size and optimizers, and EMA. Problem 7 combines them into a "mega ranking" of interventions. The recurring principle is that in the data-constrained regime overfitting dominates. Interventions that lower sharpness or that act as regularization help, but regularizers of the same kind do not stack.

## Key Takeaways
- **Overfitting changes which architecture tricks work.** A plain MoE with no extra regularization gets worse as experts are added in the data-constrained regime. Interventions that change neither description length nor runtime (attention residuals) still transfer from the compute-efficient regime.
- **Same-kind regularizers do not compose.** Dropout, stochastic depth and ensembling all approximate averaging over many sub-solutions, so dropout helps a single model but adds nothing to a 10-model ensemble.
- **Pre-training helps only when it is matched.** Related pre-training needs the lowest fine-tuning LR. Unrelated pre-training is no better than scratch once there is enough fine-tuning data, so lower pre-training loss does not imply lower fine-tuning loss.
- **LR decay can overfit; flatness is the lever.** With long training, a linear decay ends in sharp regions and overfits. Constant LR and WSD (warmup-stable-decay) with a tuned LR stay flatter.
- **EMA beat every schedule tried.** EMA is flattest, constant LR is in the middle, linear decay is sharpest, and EMA also improves most with epoch count.
- **Final ranking (best first):** pre-training, EMA, tuned LR/WSD, attention dropout, Muon, plain AdamW/1 expert.

## Detailed Notes

### Retrospective [slides 1-2]
- The DNA tasks have smaller absolute loss differences and noisier (higher-variance) losses than earlier quizzes, so the quiz answers use seed replication.
- Generalization interacts heavily with earlier material (optimizers, LR schedules, architecture). Apart from that it was meant to feel like standard LM pre-training.
- Many of the assignment and quiz problems are not in the literature, so the instructors tell students to be proud of whatever result they got.

### Problem 1: Architecture [slides 3-8] (lectures 14, 15, 16)
- **1a. Loss vs expert count.** Four candidate plots show validation NLL (about 1.260-1.271) against experts per MLP in {1, 2, 3, 4, 6, 8}. Option B is correct: NLL rises roughly monotonically with experts, from about 1.262 at 1 expert to about 1.270 at 8. The others were a decrease (A), a rise-then-fall (C) and flat (D).
- *Reasoning:* as taught in the lecture, MoEs with no additional regularization overfit in the data-constrained regime. More experts means more parameters but no more data.
- **1b. Attention residuals.** Answer: $L_{\text{AttnRes}} < L_{\text{dense}}$, so it improves loss.
- *Reasoning:* interventions that don't change description length or program runtime usually transfer between compute-efficient and data-efficient regimes. Example: a Transformer is likely better than an RNN in both. This contrasts with MoE, which adds parameters and hence capacity to overfit.

### Problem 2: Stochastic regularization [slides 9-15] (lecture 16)
- **2a(i)/(ii). Dropout on a single model vs a 10-model ensemble.** Dropout improves a single model but not the ensemble.
- *Reasoning:* dropout and ensembling were motivated by the same idea (averaging many subnetworks), so they are unlikely to compose. Empirically dropout is a worse version of ensembling (Lakshminarayanan et al., 2016).
- **2a(iii). Ensembling dropout masks.** Answer: no, loss is equal.
- *Reasoning:* dropout at inference approximates a weight average over all masks. If all masks lie in the same basin, dropout already aggregates those solutions, so ensembling over masks adds nothing.
- **2b. Stochastic depth with dropout or ensembling.** Answer: it composes with neither (no gain in either case).
- *Reasoning:* stochastic depth is a dropout-like augmentation, so the same non-composition argument holds.

### Problem 3: Fine-tuning [slides 16-21] (lecture 16)
- **3a. Which initialization wants the lowest LR?** Answer: related DNA pre-training.
- *Reasoning:* its features are the most useful for the target task, and a large LR damages useful pre-trained features. Fine-tuning from related features is closer to a small perturbation.
- **3b. Best initialization at 30 vs 30,000 samples.** Answer: nucleotide noise at 30 samples, scratch at 30,000.
- *Reasoning:* at (near) zero samples, nucleotide-noise pre-training wins because it gets the token frequencies right, surpassing the other models. With more fine-tuning data, starting from scratch is preferable because both unrelated feature sets are useless.
- **Lesson:** lower pre-training loss does not imply lower fine-tuning loss when pre-training and fine-tuning data are unmatched.

### Problem 4: Learning rate schedules [slides 22-29] (lectures 9, 16)
- **4a. Default LR, which schedule at each epoch count?** Answer (low to high epochs): Linear, Linear, 50%, 20%, 20% (with 10% as a close alternative). The percentages are the decay fraction of a WSD-style schedule.
- *Reasoning:* constant and WSD require lower learning rates at the default LR, which is bad for low epoch counts. At high epochs, linear overfits significantly, whereas a WSD-style schedule keeps a higher LR, which gives lower sharpness and less overfitting.
- **4b. Tuned LR, which schedule?** Answer: 5% (10% close), 5% (20%), 5% (10%), 5%, Constant (5%).
- *Reasoning:* once LR is tuned, WSD can use a smaller LR and does better. With a tuned LR, constant LR can keep training at low sharpness without overfitting. Decay still helps reach the bottom of the valley, so a minimal decay phase is best.

### Problem 5: Optimization [slides 30-36] (lectures 5, 6)
- **5a. Batch size tradeoffs.** Answer: Option C. Reducing batch size at fixed tokens is generally a good intervention. A, C and E were close, but C best shows that there is no regret from reducing the batch size further.
- **5b. Muon vs SAM vs AdamH.** Ranking by loss (best first): Muon < SAM < AdamH.
- *Reasoning:* AdamH recovers most of the benefit of tuning weight decay but still lags the AdamW baseline. SAM was roughly comparable to AdamW (slightly better or worse depending on noise). Muon is better than AdamW in the compute-efficient regime, and, like attention residuals, compute-efficient improvements often transfer to the data-efficient regime.

### Problem 6: EMA [slides 37-44] (lectures 9, 16)
- **6a. Sharpness ranking.** EMA is flattest, constant LR is in the middle, LR decay (linear) is sharpest.
- *Reasoning:* decaying the LR increases sharpness. EMA differs from decay because it tracks the bottom of the current region without entering a sharper one.
- **6b. Best and worst schedule and epoch count.** Worst: linear at 256 epochs (option F). Best: EMA at 256 epochs (option D).
- *Reasoning:* linear overfits when trained for too long. EMA keeps flatness while reaching the basin, and its loss improves much more with epoch count than constant LR does, much as decay generally has a better slope than constant LR. EMA handles the data-efficient regime better than all the schedules tried earlier (Izmailov et al., 2018, weight averaging).

### Problem 7: Everything, the mega ranking [slides 45-52]
Each question's best intervention is ranked by loss improvement (worst to best):
| Place | Source | Reason |
|---|---|---|
| 6th | Q1 | The best MoE expert count is 1, which is the AdamW baseline |
| 5th | Q5 | Muon beats the standard optimizer in this setting |
| 4th | Q2 | Attention dropout, designed for data-constrained regime, improves loss more than Muon |
| 3rd | Q4 | Tuned LR and WSD give more sharpness regularization than dropout |
| 2nd | Q6 | EMA schedules optimization more effectively than WSD |
| 1st | Q3 | "Pre-training remains supreme" |

### Next [slide 53-56]
The next unit is reinforcement learning, explored through control tasks. The next quiz is on 12/03.

## Concepts Introduced
- [[Mixture of Experts]] — sparse expert MLPs that overfit in the data-constrained regime without regularization
- [[Data-Constrained Training]] — setting where data, not compute, is the bottleneck, so overfitting dominates
- [[Attention Residuals]] — architecture change that keeps improving loss across regimes
- [[Dropout]] — stochastic regularizer approximating a weight average over masks
- [[Model Ensembling]] — averaging several independently trained models
- [[Stochastic Depth]] — dropout-like random layer skipping that does not stack with dropout
- [[Regularization Non-Composition]] — regularizers acting through the same mechanism do not add up
- [[Pre-training Initialization Mismatch]] — unmatched pre-training gives no fine-tuning benefit
- [[Warmup-Stable-Decay Schedule]] — constant LR with a short final decay, favored when LR is tuned
- [[Sharpness]] — curvature of the loss at the solution, linked to overfitting
- [[Exponential Moving Average of Weights]] — flattest, best-performing option in the quiz
- [[Muon Optimizer]] — compute-efficient optimizer whose gains transfer to data-efficient regimes

## Connections to Other Lectures
- **Lecture 16 (Generalization 1)** taught dropout, regularization and fine-tuning (Problems 2 and 3).
- **Lecture 17 (Generalization 2: Compression)** gives the description-length view used for Problem 1b.
- **Lectures 14-15 (Architecture 2)** cover MoE expressivity and capacity (Problem 1).
- **Lectures 8-10 (Optimization 2)** cover basins, sharpness and valley structure behind Problems 4 and 6.
- **Lectures 5-7 (Optimization 1)** cover batch size, weight decay and Muon (Problem 5).
- **Lecture 4 (Quiz Review: Basics)** introduces LR decay; here it is revisited from the sharpness angle.
- **Lecture 19 (Exotic)** and the RL unit follow.

## Open Questions
- Why is EMA more effective in the data-efficient regime than any LR schedule, and does it scale with model size?
- How general is the rule that description-length-preserving interventions transfer between regimes?
- Do MoEs recover with a regularizer such as expert dropout, and how many experts then pay off?
- How far do results from the synthetic DNA task transfer to natural-language pre-training?
