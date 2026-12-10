---
type: Lecture Notes
title: "Optimization 2: Loss Landscapes & Edge of Stability"
course: CS 312 Deep Learning Alchemy
university: Stanford
lecture_id: "09"
video: https://youtube.com/watch?v=Om_E0KNlXrE
slide_url: https://deep-learning-alchemy.github.io/assets/slides/lecture_06.pdf
tags: [optimization, sharpness, edge-of-stability, central-flow, rmsprop, momentum, sharpness-aware-minimization, generalization, loss-landscape]
timestamp: 2026-10-15T00:00:00Z
---

# Optimization 2: Loss Landscapes & Edge of Stability

**Course:** CS 312 Deep Learning Alchemy
**Video:** [YouTube](https://youtube.com/watch?v=Om_E0KNlXrE)
**Slides:** [PDF](https://deep-learning-alchemy.github.io/assets/slides/lecture_06.pdf)

## TL;DR
This is the last optimization lecture, given by Suhas Kotha. It is about sharpness, the largest eigenvalue of the loss Hessian. On a quadratic, gradient descent (GD) is stable only while sharpness is below $2/\eta$. Deep networks reach that line and do not blow up. They stay at it. This is the Edge of Stability (EoS). The reason is that oscillation along the top eigenvector adds a third-order term that pushes sharpness down (self-stabilization). The lecture follows the Central Flows tutorial by Jeremy Cohen and Alex Damian. The central flow is an equation for the time-averaged weights, and it predicts loss, sharpness and even single-example outputs. The same idea is extended to momentum, mini-batch noise and RMSProp, where the "effective sharpness" settles at 2. The last part asks whether flat minima generalize better. The evidence is mixed. It ends with Sharpness-Aware Minimization (SAM) and a fine-tuning use case. The speaker calls sharpness "the closest you can get to the alchemy" in the course.

## Key Takeaways
- **The quadratic rule says "diverge", but real networks stabilize.** For $\tfrac12 Sx^2$, GD is stable only if $S<2/\eta$. In a real network, sharpness rises past $2/\eta$, the weights oscillate, then sharpness "magically goes down" and hovers at $2/\eta$. A smaller learning rate gives a higher plateau.
- **Self-stabilization comes from the third Taylor term.** With $w=\bar w+xu$, the extra gradient term is $\tfrac12x^2\nabla S(\bar w)$. This is gradient descent on sharpness. Bigger oscillations give a stronger push down.
- **Central flow tracks the average, not the noise.** $\dot w=-\eta[\nabla L+\tfrac12\sigma^2(t)\nabla S]$, with $\sigma^2$ chosen so that $dS/dt=0$. Gradient flow is good before EoS and wrong after it. The central flow stays right, and it moves along the "river" of the river-valley picture.
- **Momentum moves the threshold in opposite ways.** Full batch: back-to-back gradients point in opposite directions, so momentum shrinks them by $1+\beta$, and the sharpness plateau rises by $1+\beta$. Small batch: gradients are close to independent, so momentum grows the noise by $1/(1-\beta)$ and the plateau drops.
- **RMSProp adapts the step and also regularizes.** In Scalar RMSProp, $\eta S/\sqrt{\nu}$ settles at 2, so the step stays near $2/S$ without computing the Hessian. The implicit sharpness penalty still matters. Removing it makes training slower. A larger learning rate helps Adam mainly by adding more sharpness reduction, not by making steps bigger.
- **RMSProp's preconditioner solves a small convex problem.** It maximizes step sizes under a stability constraint (close to a diagonal Hessian), plus a second term that slows training.
- **Flat minima and generalization: sometimes yes, sometimes no.** "Fantastic Generalization Measures" finds sharpness the most promising measure. Other work finds no or even negative correlation, and sharpness changes under reparameterization. SAM can help (label noise, small batches, less forgetting after fine-tuning), but maybe not for the reason it was designed.

## Detailed Notes

### Logistics and plan [00:05–02:22]
- Tutorials start that evening. Students should be ready to talk about assignment 2 and quiz 2.
- Three parts: (1) the Edge of Stability, first for full-batch plain GD, then with momentum, adaptivity and batch size; (2) how sharpness affects performance when data, not steps, is the limit (this links to the generalization unit); (3) how to optimize sharpness directly.
- The lecture closely follows the centralflows.github.io tutorial by Jeremy Cohen and Alex Damian. The speaker: "If the lecture is good, it's because of this, and if it's bad, it's because of me."

### The quadratic intuition and what really happens [02:22–07:50]
- On $\tfrac12 Sx^2$ the sharpness is $S$, the top Hessian eigenvalue. A small step converges. A step that is too large oscillates and moves away. In many dimensions, if any Hessian [[Eigenvalue]] is above $2/\eta$, that direction oscillates and training diverges. The top eigenvalue matters because it is the limiting one.
- So you might expect training to always stay where sharpness is below $2/\eta$.
- In a real run, the loss goes down slowly and sharpness goes up ([[Progressive Sharpening]]). It crosses $2/\eta$. Zooming in, the weights start to oscillate along the top Hessian eigenvector (in river-valley terms, bouncing across the valley).
- Then sharpness goes back down and the oscillation fades. Over a full run, sharpness goes up and down around $2/\eta$. This is the [[Edge of Stability]].
- Q&A [05:56]: this is a deep network on real data (probably CIFAR), not a quadratic. On a quadratic, sharpness would keep rising and training would diverge. The effect holds across data types and architectures.
- With a different learning rate, sharpness settles at the new $2/\eta$. Halving the learning rate doubles the plateau.
- New picture: training does not stay inside the stable region. It bounces along its edge.
- All of this is full-batch GD (the whole training set per step). Similar behavior is seen for SGD. The three missing pieces, covered later, are batch size, momentum, and adaptive optimizers.

### Self-stabilization [08:34–11:14]
- Write the weights as a center plus a shift $x$ along the top eigenvector $u$. Take a Taylor expansion of the gradient.
- First term: the gradient at the center. Second term: the Hessian times the shift, i.e. the quadratic approximation. This term pulls you back and causes the quadratic-style oscillation.
- The key step is to keep the third term. It contains $u^\top H u$, which equals the top eigenvalue. So the third term is the gradient of sharpness, and following it lowers sharpness. This is [[Self-Stabilization]].
- There could be fourth or fifth terms too. The check is empirical: does the third term explain the data?
- An experiment shows EoS happens for all top eigenvalues, not only the largest. The analysis starts with one.

### Gradient flow and its failure [11:14–13:15]
- [[Gradient Flow]] replaces discrete steps with the equation $\dot w=-\eta\nabla L(w)$.
- Before EoS it matches real GD very well. It only keeps up to second order, so after EoS it predicts that sharpness rises forever. In reality sharpness goes back down and oscillates. Gradient flow "stops at the region of interest."

### Central flow [13:15–23:40]
- The [[Central Flow]] keeps the third Taylor term and averages over the oscillations instead of modeling them.
- The gradient at time $t$ splits into three parts: the plain gradient, an oscillation term, and a sharpness-reduction term. Taking the average over time cancels the oscillation term (its mean is zero). What is left: $\dot w=-\eta[\nabla L(w)+\tfrac12\sigma^2(t)\nabla S(w)]$.
- $\sigma^2(t)$ is the size of the oscillation and is unknown. To find it, use the fact seen in experiments: at EoS, average sharpness does not change. Set $dS/dt=0$, expand with the chain rule, and solve: $\sigma^2(t)=2\langle-\nabla L,\nabla S\rangle/\|\nabla S\|^2$. Only one choice works.
- Result [18:30]: the central flow matches the averaged loss, and sharpness settles at the right level.
- Q&A [19:34]: the idea is to add the third term and average out the second, because the oscillation itself is "an extremely chaotic process that's really hard to model."
- Q&A [20:10]: setting $dS/dt=0$ makes the sharpness result unsurprising. The surprising parts are that the flow predicts the moving average of a spiky loss, and the output on a single example, even while that output oscillates.
- Q&A [21:12] on double descent: double descent is about the number of samples and generalization. This course so far never repeats data, which is a different regime.
- Q&A [22:15]: loss spikes line up with oscillation along the top eigenvector, but the flow cannot predict individual spikes because it only tracks averages.
- The flow can be solved for all eigenvectors at once. It predicts every eigenvalue over training, both those at EoS and those below it.

### River-valley reading and annealing [23:44–30:13]
- In the river-valley picture from the previous lecture (River Valley Loss Landscape), GD bounces wall to wall. The central flow follows the average, which is progress along the river floor.
- Real GD loss is higher than the central-flow loss because of the bouncing. The flow knows the sharpness, so it can predict the size of the noise. Adding that back predicts the real loss. The same works for the gradient norm.
- Two kinds of movement: wall-to-wall oscillation, and a change in height along the wall because sharpness itself goes up and down.
- Q&A on annealing [27:16]: a staff member explains two effects of lowering the learning rate. The oscillation shrinks (it scales with the learning rate), so you move closer to the floor. But the plateau $2/\eta$ rises, so the landscape you sit in gets sharper.
- Tatsu adds [29:23] that nobody knows why progressive sharpening happens. It acts like "an invisible force" that pushes models to sharper places, and the stabilization keeps them at EoS.
- Central flows also give reasonable predictions on other architectures and data.

### Momentum and batch size [30:13–36:39]
- To get to Adam you need momentum, mini-batches, and adaptivity. Not all of this is solved yet.
- [[Momentum and Sharpness]], full batch: from Lecture 1, back-to-back full-batch gradients have cosine similarity near $-1$. If the gradients have the same size and opposite signs, the momentum sum $g-\beta g+\beta^2 g-\dots$ equals $g/(1+\beta)$. The effective learning rate is $\eta/(1+\beta)$, so sharpness settles about $1+\beta$ times higher. The same math appeared in the noisy quadratic model.
- Small batch: back-to-back SGD gradients have cosine similarity near 0. This is the noise-dominated regime. Treat the gradients as independent and add their variances. The update grows by $1/(1-\beta)$, so the threshold is multiplied by $1-\beta$. Momentum lowers the threshold here.
- A paper [35:53] trains full-batch and batch-size-8 models with different $\beta$. Raising $\beta$ raises the threshold at full batch and lowers it at small batch, as predicted. The assignment explores this. There is no solved mini-batch theory yet.

### Scalar RMSProp and effective sharpness [36:41–49:20]
- [[Scalar RMSProp]] keeps an EMA (exponential moving average) of the squared gradient norm, $\nu$, with decay $\beta_2$, and divides each step by $\sqrt{\nu}$. It uses one number for all parameters, unlike Adam.
- The real step size is $\eta/\sqrt{\nu}$, so the right quantity is the [[Effective Sharpness]] $\eta S/\sqrt{\nu}$. In experiments it settles at 2, while raw sharpness keeps growing because $\nu$ grows.
- Two stabilizing forces: (1) oscillation lowers sharpness, as in GD; (2) oscillation makes gradients bigger, so $\nu$ grows and the effective step shrinks. The second force changes $\nu$, not the true sharpness.
- A larger $\beta_2$ makes $\nu$ grow more slowly, so the second force is weaker. Effective sharpness takes longer to settle, and more of the work is done by the first force. In the long run, larger $\beta_2$ gives much lower final sharpness.
- Gradient flow for RMSProp again fails: effective sharpness shoots up. A central flow for Scalar RMSProp adds a second equation for $\nu$. Again only one $\sigma^2$ works. It predicts effective sharpness, raw sharpness, loss, and $\nu$.
- Meaning [45:05]: effective sharpness stays fixed, raw sharpness grows, and the effective step shrinks. RMSProp keeps the step near the largest stable value $2/S$. This is one clear sense in which adaptive optimizers "adapt to the landscape."
- The implicit sharpness penalty is still there. Removing it from the central flow [46:57] makes loss fall much more slowly. Without it, sharpness grows faster and the effective step shrinks faster. Low sharpness allows larger steps.
- About the learning rate [48:35]: in Adam or RMSProp, a higher learning rate does not simply mean bigger steps, because steps are divided by $\sqrt{\nu}$. It adds more sharpness reduction, which then gives a larger effective step.

### Full RMSProp and the stationary preconditioner [49:27–55:47]
- Full [[RMSProp]] does the same per parameter. It is diagonal preconditioning with $P=\mathrm{diag}(\sqrt{\nu})/\eta$. The question is whether this is close to using the Hessian (see Preconditioning in Lecture 08).
- RMSProp has fewer loss spikes, but single coordinates still oscillate. The eigenvalues of the effective (preconditioned) Hessian show EoS. A central flow exists, but it "gets ugly and uglier."
- The [[Stationary Preconditioner]] that RMSProp settles to solves: minimize $\mathrm{trace}(P)+\tfrac1{\eta^2}\|\nabla L\|^2_{P^{-1}}$ over diagonal $P\succeq0$, subject to $H\preceq 2P$.
- The constraint means every direction is stable. $\mathrm{trace}(P)$ is the sum of the inverse step sizes, so minimizing it makes steps as large as possible. With only this term, training is much faster than plain GD.
- If you drop the second term and the diagonal constraint, the answer is the Hessian itself. So RMSProp is "as close as you can get to doing the Hessian" with a diagonal.
- The second term is the gradient size, so it slows training. This suggests a possible better optimizer that keeps the speed-up without this cost.
- Summary: RMSProp adapts to curvature and also lowers sharpness. Lowering sharpness is good for speed, even if it is "annoying to reason about."

### Limits and the assignment [55:56–57:18]
- Open problems: EoS is less clean for cross-entropy loss (the analysis used mean squared error), the mini-batch case is not solved, modern optimizers with all parts together are not solved, and the central flow can break at high learning rates.
- The assignment trains with the course recipe and asks whether EoS happens, where, and how hyperparameters change it.
- Why progressive sharpening happens is unknown. Extra credit if you figure it out.

### Sharpness and generalization [57:21–01:02:00]
- Reason 1 to care about sharpness: it sets the effective learning rate and training speed. Reason 2: generalization when data is limited.
- So far the course uses unlimited data, so train and validation loss match. With a fixed dataset you repeat data, train loss keeps falling, and validation loss rises from overfitting (data-constrained training).
- [[Flat Minima Hypothesis]]: the train and test loss surfaces differ a little. A flat minimum loses less from that difference. A sharp minimum may be overfit.
- "Fantastic Generalization Measures" trains many models and correlates many measures with performance. Sharpness is the most promising, though not good. The author "gets really mad" if you say sharpness works, because he thinks none of them do.
- Other papers find the opposite, even negative correlation: plots of sharpness vs. error go both ways.
- Clean counterexamples exist with very sharp global minima. Sharpness depends on how the model is parameterized. The same function with different weights can have different sharpness.

### Sharpness-Aware Minimization and fine-tuning [01:02:00–01:08:42]
- Indirect ways to lower sharpness: raise the learning rate (more oscillation and a lower $2/\eta$), or lower the batch size (more noise).
- [[Sharpness-Aware Minimization]] targets it directly: find weights where the whole neighborhood has low loss. In practice, find a bad point in a small ball around the weights and take the gradient there.
- The original paper shows lower error than SGD on many benchmarks, and large gains when labels are corrupted (for example 20%).
- A later result [01:04:50]: SAM works best at small batch size, and at batch size 1 it minimizes an average-case perturbation, not the worst case. So SAM may work for a different reason than sharpness. The speaker calls this "a pretty common workflow for a lot of deep learning research": build an intuition, design an algorithm, find it works for another reason.
- [[Sharpness-Aware Pretraining]] [01:06:31]: pretrain language models with AdamW or SAM. SAM is slightly worse before fine-tuning but forgets less of the pretraining task after fine-tuning ([[Catastrophic Forgetting]]). A higher learning rate (lower sharpness) gives a Pareto-better trade-off between pretraining and fine-tuning loss.
- This is one of the few cases where pretraining loss alone does not tell you how good a model is.

### Testimonials and summary [01:08:51–01:11:04]
- Friends who worked on sharpness in their PhDs gave testimonials. Some love it. Others feel they wasted years on "this really mysterious object."
- If you obey the sharpness mental model like a math theorem, "you're going to have a horrible time."
- Summary: lower sharpness speeds up convergence, sometimes helps generalization, is hard to control directly, and is a useful mental model for choices like fine-tuning.

## Notable Quotes
- [05:11] "Interestingly, empirically, what happens is that the sharpness magically goes down."
- [06:40] "It's really a field of black magic, it's really scary stuff."
- [19:48] "because the oscillations themselves are like this extremely chaotic process that's really hard to model."
- [29:23] "As far as I know, we don't know why progressive sharpening happens. It's just like a thing."
- [48:52] "If you have a higher learning rate in ADAM or RMSProp, what's actually going on is that you're increasing your sharpness regularization"
- [54:04] "So this is, in some sense, as close as you can get to doing the Hessian if you're going to constrain yourself to be doing diagonal training."
- [57:04] "And we'll give you a lot of extra credit if you're able to figure out why in your homework."
- [59:23] "So this is like an extremely dark magic intuition that people have about deep learning"
- [01:09:43] "I think this is really like the closest you can get to the alchemy of these things"

## Concepts Introduced
- [[Edge of Stability]] — GD hovers with sharpness near $2/\eta$ instead of diverging
- [[Sharpness]] — top Hessian eigenvalue of the loss
- [[Progressive Sharpening]] — sharpness rises during training; the cause is unknown
- [[Self-Stabilization]] — third-order term that lowers sharpness during oscillation
- [[Gradient Flow]] — continuous-time GD, accurate only before EoS
- [[Central Flow]] — equation for the time-averaged weights with a sharpness penalty
- [[Effective Sharpness]] — $\eta S/\sqrt{\nu}$, which settles at 2 under RMSProp
- [[Scalar RMSProp]] — RMSProp with one shared normalizer, the simplest adaptive case
- [[RMSProp]] — per-coordinate adaptive optimizer, seen as diagonal preconditioning
- [[Stationary Preconditioner]] — RMSProp's long-run preconditioner, given by a convex problem
- [[Momentum and Sharpness]] — momentum raises the plateau at full batch and lowers it at small batch
- [[Flat Minima Hypothesis]] — flatter minima generalize better, with mixed evidence
- [[Sharpness-Aware Minimization]] — minimize the worst loss in a small ball around the weights
- [[Sharpness-Aware Pretraining]] — flatter pretrained models forget less after fine-tuning
- [[Gradient Descent]] — baseline optimizer with stability limit $2/\eta$
- [[Learning Rate]] — sets the EoS plateau and the strength of sharpness reduction
- [[Catastrophic Forgetting]] — loss of pretrained skills during fine-tuning
- [[Eigenvalue]] — curvature along a Hessian eigendirection

## Connections to Other Lectures
- **Lecture 05 (Optimization 1: NQM, momentum, weight decay):** the per-eigenvalue $2/\eta$ limit and the $1+\beta$ momentum factor come from the noisy quadratic model.
- **Lecture 06 (muP & Muon):** other ways to control the effective step size across scale.
- **Lecture 08 (Loss Landscapes: basins, river valleys, critical points):** the central flow is the river direction; the oscillation is the wall-to-wall bounce. RMSProp is compared with Hessian preconditioning from that lecture.
- **Lecture 10 (Quiz Review: Optimization 2):** practice on predicting where sharpness and effective sharpness settle.
- **Lectures 16–17 (Generalization):** the data-limited regime, flat minima, and SAM for fine-tuning.
- **Lecture 03 (Hyperparameter tuning, scaling laws):** learning-rate limits and annealing seen there get a sharpness-based explanation here.

## Open Questions
- Why does progressive sharpening happen at all?
- Do EoS and central-flow predictions hold for cross-entropy loss, mini-batch training, full AdamW, and very large learning rates?
- What does SAM really optimize, given that it works best at batch size 1, where it is average-case?
- Can an optimizer keep RMSProp's step-size benefit without the second, slowing term in its preconditioner objective?
- When does low sharpness cause better generalization, rather than just correlate with it?
