---
type: Lecture Notes
title: "Optimization 1: Noisy Quadratic Model, Momentum & Weight Decay"
course: CS 312 Deep Learning Alchemy
university: Stanford
lecture_id: "05"
video: https://youtube.com/watch?v=wdjnAOrS7f8
slide_url: https://deep-learning-alchemy.github.io/assets/slides/lecture_03.pdf
tags: [optimization, noisy-quadratic-model, momentum, preconditioning, critical-batch-size, weight-decay, norm-invariance, effective-learning-rate, hyperball, adamw]
timestamp: 2026-10-01T00:00:00Z
---

# Optimization 1: Noisy Quadratic Model, Momentum & Weight Decay

**Course:** CS 312 Deep Learning Alchemy
**Video:** [YouTube](https://youtube.com/watch?v=wdjnAOrS7f8)
**Slides:** [PDF](https://deep-learning-alchemy.github.io/assets/slides/lecture_03.pdf)

## TL;DR
The first of four optimization lectures (the slide deck is titled "Optimizers 1: Invariances (and Hyperparameters)"). Part 1 uses the noisy quadratic model (NQM, Zhang et al. 2019) as a mental calculator. Batch size controls gradient noise, noise sets a steady-state loss floor, and learning rate, momentum and preconditioning all trade that floor against convergence speed. So momentum and preconditioning only pay off at large batch sizes, and the critical batch size appears when the learning rate hits the $2/h$ stability wall. Part 2 explains the quiz-1 norm curves. Transformers are nearly scale-invariant because of normalization layers, so tangent gradient steps inflate weight norms. Weight decay balances this, and in one-pass training its main job is controlling the effective learning rate $\eta/\|\theta\|^2$. That motivates Hyperball, which projects weights back onto a fixed-radius sphere. The lecture ends on a caution that quadratic intuitions are useful but have a limited domain.

## Key Takeaways
- **Deep-learning optimizers are not convex-optimization optimizers.** They want loose solutions fast, not tiny $\epsilon$-optimality, because irreducible statistical error already limits what a better optimum would buy. They also only need to work on neural networks, and the architecture and optimizer co-evolve (residual connections and layer norm make first-order methods work; optimizers then exploit scale invariance and block-structured Hessians).
- **NQM turns batch size into a noise knob.** With $\theta_i \leftarrow (1-\alpha h_i)\theta_i + \alpha\sqrt{c_i/B}\,\epsilon_i$, the expected loss converges geometrically to a steady state $\propto \alpha c_i / (2B(2-\alpha h_i))$. Learning rate and batch size both trade convergence rate against that floor, and the floor is cut by a larger $B$ or a smaller $\alpha$.
- **Critical batch size comes from stability, not noise.** Below it, the best learning rate grows roughly linearly with batch. Above it the learning rate has hit the $2/h_{\max}$ stability limit, so extra batch only shaves noise and gives diminishing returns. Adding noise can never move this wall.
- **Momentum and preconditioning are large-batch tools.** Both raise the effective step size, which inflates the steady-state term. At small batch the noise floor dominates and they give no benefit (SGD, heavy ball and Adam curves coincide). At large batch the floor is small and they cut steps-to-target substantially.
- **Momentum is limited by its overdamped coordinate.** The best momentum always leaves at least one direction at the over/underdamped boundary, and fully overdamped momentum is just SGD with a larger step size. Momentum helps most when SGD's learning rate is capped by the sharpness limit.
- **Normalization makes weights scale-invariant, and that makes norms drift.** Gradients are tangent to the sphere, so each step grows the norm. Weight decay pulls it back, and the two forces give an equilibrium norm that depends on learning rate and weight decay. The effective step $\eta/\|\theta\|^2$ therefore drifts out of your control, which is why weight decay acts mostly as a learning-rate control rather than a complexity penalty.
- **Control the norm directly.** Hyperball (a wrapper around any optimizer, for example AdamW or Muon) normalizes the update, steps at scale $R=\|W_0\|_F$, and re-projects onto the radius-$R$ sphere. The weights stay fixed-norm by construction, loss improves at scale, and hyperparameter transfer gets somewhat better, but not perfect.

## Detailed Notes

### Why optimization, and the components of an optimizer [00:00–09:35]
- The course spends about four lectures and two assignments on optimization. The optimizer decides compute efficiency and, later in the course, generalization. The SGD to Adam to Muon progression has each delivered large compute-efficiency gains for compute-capped LLM training.
- First-order optimization has a deep theory (Duchi's notes, mirror descent, Frank-Wolfe, minimax-optimal rates). The speaker says to ignore most of it: the field is mostly minibatch SGD, "a terrible algorithm" by convergence-rate standards but good for this narrow problem class.
- Basic update $\theta_t = \theta_{t-1} - \eta\nabla\ell_t(\theta_{t-1})$. Four variations matter:
  - **Learning rate and batching.** A maximum stable LR exists, and a batch size trades stochasticity against per-step compute. A demo shows one trajectory diverging (LR too big) while others converge differently.
  - **Preconditioning.** $\theta_t = \theta_{t-1} - \eta A_t\nabla\ell_t$ with PSD $A_t$ and bounded eigenvalues. It acts as a change of coordinates: per-parameter step sizes, decorrelating parameters in narrow valleys, and (most importantly for modern optimizers) being learned on the fly.
  - **Momentum.** $\theta_t = \theta_{t-1} - \eta\nabla\ell_t + \mu(\theta_{t-1}-\theta_{t-2})$. Aligned gradients accumulate. With Nesterov acceleration the rate on smooth functions improves from $1/T$ to $1/T^2$, but in practice plain heavy ball is what gets used.
  - Momentum has an underdamped (oscillating, high $\mu$) phase and an overdamped (smooth) phase, which matters later.
- Today's questions: how batch interacts with preconditioner and momentum (NQM) and how to think about the LR (norms). Per-layer LR and init (muP) and the choice of preconditioner (Muon) come next lecture.

### AdamW, and why deep-learning optimizers differ [09:54–21:00]
- AdamW: $m_{t+1}=\beta_1 m_t+(1-\beta_1)g_t$ is the momentum term and $v_{t+1}=\beta_2 v_t+(1-\beta_2)g_t^2$ is the preconditioner. With bias correction, $U_t=\hat m_{t+1}/(\sqrt{\hat v_{t+1}}+\epsilon)$ and $W_{t+1}=W_t-\eta_t U_t-\eta_t\lambda W_t$. For roughly constant gradients $m/\sqrt v$ cancels the magnitude, so it behaves like **sign SGD**.
- The "W" is decoupled weight decay: it is added directly to the update rather than put into the loss, where it would flow through the momentum and preconditioner machinery.
- Two conceptual differences from classical optimizers:
  1. **Loose solutions fast.** Operations research sends $\epsilon\to0$. In ML there is irreducible error from finite data, so the goal is reaching the statistically indistinguishable regime quickly. SGD is good at this.
  2. **Doesn't need to work for everything.** Only neural networks matter, and architecture and optimizer can be co-designed. Hyperball, later today, is the extreme case, because it exploits the structure of layer norm.
- Adam's original convergence proof was wrong, and for any $\beta_2$ there is a convex function where it fails: gradients near zero blow up the second-moment term and kick the iterate out of the minimum, like sign SGD oscillating at the bottom. In the Q&A the speaker adds that high $\beta_2$ can fix a given problem class, much as the LR is chosen knowing the smoothness. His point is about priorities: nobody trains an LLM to first-order stationarity.
- Mindset: optimizers are not about classic convex math, but the math is sometimes useful and the skill is knowing which math. Understand macroscopic behavior (what does the loss curve do when LR changes?) first, then work backwards to the micro level.

### The noisy quadratic model [22:04–29:30]
- Why a quadratic: many quantities (optimal batch, momentum setting) are exactly solvable, and quadratics are where preconditioning intuition lives. The reference is Zhang et al. 2019 (Roger Grosse and coauthors), which has held up as a source of training rules of thumb. The speaker analyses vanilla SGD on the problem, not an optimal algorithm like Polyak-averaged SGD.
- Model: $L(\theta)=\tfrac12\theta^\top H\theta=\sum_i h_i\theta_i^2/2$ after diagonalizing, gradient $g=H\theta+\epsilon$ with $\epsilon\sim N(0,C)$, and $C$ assumed simultaneously diagonalizable with $H$. A batch gives $\epsilon_B\sim N(0,C/B)$.
- Coordinates decouple, so each is an independent 1-D problem (a steep and a flat direction in the demo). Dynamics: $\theta_i(t+1)=(1-\alpha h_i)\theta_i(t)+\alpha\sqrt{c_i/B}\,\epsilon_i$, which is Langevin-like with a Gaussian stationary distribution.
- Expected risk: $E[\ell(\theta_i(t))]=(1-\alpha h_i)^{2t}E[\ell(\theta_i(0))]+\bigl(1-(1-\alpha h_i)^{2t}\bigr)\dfrac{\alpha c_i}{2B(2-\alpha h_i)}$. The first term is the convergence rate and the second the steady-state (irreducible) risk. A larger $\alpha$ speeds convergence but raises the floor, and a larger $B$ lowers the floor. A real convex solver would use schedules to win on both, but here only the coarse knobs are varied.

### Batch size, learning rate and the critical batch [29:30–30:50]
- NQM predicts that the steps needed to hit a target loss fall as batch grows, then flatten. With less noise the LR can grow roughly linearly with batch, but a quadratic has a hard stability limit $\alpha<2/h_{\max}$. Beyond that the iterates blow up.
- At the wall, extra batch gives only a small noise reduction and no more LR boost. This reproduces the **critical batch size**. The NQM paper's dashed linear-scaling lines match CIFAR-10 results, including the observation that the LR-versus-batch linear regime lasts longer with momentum.
- Q&A [51:56–54:23]: adding noise does not help, because the wall comes from curvature and stability, not noise. Noise strictly raises the steady-state term. The speaker also notes batch dependence is a soft diminishing-returns curve while LR has a hard limit. A student points out that you can anneal at the end to cut the steady-state term. That is exactly why learning-rate schedules exist, and it matches Polyak averaging results in convex theory.

### Momentum in the NQM: overdamped versus underdamped [30:57–45:00]
- With momentum SGD, an upper bound on expected risk has the same two-term form: a steady-state term controlled by LR and batch, plus a convergence term governed by $r_1,r_2$, the roots of a quadratic (the poles of an oscillator).
- Overdamped ($\beta$ small): trajectories track plain SGD, so momentum equals SGD with a larger effective LR. Underdamped: the ball oscillates and convergence slows. The fastest rate is at the damping transition, which is the only place momentum beats SGD.
- Momentum $\beta$ is shared by all coordinates. If every coordinate were underdamped, lowering $\beta$ would improve all of them, so the optimum always leaves at least one coordinate at or in the overdamped regime. That coordinate (the flat, low-curvature one) is the rate-limiting step. If SGD can already use the matched effective LR, momentum adds nothing, though the NQM paper notes other cases where it helps.
- Where momentum gains: SGD's LR is capped at $2/h$, and momentum reaches effective step sizes beyond that cap without diverging. In the demo the gap looks small because the SGD cap is far away. If it were lower, the gap would be large.
- Interaction with batch:
  - **Small batch:** high irreducible error forces a small step, so a large effective step from momentum is counterproductive and can make some problems diverge.
  - **Large batch:** low noise allows steps up to the curvature limit, and enough momentum goes beyond it.
  - **Prediction:** momentum is useless at small batch and valuable at large batch.
- Evidence: NQM-paper plots of steps-to-target-loss versus batch (language modeling at about 1B tokens, and CIFAR-10). SGD, heavy ball and Adam curves coincide at small batch and separate only at large batch. Related work trains transformers at tiny batch, where plain SGD is competitive, and a GPT-3-style run was matched by batch-size-1 SGD against the AdamW baseline. The speaker's reading is that sophisticated optimizers mostly push out the usable batch size, which matters for parallelism (a systems topic left to CS336). Batch 1 may also generalize better, he says, but is poor for systems.

### Preconditioning in the NQM [45:43–49:30]
- Weak preconditioner $P=H^p$: $p=0$ is none and $p=1$ is perfect (Newton-like, "gradient descent on a unit Gaussian"). In the noiseless case $p=1$ is optimal.
- With noise the same two-term trade-off appears. The convergence term improves strictly as $p\to1$, and the steady-state term worsens (rescaling the narrow direction blows up its noise too). So at small batch the steady-state term dominates and you cannot raise $p$. At large batch you can.
- Evidence: Adam (and KFAC) beat other optimizers only at large batch, with no benefit at small batch. A study of SGD and AdamW combining momentum and preconditioning finds the same pattern, where the gap closes at small batch.
- Recap: batch controls noise, noise controls steady-state error, and anything that raises steady-state error pays off only at large batch. NQM has also been extended to scaling-law predictions that include batch size (Li et al.).

### Limits of the quadratic picture [49:30–51:40]
- High-LR full-batch GD on real nets shows jagged, noise-like loss curves while still converging fast. A quadratic without momentum either converges, or blows up, or oscillates divergently, and never does this. The speaker says the later loss-landscape and edge-of-stability lectures cover it.
- Use NQM as "mental math" for hyperparameter dependencies, and know when to distrust it. The speaker says he would bet much less on the phase diagrams carrying over to language models than on the batch-size predictions.

### Norm invariance and norm growth [55:00–1:00:30]
- This part is framed as the explanation for the quiz-1 curves, where parameter norms grow over training without weight decay. Question: why does the norm grow, and who cares?
- Transformers have norms everywhere (pre-norm, QK-norm, ...). RMSNorm is $\mathrm{Norm}(x)=\dfrac{x}{\sqrt{\|x\|_2^2/d+\epsilon}}\,\gamma$. It nearly kills the scale of its input, so for $\mathrm{Loss}(\mathrm{Norm}(Ax))$ the loss is invariant to the scale of $A$. This is the main source of norm invariance.
- Consequences: the gradient is tangent to the sphere through the current weights. A step along the tangent leaves the sphere and increases the norm, and a higher LR increases it more. Weight decay pulls it back, and a dynamic equilibrium results.
- In a 2D toy with an angular objective, runs starting at high and low norm and the same weight decay converge to the same equilibrium norm, while the no-weight-decay run keeps growing. At a fixed LR, equilibrium is at a norm that scales as $(\eta/2\lambda)^{1/4}$ times a gradient-size factor for this problem.
- Not everything is invariant: the output head feeds the softmax and sets confidence, and the norm's own $\gamma$ parameters control the output scale. Everything else (residual stream scale, QK, MLP and attention weights) is close to invariant, so models behave angularly rather than in an L2 geometry.

### Why the drift matters: effective learning rate, and weight decay as LR control [01:00:30–01:09:00]
- For scale-invariant weights a bigger norm means smaller gradients and a smaller angular step. The effective step size is about $\eta/\|\theta\|_2^2$ (from a paper by Guodong Zhang, Roger Grosse and coauthors). The loss does not care about the norm, but the learning rate you tuned in assignment 1 is silently decaying.
- Under a real LR schedule the norm lags the moving equilibrium, so the effective LR is lower than the nominal schedule and you lose control of it.
- Defazio 2025 (the origin of AdamC): the ratio of gradient norm to weight norm equilibrates at $\Theta(\sqrt{2\lambda/\alpha})$. Setting $\lambda_t=\lambda\,\alpha_t/\alpha_{\max}$ (weight decay proportional to the current LR, with the base multiplier $\lambda$) makes the equilibrium static, so a schedule controls the norm toward a constant target, with gains reported.
- Evidence that weight decay is an effective-LR control: van Laarhoven 2017 (LR, regularization and norm are linked), the Guodong paper (weight decay does three things, norm control being one), and D'Angelo et al. 2024 on one-pass LLM training. In the last one, recording the effective LR of a weight-decay run and replaying it in a run with zero weight decay reproduces the loss curves.
- Slide note: weight decay has other effects too, such as regularizing the Jacobian norm.

### Hyperball: project the norm back [01:08:42–01:16:40]
- Grosse's off-hand remark in his slides is the seed: if the norm matters, project the weights to unit norm all the time ("no one does it, but I expect it to be pretty good").
- Subtleties: do not make the whole network invariant. The output norm encodes confidence, the norm's $\gamma$ should stay free, and embedding norms can carry features such as word frequency. So only the internal weights (MLP and attention matrices) are constrained.
- Algorithm, as a wrapper on any base optimizer (AdamW or Muon): take the base update $u_t$ and project it to unit norm, $\hat u=u/\|u\|_F$. Step $W' = W_t-\eta R\,\hat u$, then project back, $W_{t+1}=R\,W'/\|W'\|_F$. Default radius $R=\|W_0\|_F$, which has the init scale that propagates signal well.
- Related ideas: weight-norm reparametrization (direction versus magnitude), architectures with column-wise unit-norm weights (a stronger constraint than the ball), activation-norm methods, and optimization on the Stiefel manifold ($W^\top W=I$, from Jeremy Bernstein).
- Results (Wen et al. '26): Muon-H and Adam-H, the hyperball variants of Muon and AdamW, are consistently better, with lower loss at scale, and the weight norms stay pinned at the init norm by construction. A late kink in the curve is attributed to the LR schedule. A replication from EPFL (a related method that tunes magnitude and direction separately, so not strictly norm-invariant) shows the best LR across a sweep and pre-training gains. Their evidence also says the Frobenius norm (sphere projection) is the best norm among those tested.
- Hyperparameter transfer: as width grows, norms drift differently, so optimal LR moves. Fixed norm gives better but not perfect transfer, and students test this in the assignment.

### Wrap-up [01:16:40–01:18:35]
- In one-pass training, weight decay mainly controls the effective LR, so do not let it drift, and weight decay and LR can partly substitute for each other.
- Part 1 gave theory intuition with a limited domain, and part 2 an empirical route from a norm curve to a new optimizer. Hyperball is deep-learning-specific, so it cannot be applied to an arbitrary optimization problem. Closing line, borrowed from Grosse's lecture notes: deep learning science is hard because it is difficult to know the right phenomenon and model.

## Notable Quotes
- "We're gonna ignore this entire literature, because it turns out that you can do much, much better if you're willing to do very practical but very ugly things." [02:30]
- "You're not looking for optimizers that will get you small excess error, you're looking for optimizers that will get you to the statistically indistinguishable regime as quickly as possible." [14:49]
- "Noise only ever hurts you. You can think of noise as always strictly increasing the steady state term." [52:18]
- "In the one-pass setting, what weight decay is primarily doing is controlling the effective learning rate of your optimization process." [01:16:54]
- "It's not that the math is not useful, it's that it's sometimes useful." [19:56]

## Concepts Introduced
- [[Noisy Quadratic Model]] — a diagonalized quadratic with Gaussian gradient noise whose coordinates decouple, and which gives closed-form predictions for batch, momentum and preconditioning
- [[Steady-State Risk]] — the noise-driven loss floor $\alpha c_i/(2B(2-\alpha h_i))$ that LR and batch trade against convergence speed
- [[Maximum Stable Learning Rate]] — the $2/h_{\max}$ stability wall on a quadratic that creates the critical batch size
- [[Critical Batch Size]] — the batch size past which the LR cannot grow further, so extra batch has diminishing returns
- [[Momentum]] — heavy-ball accumulation that raises the effective step size, which helps only at large batch
- [[Overdamped and Underdamped Momentum]] — the two momentum regimes, with the best rate at the transition and the overdamped coordinate limiting convergence
- [[Preconditioning]] — rescaling gradients with a PSD matrix (here $P=H^p$), which trades faster convergence for a higher noise floor
- [[Adam Optimizer]] — momentum plus second-moment preconditioning, roughly sign SGD for steady gradients
- [[Decoupled Weight Decay]] — the "W" in AdamW: decay applied directly in the update, bypassing momentum and preconditioner
- [[Scale Invariance]] — loss independent of a weight matrix's scale because of downstream normalization, so gradients are tangent to the sphere
- [[Weight Norm Equilibrium]] — the balance between norm growth from tangent steps and shrinkage from weight decay
- [[Effective Learning Rate]] — the angular step size $\eta/\|\theta\|^2$ for scale-invariant weights, which drifts with the norm
- [[Weight Decay Scheduling]] — Defazio's proposal to scale weight decay with the learning rate so the norm equilibrium stays static
- [[Hyperball Optimizer]] — wrapper that projects the update and weights onto a fixed-radius sphere to pin the norm and effective LR
- [[Optimizer-Architecture Codesign]] — architectures that are easy to optimize and optimizers that exploit their invariances evolve together

## Connections to Other Lectures
- **Lecture 01 and 03:** the learning-rate and batch-size sweeps, critical batch size and warmup/decay from assignment 1 are explained here by the NQM trade-off; lecture 03's tuning practice assumes this noise-versus-curvature picture.
- **Lecture 04 (quiz review: basics):** the quiz-1 norm-growth curve that opens part 2 is explained by norm invariance and equilibrium here.
- **Lecture 06 (muP and Muon):** per-layer LR and init, and the choice of preconditioner, are the explicitly deferred questions. Hyperball wraps Muon as well as AdamW.
- **Lecture 07 (quiz review: optimization 1):** tests the momentum, batch and weight-decay predictions derived here.
- **Lectures 08-09 (loss landscapes, edge of stability):** the jagged high-LR behavior that a quadratic cannot explain is picked up there, together with annealing the LR to drop the steady-state term.
- **Lectures 11-12 (signal propagation):** the norm-everywhere architecture and init scale used for the Hyperball radius.
- **Other courses:** CS336 (systems and big batches, "add norms everywhere"). cme295 covers the AdamW and layer-norm basics if present.

## Open Questions
- How far do the NQM phase diagrams (momentum versus batch) hold for LLMs? The speaker would bet on the batch-size predictions but much less on the full phase diagrams.
- Does fixing the norm give true learning-rate transfer across width? The lecture says better but not perfect, and leaves it to the assignment.
- Which norm is best for the projection? The Frobenius (sphere) norm looked best in the cited evidence, but this is only roughly settled.
- Why do high-LR trajectories look noisy while still converging fast, if not a quadratic effect?
- Weight decay has other roles (Jacobian-norm regularization) besides effective-LR control, and how to separate them is left open.
