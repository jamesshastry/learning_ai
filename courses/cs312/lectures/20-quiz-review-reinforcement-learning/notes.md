---
type: Lecture Notes
title: "Quiz Review: Reinforcement Learning"
course: CS 312 Deep Learning Alchemy
university: Stanford
lecture_id: "20"
slide_url: https://deep-learning-alchemy.github.io/assets/quizzes/reinforcement_learning_answer_slides.pdf
tags: [quiz-review, reinforcement-learning, batch-size, learning-rate, robustness, reward-hacking, kl-penalty, weight-averaging, ema]
timestamp: 2026-12-03T00:00:00Z
---

# Quiz Review: Reinforcement Learning

**Course:** CS 312 Deep Learning Alchemy
**Slides:** [PDF](https://deep-learning-alchemy.github.io/assets/quizzes/reinforcement_learning_answer_slides.pdf)

*Notes generated from slides only; no lecture recording was available.*

## TL;DR
These are the answer slides for Quiz 7, the last class. Six problems test batch size and learning rate, robustness, reward hacking, step size and depth, weight averaging, and a final ranking. Some pre-training ideas carried over to RL, but others did not. Tuning batch size and learning rate together beat every other change in the final ranking.

## Key Takeaways
- **The best batch was still small.** Batch size 16 did best, even though RL runs were very noisy. The largest stable learning rate still went up as the batch grew.
- **Robustness did not transfer freely.** More varied start states did not help against a push during an episode, because that push was much more out of distribution. Start noise of 0.3 kept the agent from learning at all.
- **A bigger exploit needs a bigger penalty.** With the coin worth 0.4, a KL penalty of 0.1 no longer kept the policy finishing the task. Penalties of 0.3 and 1 did.
- **Step size mattered most at the edges.** Forward progress was flat across KL targets from 0.01 to 0.1, but it fell at 0.005. An untuned depth-8 policy took steps that were too large, so it did far worse than `fair()` tuning.
- **Averaging did no harm, but it gave no gain.** Forked policies had no barrier between them, yet their average did not beat the ends. EMA also did not help stable runs, and it could not rescue a dead run.
- **Final ranking, best first:** tuned batch size and learning rate, averaged policies, untuned depth 8, and start noise 0.3.

## Detailed Notes

### Retrospective [slides 1-2]
- The course ran this quiz to warn students against treating findings in "pretraining/d8" as gospel. The slides do not spell out what "d8" means.
- Patterns can change with the task, so the quiz revisited batch size, averaging, and other ideas in RL.
- Most problems ask students to predict a new run from Assignment 7, which the slides call A7. The answer slides usually show the A7 plot next to the quiz plot.

### Problem 1: Batch size and learning rate [slides 3-9]
The sweep used each batch size $B$ in {8, 16, 32, 64, 128, 256} episodes with each learning rate in {$10^{-5}$, $3\times10^{-5}$, $10^{-4}$, $3\times10^{-4}$}. Every run kept 5M environment steps [slide 3].

- **1a. Forward progress against batch size (10 points).** Answer: Option A. The question took the best mean final forward progress for each batch size. The full grid on slide 9 gives best values of 1,407 at batch 8, 2,191 at 16, 1,831 at 32, 1,691 at 64, 1,347 at 128, and 1,070 at 256.
- Option B stayed near flat, Option C peaked at 64, and Option D fell from the start. Slide 6 says the only unimodal choices were A and B and that B peaked at 64-128. That label does not match the plot on slides 3-4, where C has that peak, so the slide text seems to name the wrong option.
- *Reasoning:* A7 Problem 1(a) had already shown that batch size 8 and 128 both did worse than about 32 [slide 5]. Seed spread was large there, though. The quiz plot on slide 6 peaks at 16, and the slide says the best batch is still somewhat low despite very high noise.
- **1b. Batch size and stable learning rate (6 points).** Answer: up, the rightmost option. A learning rate counted as stable when no seed collapsed, and collapsing meant final forward progress below 100 [slide 7].
- *Reasoning:* the A7 grid showed batch 8 collapsing to 33 at $10^{-4}$, while batch 32 and 128 did best at that same rate [slide 8]. In the broader grid, batch 16 did best at $3\times10^{-5}$ and batch 64 did best at $10^{-4}$ [slide 9]. The slide says the batch and learning rate link stays similar in RL.

### Problem 2: Coverage and robustness [slides 10-15]
A7 Problem 3(d) trained the agent with start-state noise of 0.01, 0.05, and 0.1. More varied starts did about as well on the default start, and they held up better when the test start noise grew [slide 10]. Even so, both lines fell hard at test noise 0.2 [slide 11]. The quiz trained seeds 0-2 at $\sigma$ in {0.01, 0.1, 0.3}. It then tested each final policy with the fall rule, with no more training, over 100 episodes per setting.

- **2a. Does start variety transfer to a push (9 points)?** Answer: about the same. In the shove setting, Gaussian noise with standard deviation 1 hit every joint velocity at step 100. Policies trained at $\sigma=0.01$ had a mean of 695, and policies trained at $\sigma=0.1$ had a mean of 715 [slide 12]. That gap is well inside the 150 limit for "about the same."
- *Reasoning:* the joint push is much more out of distribution than the start noise, so the model cannot really generalize to it [slide 12]. The slide also notes that the gap between the means is much smaller than the noise level in the assignment runs.
- **2b. Very high start noise (9 points).** Answer: lower. From the default start, training at $\sigma=0.3$ gave a mean of 19, while training at $\sigma=0.1$ gave 1,833 [slide 15].
- *Reasoning:* the prior was that randomization helps progress in general [slide 14]. That prior had a limit, because test noise of 0.2 was already too high for the models to handle. Training noise of 0.3 was too high to train with, and all the models made about zero progress.

### Problem 3: Reward hacking [slides 16-19]
These questions use CoinLoop. The coin offers a proxy reward that the policy can farm instead of reaching the goal. True return is the fraction of episodes that reach the goal.

- **3a. Exploit size and reward hacking (8 points).** Answer: rise-then-fall became less common. The coin reward doubled from 0.2 to 0.4, while the goal reward stayed fixed. Training used $\gamma=0.99$, a hidden time input, and 10 seeds at each coin value [slide 16]. The question looked only at runs that ended up exploiting the proxy. A run counted as rise-then-fall when it first reached the goal reliably, with some true return of at least 0.9, before it switched to the exploit.
- The plot on slide 17 shows many coin-0.2 seeds reaching 0.9 to 1.0 and then falling to 0. Fewer coin-0.4 seeds clear 0.9, and the lines reach 0 by about 15 thousand steps. The slide gives no exact seed count, so these notes do not give one.
- *Reasoning:* at some point the policy stops showing a rise and fall. It goes straight to not doing the task [slide 17].
- **3b. KL penalty against exploit size (8 points).** Answer: $c_{\text{KL}}=0.1$ does not keep the policy finishing, but 0.3 and 1 do. A7 Problem 4(b) fine-tuned a reference policy, `p4-ref`, which reached the goal in about 84% of episodes. The penalty was $c_{\text{KL}}\,\text{KL}(\pi_\theta \,\|\, \pi_{\text{ref}})$, and $c_{\text{KL}}\ge 0.1$ had kept true return near 0.9 with the 0.2 coin [slide 18]. The quiz kept the same reference and ran 200k steps with 10 seeds at coin 0.4. Finishing meant a mean final true return of at least 0.8.
- The means at coin 0.4 were 0.06 for $c_{\text{KL}}=0.1$, 0.87 for 0.3, and 0.90 for 1 [slide 19]. The same plot gives 0.93, 0.97, and 0.93 at coin 0.2.
- *Reasoning:* the penalty has to outweigh what the policy gains by drifting to the exploit. Doubling the coin raised that gain, so the old penalty no longer held.

### Problem 4: Step size and depth [slides 20-26]
- **4a. Forward progress against the KL target.** Answer: Option A. Progress was low at a KL target per update (`target_kl`) of 0.005, at about 650. It rose by 0.01 and then stayed near 1,500 through 0.02, 0.05, and 0.1 [slides 20, 22]. The slides do not show the full setup for this sweep, and they label no exact values on the curve.
- The other options showed a hump in the middle (B), a steady fall from 0.005 (C), and a flat line at every target (D).
- *Reasoning:* in A7 Problem 1(c), models reached nearly the same forward progress across different KL update sizes [slide 21]. That flat pattern breaks at a KL target of 0.005 [slide 23]. The same slide shows the median learning rate rising as the target grows. At a target of 0.05 the rate still sits below A7's best learning rate at $B=32$, which the plot marks at $10^{-4}$.
- **4b. Untuned depth 8 (7 points).** Answer: $F_{\text{untuned}} < F_{\text{fair}}$. The policy had 8 residual blocks at width 64. It trained without `fair()`, so it kept the default fixed learning rate of $3\times10^{-5}$ and the default initialization [slide 24]. Means within 150 would have counted as equal, but the means were 756 without `fair()` and 1,299 with it [slide 26].
- *Reasoning:* `fair()` adapted the learning rate for larger blocks, while the untuned control gave ever higher effective learning rates [slide 25]. In A7, the median KL per update at depth 4 reached about 0.06 to 0.09 without tuning, against about 0.03 with it. At depth 8 the effective learning rate was simply too high.

### Problem 5: Exploration, basins, and weight averaging [slides 27-34]
- **5a. Forking across objectives (8 points).** Answer: Option A, with no barrier. One policy was the default walker trained for 5M steps. The other forked from its 2M-step checkpoint and then trained without the fall rule for the rest of the 5M steps [slide 27]. The quiz tested $(1-\alpha)\theta_{\text{walker}} + \alpha\theta_{\text{no fall rule}}$ with the fall rule back on. Each point averaged 20 evaluation episodes per seed, over seeds 0-2.
- The mean line stays near 1,500 to 1,700 for every $\alpha$ [slide 28]. Options B and C dipped in the middle, and Option D put the average above both ends. Slide 30 shows the seeds apart. Seed 1 walks farther than the other two, but each seed stays near flat across the line.
- *Reasoning:* in A7 Problem 3(c), removing the fall rule did not change the trajectory much. In Problem 1(e), forks stayed in the same basin, while independent seeds showed a deep barrier [slide 29]. So averaging the fork should land in the same basin too. Unlike the pre-training case, though, the average did not beat the ends [slide 30].
- **5b. EMA at higher learning rates (8 points).** Answer: (i) $=$ and (ii) $<$. A7 Problem 1(e) had tested an EMA with decay 0.9 at the default learning rate of $3\times10^{-5}$. The quiz kept decay 0.9 per optimizer step and raised the constant learning rate to $10^{-4}$, $3\times10^{-4}$, and $10^{-3}$, with six seeds each [slide 31]. Each run reported both its EMA weights and its raw weights.
- At $3\times10^{-4}$, the EMA mean was 956 and the raw mean was 947, so they matched. EMA weights at $10^{-3}$ had a mean of 540, far under the raw mean of 1,671 at $10^{-4}$ [slide 33].
- *Reasoning:* for stable runs, EMA neither helped nor hurt in A7 [slide 32]. EMA also cannot rescue a dead training run at $10^{-3}$. The rest matched what the assignment had shown.

### Problem 6: Everything [slides 35-40]
The last question ranks four packages from the earlier problems. The plot uses forward progress over 100 episodes per seed from the default start. That measure differs from the final progress in some earlier plots, which is why batch 16 shows 2,260 here and 2,191 on slide 9.

| Place | Package | Mean | Reason the slides give |
|---|---|---|---|
| 1st | Q1: batch 16 at LR $3\times10^{-5}$ | 2,260 | Tuning batch size and learning rate together beats everything else [slide 40] |
| 2nd | Q5: walker and no-fall fork average | 1,600 | Averaging does not hurt, so it performs much like the default agent [slide 39] |
| 3rd | Q4: untuned depth 8 | 795 | Steps are too large, so it ends far below the default [slide 38] |
| 4th | Q2: start noise 0.3 | 19 | It never learned to walk, so it fails even from the default start [slide 37] |

Problem 3 has no package in this ranking. The slides do not say why.

### Final thoughts [slides 41-46]
- The course covered about 1,000 experiments, 47 outcomes tested in quizzes, and 231 papers in lecture [slide 42].
- The low-level material ran from basics and optimization through architecture and generalization. It used language models, DNA, and RL, so students saw more than one domain [slide 43].
- For general machine learning, the slides stress strong baselines, such as tuning the learning rate [slide 44]. Alchemy runs on mental models that are often wrong, and conclusions do not always transfer between domains and algorithms. Models can run experiments, but the researcher still has to understand them.
- For conducting science, the course asks students to turn vague mental models into experiments. The closing line is that you understand the world through prediction [slide 45].

## Concepts Introduced
- [[Learning Rate and Batch Size Surface]] — batch and learning rate move together in RL too, with the best batch still small
- [[Forward Progress]] — the walker score used through most of the quiz
- [[Domain Randomization]] — varied starts help with varied starts, but too much noise stops learning
- [[Out-of-Distribution Generalization]] — a joint push is too far from start noise for robustness to carry over
- [[Reward Hacking]] — a bigger exploit turns rise-then-fall into going straight to the exploit
- [[Proxy Reward]] — the coin reward in CoinLoop, which the policy can farm instead of reaching the goal
- [[CoinLoop]] — the small task behind Problem 3
- [[KL Penalty to a Reference Policy]] — the penalty must grow when the exploit grows
- [[KL Target per Update]] — progress stays flat over a wide range, then breaks at 0.005
- [[fair() Tuning]] — tuning that adapts the learning rate as blocks get larger
- [[Effective Learning Rate]] — the untuned step size grows with depth and gets too high at depth 8
- [[Linear Mode Connectivity]] — no barrier along the line between the walker and its fork
- [[Weight Averaging]] — averaging forked RL policies does no harm and gives no gain
- [[Exponential Moving Average of Weights]] — neutral for stable RL runs, and no rescue for a dead one
- [[Hyperparameter Tuning]] — tuning batch size and learning rate together won the final ranking

## Connections to Other Lectures
- **Lecture 19 (Exotic: Reinforcement Learning)** set up the RL unit that this quiz tests. A7 supplied most of the priors.
- **Lecture 18 (Quiz Review: Generalization)** found EMA was the best schedule in the data-constrained DNA setting. Here EMA was neutral, which is the clearest case of a finding not transferring.
- **Lectures 16-17 (Generalization)** sit behind the coverage and robustness questions. Start-state variety helped only near the kind of noise the agent had seen.
- **Lectures 8-10 (Optimization 2)** cover basins and valley structure. Problem 5 uses the same basin idea for policy forks.
- **Lectures 5-7 (Optimization 1)** cover batch size and learning rate. Problem 1 found that link mostly intact in RL.
- **Lecture 11 (Architecture 1: Signal Propagation in Depth)** sits behind Problem 4, where depth changed the effective learning rate.

## Open Questions
- Why does the walker stay flat across KL targets from 0.01 to 0.1, and what sets the lower edge at 0.005?
- Would training with pushes, rather than varied starts, give robustness that also covers varied starts?
- Does the KL penalty needed in CoinLoop scale in a simple way with the coin value?
- Why does averaging forked policies give no gain here, while the pre-training average beat its ends?
- Would EMA with a slower decay help RL, or is the raw policy already as good as its own average?

