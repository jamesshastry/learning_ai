---
type: Lecture Notes
title: "Optimization 2: Loss Landscapes & Edge of Stability"
course: CS 312 Deep Learning Alchemy
university: Stanford
lecture_id: "09"
slide_url: https://deep-learning-alchemy.github.io/assets/slides/lecture_06.pdf
tags: [optimization, sharpness, edge-of-stability, central-flow, rmsprop, momentum, sharpness-aware-minimization, generalization, loss-landscape]
timestamp: 2026-10-15T00:00:00Z
---

# Optimization 2: Loss Landscapes & Edge of Stability

**Course:** CS 312 Deep Learning Alchemy
**Slides:** [PDF](https://deep-learning-alchemy.github.io/assets/slides/lecture_06.pdf)

*Notes generated from slides only; no lecture recording was available.*

## TL;DR
The second loss-landscape lecture is about sharpness, the top Hessian eigenvalue. On a quadratic, gradient descent is stable only while sharpness stays below $2/\eta$. Deep networks do not diverge when sharpness reaches that threshold. They hover at it, the "Edge of Stability" (EoS), because oscillation along the top eigenvector produces a third-order term that pushes sharpness back down (self-stabilization). The lecture follows Cohen and Damian's Central Flows tutorial. A time-averaged ODE, the central flow, tracks the true trajectory and captures the "river" direction of the river-valley picture. The analysis is then extended to momentum, minibatch noise, and (Scalar) RMSProp, where an "effective sharpness" stabilizes at 2. The last third asks whether sharpness also matters for generalization when data rather than steps is the constraint. The evidence is mixed. The lecture ends with Sharpness-Aware Minimization (SAM) and its uses.

## Key Takeaways
- **The quadratic stability rule is only a starting point.** For $\tfrac12 S x^2$, GD is stable iff $S < 2/\eta$. In many dimensions every Hessian eigenvalue must stay below $2/\eta$ (the same condition as the per-eigenvalue learning-rate bound in the noisy quadratic model). Real networks cross this line, oscillate, and then recover instead of blowing up.
- **Training sits at the Edge of Stability.** In full-batch GD the loss goes down non-monotonically while sharpness rises (progressive sharpening) until it reaches $2/\eta$, then equilibrates there. A different learning rate gives a correspondingly different plateau. Several top eigenvalues can reach the threshold at once.
- **Self-stabilization comes from the third-order Taylor term.** Writing $w=\bar w+xu$ with $u$ the top eigenvector, the oscillation contributes $\tfrac12 x^2\nabla S(\bar w)$ to the gradient. That is an implicit sharpness penalty with effective step $\tfrac12\eta x^2$, so GD itself drives sharpness down.
- **Central flow models the time-averaged iterate, not the raw one.** $\dot w=-\eta[\nabla L+\tfrac12\sigma^2(t)\nabla S]$, where $\sigma^2$ is chosen so that sharpness stays constant: $\sigma^2=2\langle-\nabla L,\nabla S\rangle/\|\nabla S\|^2$. Gradient flow is accurate before EoS but keeps raising sharpness afterward. The central flow does not.
- **Momentum, batch size and adaptivity move the threshold.** Full-batch momentum raises the sharpness threshold by a factor $1+\beta$. In the noise-dominated small-batch regime it lowers it. For Scalar RMSProp the quantity that stabilizes at 2 is the effective sharpness $\eta S/\sqrt{\nu_t}$.
- **RMSProp adapts and also regularizes.** It holds the effective step at about $2/S$ without computing the Hessian, and the oscillations it induces also reduce sharpness. A larger learning rate raises step size only indirectly, through more sharpness reduction. It is first-order and does not behave like Newton's method.
- **Flat minima may or may not generalize.** Large sweeps of generalization measures favor sharpness (0.516 correlation in the 2187-model sweep), but later work finds weak or negative correlation, and sharpness is not reparameterization-invariant. SAM optimizes it directly, works best with label noise and small batches, and is useful mainly as a mental model, for example for fine-tuning-friendly pretraining.

## Detailed Notes

### Framing: why sharpness [slides 1–3]
- One logistics-style point carried over from the assignments: plan experiments in natural language (hyperparameters and which relationships to plot), delegate implementation and monitoring to models, and always pre-register the expected outcome. A prediction made before a run is what makes each experiment useful practice.
- Agenda: (1) how sharpness evolves in training (full-batch GD first, then modern optimizer components, following centralflows.github.io by Jeremy Cohen and Alex Damian), (2) how sharpness affects performance when limited by data (this touches the Generalization unit), (3) optimizing sharpness directly.

### The quadratic picture and where it breaks [slides 4–13]
- On $f(x)=\tfrac12 Sx^2$, GD gives $x\leftarrow(1-\eta S)x$, so training diverges when $S\ge 2/\eta$. In many dimensions this means every Hessian eigenvalue must stay below $2/\eta$, or that direction oscillates.
- Naive prediction for deep nets: sharpness always stays below $2/\eta$, and exceeding it means divergence.
- Observed in a short run: when sharpness crosses $2/\eta$ the loss spikes and the weights oscillate along the top eigenvector, as on a quadratic. Unlike a quadratic, with enough oscillation **sharpness drops back below the threshold** and training continues.
- In the full run, loss decreases inconsistently while sharpness equilibrates around $2/\eta$. At a different learning rate the plateau moves to the corresponding $2/\eta'$. Conclusion: GD hovers at the Edge of Stability.
- The spikes are exaggerated because of full-batch GD. SGD shows similar behavior with a different threshold (Jastrzebski et al., 2018). Problem 3 of the assignment studies EoS in the minibatch regime.

### Self-stabilization (informal derivation) [slides 14–16]
- Write the oscillating iterate as $w=\bar w+xu$ with $u$ the top eigenvector and $\bar w$ the center.
- Second-order expansion: $\nabla L(\bar w+xu)=\nabla L(\bar w)+xH(\bar w)u+O(x^2)=\nabla L(\bar w)+xS(\bar w)u+\dots$ This is the quadratic model. The step moves against $u$ with a growing amplitude when $S$ is large, hence oscillation.
- Third-order expansion adds $\tfrac12x^2\nabla_{\bar w}[u^\top H(\bar w)u]=\tfrac12x^2\nabla S(\bar w)$. The bracket is the curvature along $u$, i.e. the eigenvalue, so this is gradient descent on sharpness with effective step size $\tfrac12\eta x^2$. Larger oscillations mean stronger sharpness reduction, which is the feedback loop that stabilizes things.
- With several eigenvalues, multiple eigenvalues eventually reach the threshold and oscillate there.

### Gradient flow vs. central flow [slides 17–25]
- **Gradient flow** ($\dot w=-\nabla L(w)$, the continuous-time limit of GD) tracks training well before EoS. After it, gradient flow keeps increasing sharpness and diverges from empirics.
- **Central flow:** decompose $w_t=w(t)+x_tu(t)$ (time-averaged iterate plus oscillation along the top eigenvector). Taking expectations with $\mathbb E[x_t]=0$ kills the oscillation term and leaves $\mathbb E[\nabla L(w_t)]\approx\nabla L(w(t))+\tfrac12\mathbb E[x_t^2]\nabla S(w(t))$.
- This is the ODE $\dot w=-\eta\,[\nabla L(w)+\tfrac12\sigma^2(t)\nabla S(w)]$ with unknown penalty strength $\sigma^2(t)$.
- Closing the system: at EoS the time-averaged sharpness stops changing, so require $dS/dt=0$. By the chain rule, $dS/dt=\langle\nabla S,-\eta\nabla L\rangle-\tfrac12\eta\sigma^2\|\nabla S\|^2$. Setting it to zero gives the unique solution $\sigma^2(t)=2\langle-\nabla L,\nabla S\rangle/\|\nabla S\|^2$. The proof sketch is: assume some ODE describes the average, show only one is consistent, check it empirically.
- The central flow tracks the empirical trajectory closely, extends to multiple eigenvectors tracked separately, and can follow variation in individual predictions.

### River-valley reading [slides 26–28]
- Because the central flow is the time-averaged trajectory, it corresponds to the river direction. It reveals hidden progress made without annealing, and even the loss one would see if one annealed.
- Two movements overlap: wall-to-wall oscillation (driven by high sharpness) and vertical motion down the valley due to the changing sharpness (driven by oscillating sharpness).
- Summary: quadratics say divergence beyond a threshold. Real nets implicitly regularize sharpness to avoid it. Tracking time-averaged parameters gives a flow that makes correct predictions.

### Momentum and minibatch noise [slides 29–33]
- Missing ingredients in the basic EoS story: momentum, minibatch SGD, adaptive optimizers. Heavy-ball form: $v_{t+1}=\beta v_t+g_t$, $w_t=w_t-\eta v_{t+1}$.
- **Full batch.** Near the threshold the gradients alternate wall to wall, so they accumulate as $g-\beta g+\beta^2g-\dots=g/(1+\beta)$. At the same learning rate the stable sharpness therefore increases by a factor $1+\beta$ (threshold $2(1+\beta)/\eta$).
- **Small batch (noise-dominated, near-independent gradients).** Variances add, $\mathrm{Var}(\sum\beta^kg_{t-k})\approx\mathrm{Var}(g)/(1-\beta)$ in the slide's notation, so momentum increases effective noise and decreases the sharpness the process can sustain.
- Two regimes: **large batch, momentum raises sharpness; small batch, momentum lowers it.** Related references on the slides: A Walk with SGD, "Momentum Further Constrains Sharpness at the Edge of Stochastic Stability" (Andreyev et al., 2026), and EoS with zeroth-order noise (Song et al., 2026).

### Scalar RMSProp: effective sharpness [slides 34–46]
- Scalar RMSProp is Adam without momentum and without per-parameter adaptivity: $\nu_t=\beta_2\nu_{t-1}+(1-\beta_2)\|\nabla L(w_t)\|^2$, $w_{t+1}=w_t-\tfrac{\eta}{\sqrt{\nu_t}}\nabla L(w_t)$.
- The step size is $\eta/\sqrt{\nu_t}$, so oscillation sets in when $S>2\sqrt{\nu_t}/\eta$. The right invariant is the **effective sharpness** $\eta S/\sqrt{\nu_t}$, which stabilizes around 2, and this is seen empirically.
- Two stabilizers: (1) oscillation lowers $S$ as in GD, (2) oscillation inflates the gradient norm, raising $\nu_t$, which lowers the effective sharpness through the denominator.
- Large $\beta_2$ means $\nu_t$ updates slowly, so self-stabilization is slower and relies more on sharpness reduction than on $\nu$ growth. Long-run, large $\beta_2$ gives lower sharpness and lower $\nu_t$ for the same effective sharpness.
- Central flow for Scalar RMSProp (repeat the GD derivation, adding a second-moment equation): $\dot w=-\tfrac{\eta}{\sqrt\nu}[\nabla L+\tfrac12\sigma^2\nabla S]$ and $\dot\nu=\tfrac{1-\beta_2}{\beta_2}[\|\nabla L\|^2+\sigma^2S^2-\nu]$. The variance schedule is again unique and predictions are good.
- Over training: effective sharpness pinned at 2, raw sharpness grows, effective step size shrinks. RMSProp thus keeps the effective step near $2/S$ without computing $S$, which is one precise sense in which it "adapts to the landscape."
- It is not the only benefit. Each oscillation also reduces sharpness. Ablating the penalty term in the flow shows it reduces sharpness, increases effective step size, and speeds convergence. Resolving a common confusion: a larger LR increases oscillation, hence more sharpness regularization and larger effective step. So LR does matter, but indirectly.

### Coordinate-wise RMSProp and its stationary preconditioner [slides 47–55]
- RMSProp (per-coordinate EMA of squared gradients) is Adam without momentum and is diagonal preconditioning $P=\mathrm{diag}(\sqrt{\nu_t}/\eta)$. Despite the Newton-like folklore it is purely first-order. The loss curve is smooth while individual coordinates oscillate a lot.
- The right object is the effective Hessian $P^{-1}H$, whose eigenvalues show the familiar EoS at 2. A central flow exists for all eigenvalues but has no simple closed form.
- **Stationary preconditioner.** $\bar P(w)=\sqrt{\bar\nu(w)}/\eta$ solves the convex program $\min_{P\text{ diag},P\succeq0}\ \mathrm{trace}(P)+\tfrac1{\eta^2}\|\nabla L\|^2_{P^{-1}}$ s.t. $H(w)\preceq2P$. The constraint is local stability, and the trace term minimizes the sum of inverse effective learning rates (maximize step sizes subject to stability).
- Optimizing only the first term without the diagonal constraint gives $\hat P=\tfrac12H(w)$, i.e. Newton-like Hessian preconditioning. The second term (optimization speed) actively slows training. Putting it into the flow makes training slower, which may be a suboptimal aspect of RMSProp. The comparison clarifies where RMSProp resembles and differs from second-order methods.

### Limits of EoS and the assignment [slides 56–57]
- Less reliable phenomenology for cross-entropy loss, the stochastic setting, modern optimizers such as AdamW, and extremely high learning rates. It is also largely unknown why progressive sharpening happens.
- The assignment asks where sharpness and effective sharpness stabilize as functions of LR, batch size and momentum. Suggested method: write down the EoS and central-flow predictions first, then compare with experiments.

### Sharpness and generalization [slides 58–63]
- Sharpness also matters beyond speed: when samples rather than steps are the constraint, train and validation loss decouple (memorization lowers train loss), as in repeated-data pretraining.
- Folklore: flatter minima generalize better (Hochreiter and Schmidhuber 1997, Dziugaite and Roy 2017, Keskar-style large-batch sharp-minima findings).
- Jiang et al. 2019 ("Fantastic Generalization Measures") over 2187 models: sharpness-magnitude measure $1/\alpha'$ correlates 0.516, sum-of-Frobenius/margin 0.381, PAC-Bayes 0.360, path-norm/margin 0.305, final gradient noise 0.292, Frobenius/spectral 0.243, cross-entropy 0.147, number of parameters $-0.15$.
- Counterpoints: Andriushchenko et al. 2023 find the correlation weak and often negative. Dinh et al. 2017 construct models with extremely sharp global minima, since sharpness is not invariant to reparameterization.

### Sharpness-Aware Minimization and applications [slides 64–70]
- Indirect knobs for lower sharpness: high LR, small batch. Foret et al. 2020 propose **SAM** to optimize it directly: $\min_w L^{SAM}(w)+\lambda\|w\|_2^2$ with $L^{SAM}(w)=\max_{\|\epsilon\|_p\le\rho}L(w+\epsilon)$, i.e. find weights whose whole neighborhood has low loss. In practice the inner adversary is estimated with one gradient step, at the cost of extra compute.
- SAM improves error over SGD across datasets (the paper's Figure 1 shows gains from a few percent up to about 40% on noisy-label CIFAR and fine-tuning). It works best under label noise (Baek et al. 2024) and with smaller per-device batches. Theory shows the sharpness SAM optimizes depends on batch size, and at batch size 1 it minimizes an average-case sharpness instead.
- Application: flatter pretrained minima (via SAM or high LR) can be better starting points for fine-tuning and reduce catastrophic forgetting (Sharpness-Aware Pretraining).
- The slides close with grad-student testimonials ranging from "nerd sniped for 2 years" to "I realized it's not useful," and a summary: sharpness speeds convergence, may or may not improve generalization, it is unclear what exactly SAM optimizes, and sharpness is best used as a mental model for design choices like fine-tuning.

## Concepts Introduced
- [[Edge of Stability]] — GD hovers with sharpness near $2/\eta$ instead of diverging
- [[Sharpness]] — top Hessian eigenvalue of the loss
- [[Progressive Sharpening]] — sharpness rises during early training until reaching the EoS threshold
- [[Self-Stabilization]] — third-order term that reduces sharpness when oscillating
- [[Gradient Flow]] — continuous-time GD limit, accurate only before EoS
- [[Central Flow]] — ODE of the time-averaged trajectory with an implicit sharpness penalty
- [[Effective Sharpness]] — $\eta S/\sqrt{\nu_t}$, which stabilizes at 2 under RMSProp
- [[RMSProp]] — EMA-of-squared-gradient adaptive optimizer analyzed as preconditioned GD
- [[Stationary Preconditioner]] — RMSProp's equilibrium preconditioner given by a convex program
- [[Momentum and Sharpness]] — momentum raises the stable sharpness at large batch and lowers it at small batch
- [[Flat Minima Hypothesis]] — flatter minima generalize better, with mixed evidence
- [[Sharpness-Aware Minimization]] — minimize worst-case loss in a ball around the weights
- [[Gradient Descent]] — baseline optimizer whose stability threshold is $2/\eta$
- [[Learning Rate]] — sets both the EoS threshold and the sharpness regularization strength

## Connections to Other Lectures
- **Lecture 05 (Optimization 1: NQM, momentum, weight decay):** the $2/\eta$ per-eigenvalue bound is the NQM learning-rate condition. The momentum analysis here refines the heavy-ball stability story.
- **Lecture 06 (muP & Muon):** other ways to control effective step size across scale. EoS gives a sharpness-based reading of why LR transfers or fails to.
- **Lecture 08 (Loss Landscapes: basins, river valleys, critical points):** the central flow is the river direction and the oscillation is the wall-to-wall motion of the river-valley model.
- **Lecture 10 (Quiz Review: Optimization 2):** exercises on predicting the sharpness plateau and effective sharpness.
- **Lectures 16–17 (Generalization):** the sharpness-versus-generalization discussion and SAM-based fine-tuning anticipate them.
- **Lecture 03 (Hyperparameter tuning, scaling laws):** LR choice and the instability thresholds there are explained mechanistically here.

## Open Questions
- Why does progressive sharpening happen at all?
- Do the EoS and central-flow predictions survive cross-entropy loss, minibatch noise, AdamW and very large learning rates?
- What does SAM actually optimize, given its dependence on batch size and the lack of reparameterization invariance?
- Is RMSProp's slowing second term in the stationary-preconditioner objective avoidable by a better optimizer?
- When, if ever, does sharpness causally improve generalization rather than merely correlate with it?
