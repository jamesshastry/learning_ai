---
type: Lecture Notes
title: "Optimization 1: muP & Muon"
course: CS 312 Deep Learning Alchemy
university: Stanford
lecture_id: "06"
video: https://youtube.com/watch?v=bZCbIoeY1fQ
slide_url: https://deep-learning-alchemy.github.io/assets/slides/lecture_04.pdf
tags: [mup, muon, abc-parametrization, ntk, feature-learning, learning-rate-transfer, newton-schulz, spectral-optimizers, scaling-limits]
timestamp: 2026-10-06T00:00:00Z
---

# Optimization 1: muP & Muon

**Course:** CS 312 Deep Learning Alchemy
**Video:** [YouTube](https://youtube.com/watch?v=bZCbIoeY1fQ)
**Slides:** [PDF](https://deep-learning-alchemy.github.io/assets/slides/lecture_04.pdf)

## TL;DR
The lecture asks why learning rates have to change with model size, and answers with a deliberately crude "leading-order exponent" analysis of a deep MLP as width goes to infinity. We want a limit that is both stable (activations $\Theta(1)$, logits $O(1)$ throughout training) and nontrivial (logits actually change at constant scale, i.e. feature learning). The NTK limit is stable but learns no features. Scaling three knobs per layer (output multiplier $n^{-a_l}$, init scale $n^{-b_l}$, learning rate $n^{-c_l}$) gives the abc-parametrization, and the constraints on $(a,b,c)$ recover Kaiming init and muP. The second half flips the viewpoint: instead of rescaling hyperparameters to control activation change, choose the update itself to be an isometry. Steepest descent under the operator norm gives idealized Muon ($-\rho UV^\top$), which is made practical with momentum, Newton-Schulz iteration instead of an SVD, and AdamW for non-matrix parameters. The lecture ends by questioning the clean story: the real Muon quintic does not converge to singular values of 1.

## Key Takeaways
- **Stability alone is not the goal.** A network can be perfectly stable with zero learning rate or zero init. The goal is stability plus nontriviality: activations stay $\Theta(1)$ while the change in logits is $\Omega(1)$ at some step.
- **The NTK limit is the cautionary example.** With a $1/\sqrt{m}$ output scale and $O(1)$ learning rate, weights barely move as width grows, so the model is a linearized kernel regression around init. It learns no features (near-0% on word-analogy tests, no semantic structure in the embeddings).
- **abc-parametrization turns scaling into bookkeeping.** Per layer, the multiplier is $n^{-a_l}$, init is $W_l\sim\mathcal N(0,n^{-2b_l})$, and the learning rate is $\propto n^{-c_l}$. Stability and nontriviality become linear inequalities on $(a,b,c)$ plus alignment exponents $(\alpha,\omega,u)$.
- **Kaiming init falls out as a special case.** The init-stability conditions are $a_1+b_1=0$ and $a_l+b_l=\tfrac12$ for hidden layers. Kaiming picks $a_l=0$, $b_l=\tfrac12$, so it is already activation-stable at initialization.
- **The update-alignment exponents matter, and they drift.** If weights and activations were independent, the products scale like $\sqrt n$ (exponent $\tfrac12$). If fully aligned they scale like $n$ (exponent 1). Measured alignment starts at 0.5 and rises during training to somewhere between 0.5 and 1, so there is no single right choice.
- **muP gives learning-rate transfer and stability across width.** With per-layer learning rates set by the exponents, the optimal learning rate stays put as width grows, logit and embedding deviations behave the same at every width, and results beat a single global learning rate.
- **Muon is the "choose the update" version of the same idea.** Take the SVD of the (momentum) gradient, drop the singular values, and step along $UV^\top$. Newton-Schulz makes this matmul-only and fast on GPUs. It wins at nanoGPT-speedrun scale and in Kimi's large-scale runs. But real Muon's quintic coefficients don't have a fixed point at 1, and other spectral transforms work too, so "unit singular values" is not the whole story.

## Detailed Notes

### Motivation: Optimization in the Infinite-Width Limit [00:00–04:22]
- Two themes today: parametrization and preconditioning. Both are about scaling, where the stakes rise as models get bigger.
- So far the course has treated this empirically: fit power laws for optimal learning rate and batch size against FLOPs. Today asks for a mechanistic explanation of why learning rates must change at all.
- Game plan: (1) write a very simple model of training, much like the NQM; (2) list its knobs; (3) study scaling limits of the toy model; (4) specialize to transformers and extract rules of thumb.
- The lecture follows Everett et al. 2024 (Google; a huge sweep over scaling exponents, with a readable appendix B on the derivation) rather than Greg Yang's Tensor Programs V, which the instructor used in CS336. The instructor says this is the third year of teaching muP and the first exposition they are happy with.

### The Toy Model and the Goal: Stable and Nontrivial [04:22–11:14]
- Only width $n\to\infty$ is scaled ("width muP"). Depth, number of steps, input norm and loss gradients are all held $O(1)$ (fixed tokenizer, so inputs do not grow with width).
- Model: a stack of MLP layers $z_l = n^{-a_l}\,W_l\,\phi(z_{l-1})$ ending in a readout at layer $L+1$ that produces logits. The first and last matrices are $n\times d$ / $d\times n$, and the hidden ones are $n\times n$.
- **Stable:** activations $z_t=\Theta(1)$ and logits $O(1)$ for every step $t$. Logits may shrink but must not grow with width.
- **Nontrivial:** the change in logits $\Delta z=\Omega(1)$ at some step. This is a very weak condition, but it rules out zero init and zero learning rate.
- **NTK aside.** Two-layer net $f=\frac1{\sqrt m}\sum_i a_i\phi(w_i^\top x)$ with $O(1)$ learning rate. Weights move by only $O(m^{-1/2})$-type amounts, the model is a local expansion of init, and it reduces to regression on features $\nabla_\theta f(x)$. This excited theorists, but the first layer is nearly constant and experiments (from the Yang muP paper) show an NTK-limit embedding learns no semantic structure. Stability is not the be-all-end-all.

### abc-Parametrization [11:14–16:17]
- Three knobs per layer: output multiplier $n^{-a_l}$, initialization $W_l\sim\mathcal N(0,n^{-2b_l})$, and per-layer learning rate $\eta_l\propto n^{-c_l}$ (times a width-independent base learning rate).
- The question: are there stable, nontrivial limits if we manipulate $(a,b,c)$? That is the premise of muP-style methods.
- Two motivations given in Q&A. The physicist's: natural limits should not degenerate at infinity, since the parametrization is arbitrary and only predictions matter. The engineer's: tune a base learning rate at small width and have hidden exponents carry it to large width (hyperparameter transfer).

### Warmup: Activation Stability at Initialization [16:17–22:39]
- Notation: $z=O(n^{-e})$ means RMS entry size scales like $n^{-e}$. All derivations are induction: prove one step, then bootstrap.
- **Base case.** $z_1 = n^{-a_1}W_1x$ with $x=O(1)$ and $W_1$ having entry std $n^{-b_1}$. A vector product over a fixed dimension $d$ gives $z_1=O(n^{-a_1-b_1})$, so we need $a_1+b_1=0$.
- **Inductive case.** If $z_{l-1}$ has RMS $O(1)$, then $z_l = O(n^{-a_l-b_l+1/2})$, because an $n\times n$ Gaussian times a vector sums over $n$ terms and gives a $\sqrt n$ factor. So we need $a_l+b_l=\tfrac12$.
- The readout layer only needs $a_{L+1}+b_{L+1}\ge\tfrac12$, because logits only need to be $O(1)$, not $\Theta(1)$.
- **Kaiming check.** Kaiming/He init has $W\sim\mathcal N(0,2/D_{in})$: no output multiplier ($a_l=0$) and $b_l=\tfrac12$ from the init scale. This satisfies the hidden-layer condition, which is the "standard" stability result recovered as the easy case.
- Sketchy steps are flagged openly: the nonlinearity is ignored (a ReLU zeroes about half the entries, a constant factor), and upper bounds suffice for stability but $\Theta$ claims need lower bounds too.
- Still missing: stability throughout training, and nontriviality.

### Gradients at Init and Dynamics During Training [22:39–35:30]
- **Gradients.** Backprop through the same chain just transposes matrices, so the same $\sqrt n$ arguments apply backwards. Assuming a loss with $\partial L/\partial W_{L+1}=\Theta(1)$, the gradient to layer $l$ is $O(n^{-g_l})$ with $g_l=a_{L+1}+b_{L+1}+\sum_{i>l}(a_i+b_i-\tfrac12)+a_l$. There is no $b_l$ term, since we differentiate with respect to $W_l$. Given init stability, the middle terms cancel, leaving constraints $g_l=a_l+a_{L+1}+b_{L+1}$ and $g_{L+1}=a_{L+1}$.
- **Optimizer model.** Track only coarse behavior. SGD: $\Delta W_l\sim$ gradient size times learning rate, i.e. $O(n^{-g_l-c_l})$. Adam: roughly sign-SGD, entries $\pm1$ so the update is $O(n^{-c_l})$ regardless of gradient size.
- **Decomposing the activation change.** With $z_l^t=(W_l^0+\Delta W_l)(z_{l-1}^0+\Delta z_{l-1})$ scaled by $n^{-a_l}$, there are four terms. The first (init times init) is already controlled. The other three are $W^0\Delta z$, $\Delta W\,z^0$ and $\Delta W\,\Delta z$.
- Each of the three gets an **alignment exponent** ($\omega_l$, $\alpha_l$, $u_l$) measuring how much larger the matrix-vector product is than the naive product of the two sizes. $r_l$ denotes the exponent of $\|\Delta z_l\|$.
- **Layer 1.** Need $n^{-a_1}\Delta W_1x=O(1)$. For Adam this gives $a_1+c_1\ge0$.
- **Hidden layer $l$.** The three terms scale as $n^{-1/2-r_{l-1}+\omega_l}$, $n^{-a_l-c_l+\alpha_l}$ and $n^{-a_l-c_l-r_{l-1}+u_l}$. Each must be $O(1)$: $\tfrac12+r_{l-1}-\omega_l\ge0$, $a_l+c_l-\alpha_l\ge0$, $a_l+c_l+r_{l-1}-u_l\ge0$.
- **Final logits.** Same three constraints, with $\tfrac12$ replaced by $a_{L+1}+b_{L+1}$ since there is no automatic $\tfrac12$ cancellation.
- **Intuition for the alignment exponents (also in the assignment handout).** Independent random vectors: product scales as $\sqrt n$, exponent $\tfrac12$. Fully aligned: scales as $n$, exponent 1. Expect values in $[\tfrac12,1]$.
- **Caveat on "physics math."** The analysis adds orders of magnitude as if leading terms never cancel (e.g. $n+\log n - n=O(\log n)$). It assumes terms are "orthogonal enough." Cancellation matters most for nontriviality, where a surviving lower-order term would mean no learning. Doing this rigorously would require constants that are intractable to compute. A student asks about assuming $W$ and $W^\top$ independent. The instructor says the dynamics step does need that and the gradient step probably does not.

### Nontriviality and the Valid Parametrizations [38:50–47:25]
- Nontriviality: make at least one of the three logit-change terms $\Theta(1)$. With no cancellation, the logits then move at constant scale.
- Together this gives a large table of constraints on $(a,b,c)$ and $(r,\alpha,\omega,u)$. We set $r_l=0$ for maximal feature learning and choose alignment values by hand.
- Everett et al. tabulate valid parametrizations in two modes. **Full alignment:** $\alpha=u=1$. **No alignment:** $\alpha=u=\tfrac12$ (the random-matrix regime). Canonically $\omega=\tfrac12$.
- **Which alignment to pick?** The measured alignment starts at 0.5 at init (nothing is correlated yet), then rises as gradients correlate weights with activations, and varies by layer. It stabilizes between 0.5 and 1, not at 1. Nobody dynamically adjusts it, partly because measuring it is annoying. The instructor jokes that "it's all a lie," then says the point is that the right assumption is unclear.

### Empirical Results: muP, Transfer, and Per-Layer Learning Rates [41:55–49:14]
- muP (Greg Yang and others, from the Tensor Programs line) is one specific point in the abc family. The original paper's toy-model plots show learning rate transfer across width, and logits, attention logits and input embeddings deviate from init the same way at every width, whereas under standard parametrization wide and narrow networks behave very differently.
- Everett et al. show a stable optimal learning rate over a huge range of width. Before this, the standard parametrization was believed to have inherently drifting learning rates. With correctly scaled per-layer learning rates, many parametrizations (and different optimizers) work well.
- It is **not** true that muP is always best. But respecting the exponents (per-layer learning rates) does better than one global learning rate, and most parametrizations perform similarly once they do.
- Recap: we want stability and feature learning together, and the method is rough order-of-magnitude calculation rather than solving the system. This links to the NQM lecture, which also aimed for macroscopic behavior rather than exact analysis.

### From muP to Muon: Choosing the Geometry of the Update [49:14–54:22]
- Reframe: instead of tuning scaling constants so that $\Delta z=\Theta(1)$, pick parameter updates from a ball in which activations stay controlled. This is one justification for Muon and related spectral optimizers.
- Gradient descent as a proximal step: $\theta_t=\theta_{t-1}+\arg\min_{\Delta\theta}\ \langle g_t,\Delta\theta\rangle+\frac1{2\eta}\|\Delta\theta\|_2^2$, a linearization plus an $\ell_2$ neighborhood. The questions: why $\ell_2$ in parameter space (related to preconditioning), and why not move a fixed amount (a hard trust region)?
- muP says one of the three terms in $\Delta z_l$ is directly controllable by the optimizer: $n^{-a_l}\Delta W_l z_{l-1}$. If $\Delta W_l$ is an isometry (all singular values 1), it just preserves the norm of $z_{l-1}$.
- So solve $\Delta W_t=\arg\min_{\|\Delta W\|_{op}\le\rho}\langle G,\Delta W\rangle_F$. By operator/nuclear norm duality, with $G=U\Sigma V^\top$, the solution is $-\rho UV^\top$.
- **Idealized Muon:** for each matrix parameter, $W_t=W_{t-1}-\rho UV^\top$ (matrix learning rate $\rho$). For each scalar parameter (e.g. RMS gains), $W_t=W_{t-1}-\eta G$ with scalar learning rate $\eta$. It is "not a reasonable algorithm, just the idea of Muon."

### Practical Muon and Newton-Schulz [54:22–01:00:00]
- Three changes from the idealized version: (1) use momentum $B_t$ rather than the raw gradient, since momentum helps at large batch; (2) replace SVD (very expensive mid-training) with Newton-Schulz iteration (5 steps, "Newton-Schultz-5" on the slide); (3) use AdamW, not SGD, for the many remaining scalar parameters. The pseudocode is from Keller Jordan's blog.
- **Newton-Schulz.** Assume square $G$ for simplicity. Then $G(G^\top G)^{-1/2}=UV^\top$, because on a singular value $\lambda$ it computes $\lambda\cdot\lambda^{-1}=\mathrm{sign}(\lambda)$. The inverse square root is itself computed by a fixed-point iteration, in the cubic form $Y_{k+1}=\tfrac12 Y_k(3I-(G^\top G)Y_k^2)$. Plugging in the solution returns itself, so it is a fixed point, and one multiplication by $G$ finishes. It is all matmuls, so it is fast on GPUs.
- The real Muon uses a **quintic** $Y_{k+1}=Y_k\,(aI-b(G^\top G)Y_k^2+c((G^\top G)Y_k^2)^2)$ with non-standard coefficients (the slide's quintic is written with a few notational variants).
- **Evidence it works.** Keller Jordan (previously CIFAR-10 speedruns) showed wall-clock wins on the nanoGPT speedrun and scaled the result up. Many fancier optimizers fail on wall clock because of SVD-like costs. The Kimi paper ("Muon is Scalable for LLM Training") shows large gains at scale, and Kimi K2 trains with Muon.
- **Kimi's practical patches:** (1) add AdamW-style weight decay into the Muon update, since weight norms still need control; (2) scale updates by matrix shape for rectangular matrices and multiply by about 0.2 so Muon's RMS update matches AdamW's average step size, letting one learning rate serve both. The K2 report also adds QK-clip and other stabilizers to prevent Muon blow-ups.

### Why Does Muon Work? Questioning the Story [01:00:00–01:08:44]
- The operator-norm argument is close to Bernstein and Newhouse's analysis of Shampoo (descent in a spectral-norm geometry, related to the Stiefel manifold). Keller Jordan's own blog is more empirical: gradient updates are very low rank, and Muon forces full rank by discarding singular value magnitudes. The instructor flags the tension between clean math and "alchemical" empirical intuition.
- **The quintic doesn't converge to 1.** On a plot of input vs. output singular value, classic Newton-Schulz has a fixed point at 1 and pulls values toward it, but slowly: after 5 steps small singular values are still far from 1. Muon's tuned quintic amplifies small values rapidly and then oscillates around 1 with no fixed point there. It acts like "shoving unloved directions up near 1."
- **Related empirical work.** Applying a power $\sigma^p$ times the sign, $p=0$ is exact Muon but an intermediate power (about $\tfrac12$ here) is slightly better. Another paper falsifies perfect spectral whitening by randomizing the singular values or transforming them by curves that don't map to one (named Con and Freon in the transcript), and these still behave Muon-like. The consistent finding is that boosting small singular values matters, while exact unit step size in operator norm does not.
- **Course takeaways for the optimization unit:** (1) identify the core phenomena (weight norms, feature updates, singular values); (2) pick the right model/abstraction (NQM, norm-invariant loss, scaling limits); (3) know where the theory breaks. The NQM would never suggest Muon, so you have to look at matrix spectra instead.

## Notable Quotes
- "Stability alone is not enough. Stability just means that you don't blow up, doesn't mean you train." [07:18]
- "There are stable limits that are not useful at all. This is why we really, really need to care about non-triviality." [10:59]
- "Idealized Muon is not a good or reasonable algorithm, it's just like the idea of Muon." [52:53]
- "Maybe the thing that's most consistent across these papers is that it is important to take our unloved small singular values and to boost them up to be very big." [01:06:42]
- "I don't want you to overfit on this story or even any aspect of today's lecture, because there's many aspects of today's story that are broadly accurate, but they're not perfect." [01:07:22]

## Concepts Introduced
- [[Maximal Update Parametrization]] — scaling rules for init, multipliers and per-layer learning rates that keep training stable and feature-learning as width grows
- [[ABC Parametrization]] — per-layer multiplier $n^{-a}$, init scale $n^{-b}$ and learning rate $n^{-c}$; muP is one choice
- [[Neural Tangent Kernel]] — the stable but lazy infinite-width limit where weights barely move and no features are learned
- [[Feature Learning]] — constant-scale change in activations and logits as width grows, the nontriviality requirement
- [[Activation Stability]] — keeping activations $\Theta(1)$ across width at init and during training
- [[Weight-Activation Alignment]] — exponents (0.5 random to 1 fully aligned) describing how large matrix-vector products grow
- [[Leading-Order Scaling Analysis]] — order-of-magnitude exponent bookkeeping that ignores constants and cancellations
- [[Learning Rate Transfer]] — optimal learning rate stays fixed across widths under muP
- [[Weight Initialization]] — Kaiming/He init as the activation-stable special case ($a=0$, $b=\tfrac12$)
- [[Operator Norm Steepest Descent]] — proximal step with an operator-norm ball, giving a $UV^\top$ update
- [[Muon Optimizer]] — spectral optimizer that orthogonalizes momentum updates with Newton-Schulz and uses AdamW for scalars
- [[Newton-Schulz Iteration]] — matmul-only fixed-point iteration approximating $G(G^\top G)^{-1/2}$
- [[Muon Update RMS Matching]] — Kimi's weight decay and shape/0.2 scaling to align Muon's step size with AdamW
- [[Singular Value Boosting]] — the view that Muon's value is lifting small singular directions, not exact whitening
- [[Momentum]] — used in Muon on the gradient before orthogonalization
- [[Weight Decay]] — added to Muon at scale to control weight norms

## Connections to Other Lectures
- **Lecture 05 (Noisy Quadratic Model, Momentum & Weight Decay):** same "simple model plus leading-order reasoning" style, the same momentum and weight norm control, and the closing remark that the NQM cannot suggest Muon.
- **Lecture 07 (Quiz Review: muP, Momentum & Weight Decay):** quizzes the alignment exponents and muP scaling derived here.
- **Lecture 03 (Hyperparameter Tuning & Scaling Laws):** empirical power-law fits of optimal learning rate, which muP replaces with a first-principles scaling.
- **Lectures 11-12 (Signal Propagation):** extend the init-stability argument to depth and time.
- **Lecture 18 (Quiz Review: Generalization):** Muon compared against AdamW and other optimizers.
- **cs336:** the instructor's earlier muP exposition (via Greg Yang's paper) in that course.

## Open Questions
- Which alignment regime ($\tfrac12$ vs. 1) should one assume, given that measured alignment changes during training and by layer? Could it be adapted dynamically?
- How much does the no-catastrophic-cancellation assumption hide, and when does it fail?
- The analysis scales only width. How do depth, batch size and training length enter?
- Why does Muon's non-convergent quintic work as well as exact orthogonalization, and is boosting small singular values the real mechanism?
- Would a power such as $\sigma^{1/2}$, or another spectral transform, be a better default than the sign?
