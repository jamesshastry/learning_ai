---
type: Lecture Notes
title: "Architecture 1: Signal Propagation in Depth"
course: CS 312 Deep Learning Alchemy
university: Stanford
lecture_id: "11"
slide_url: https://deep-learning-alchemy.github.io/assets/slides/lecture_07.pdf
tags: [architecture, residual-connections, signal-propagation, normalization, initialization, dynamical-isometry, skipless-transformers, hyper-connections, mhc, depth]
timestamp: 2026-10-22T00:00:00Z
---

# Architecture 1: Signal Propagation in Depth

**Course:** CS 312 Deep Learning Alchemy
**Slides:** [PDF](https://deep-learning-alchemy.github.io/assets/slides/lecture_07.pdf)

*Notes generated from slides only; no lecture recording was available.*

## TL;DR
Deep networks were hard to train for decades, and the lecture asks what makes residual networks fix that and whether the fix can be predicted. Part 1 is empirical: clean identity shortcuts matter, ResNets behave like ensembles of short paths, and stable training does not mean every layer is used. Part 2 returns to muP-style variance tracking, now adding the correlation $c^l$ between two inputs and the end-to-end Jacobian. It gives a phase diagram (ordered vs chaotic, edge at $\chi_1 = 1$), a trainable-depth prediction $\xi_c = -1/\log\chi_1$, and an account of why batch norm, Pre-LN, Post-LN and peri-LN behave differently. Part 3 tests the theory by removing skips: a 10,000-layer plain tanh network, a skipless transformer, and modern variants (hyper-connections, mHC, attention residuals) where "closer to identity" is no longer the whole story.

## Key Takeaways
- **Clean residuals make signal and gradient add straight through.** In ResNet v2, $x_L = x_l + \sum F(x_i)$, so both forward signal and backward gradient have an identity path. Scaling the shortcut by $\lambda$ gives $\lambda^{L-l}$ (a gain of 0.5 fails outright), and 1x1 conv shortcuts, gating and dropout on the shortcut also hurt or fail.
- **Stable does not mean every layer is used.** Residual blocks learn small corrections, with a long tail of tiny contributions. A ResNet unrolls into an ensemble of paths whose lengths are binomial, yet most of the gradient flows through short paths of 5-15 blocks. In 2025 LLMs (LLaMA-2, DeepSeek-7B, Qwen3), removing any single layer past about layer 18 barely moves MMLU.
- **Track two things per layer: magnitude and geometry.** Magnitude is activation variance $q^l$ and gradient variance $\tilde q^l$. Geometry is the correlation $c^l$ of two inputs forward, and the spectrum of the Jacobian backward. The goal is that neither collapses nor explodes across depth.
- **Trainable depth comes from one multiplier.** At $\chi_1<1$ (ordered) all inputs converge to look alike, and at $\chi_1>1$ (chaotic) nothing looks alike. Information crosses depth at $\chi_1=1$, and $\xi_c = -1/\log\chi_1$ acts like a layer half-life. It tracks the trained accuracy boundary on MNIST and CIFAR-10 for SGD and RMSprop.
- **Normalization works largely by shrinking the residual branch.** An unnormalized ResNet block has $\mathrm{Var}(x_l)=(1+\alpha^2)^l$, which is $2^l$ at $\alpha=1$. Batch norm on the branch makes it $1+l$, and $\alpha=1/\sqrt{L}$ gives $(1+1/L)^l\to e$. Norm placement matters (Pre-LN vs Post-LN vs peri-LN) because it changes both the forward scale and where gradients concentrate.
- **Residuals are sufficient but not necessary.** With tanh, small preactivations at init, critical $(\sigma_w,\sigma_b)$ and orthogonal weights, a 10,000-layer plain network trains. A 36-block skipless transformer goes from loss about 7.5 to 2.79 on WikiText-103 with a Cholesky-based attention init, but needs about 5x more iterations than Pre-LN.
- **Identity is a heuristic, not the full answer.** Hyper-connections (multiple residual streams with learned mixing) train faster but can be unstable. Constraining the mixing matrix to be doubly stochastic (mHC, used in DeepSeek-V4) restores stable propagation, and attention residuals start deliberately away from identity and still work.

## Detailed Notes

### Why depth was hard, and the first workarounds [slides 3-8]
- Early deep learning could barely train 5 layers (Glorot and Bengio 2010). Workarounds were non-end-to-end, for example Hinton, Osindero and Teh's stacked Restricted Boltzmann Machines trained greedily layer by layer and then fine-tuned.
- Careful (Glorot) initialization, batch norm and ReLU pushed trainable depth further, but Glorot-style init still struggled at hundreds of layers.
- Even with ReLU, BN and He init, a 34-layer plain net has higher *training* error than an 18-layer one on ImageNet and CIFAR-10, so the failure is purely an optimization issue. With residual connections the ordering reverses: ResNet-34 beats ResNet-18 (25.0 vs 27.9 top-1) with the same layer types.

### Empirical analysis of ResNets: the clean shortcut [slides 9-13]
- ResNet is built from modular residual blocks (cf. transformer blocks). V1 applies ReLU after each merge, and V2 is addition only: $x_L = x_l + \sum_{i=l}^{L-1} F(x_i)$, so gradients and signal both add straight through.
- Shortcut interventions (ResNet v2 paper): scaling by $\lambda$ gives $\lambda^{L-l}$ and fails at 0.5, a 1x1 conv shortcut doubles the error, gating fails unless initialized trivially, and shortcut dropout fails.
- The course's own lecture-1 experiment reproduces this: scaling the shortcut down fails, while Gaussian noise on the shortcut is surprisingly harmless (possibly because of signal-to-noise).
- A clean residual is not the only thing that matters: batch-norm placement can change results substantially.

### Small corrections and short paths [slides 14-18]
- Not all residual layers contribute equally to the stream. Plain networks show roughly uniform dependence, while ResNets show a long tail of small contributions.
- Veit et al. view a ResNet as an unraveled ensemble: with $n$ blocks there are $2^n$ paths, and path length is binomial. Deleting a single block from a ResNet barely hurts (a few spikes, e.g. the downsampling blocks), while deleting one layer of a 15-layer VGG destroys accuracy.
- Gradient per path decays fast with length, so total gradient is concentrated on short paths of 5-15 blocks even though most paths are about 25-30 long.
- The Curse of Depth (Sun et al. 2025) finds the same in LLaMA-2, DeepSeek-7B and Qwen3: past about layer 18, removing any single layer barely changes MMLU. Stable training does not imply all layers are used.

### Signal propagation theory: setup and the phase diagram [slides 19-24]
- Model: $h^l = W^l\phi(h^{l-1}) + b^l$, with $W^l_{ij}\sim\mathcal N(0,\sigma_w^2/n)$ and $b^l_i\sim\mathcal N(0,\sigma_b^2)$. As in muP, track activation and gradient variances $(q^l,\tilde q^l)$.
- New relative to the optimizer lectures: track *geometry*. Forward, $c^l = q^l_{ab}/\sqrt{q^l_{aa}q^l_{bb}}$ is the correlation of two inputs. Backward, the Jacobian $J$ and its spectrum describe how gradients propagate.
- $\chi_1(\sigma_w,\sigma_b)$ is the multiplicative decay or growth rate of the angle between two signals. For $\chi_1<1$ the vectors align within roughly 16 layers (all inputs look alike), for $\chi_1=1$ the angle persists, and for $\chi_1>1$ they spread apart (chaotic).
- Phase diagram in the $(\sigma_w^2,\sigma_b^2)$ plane (Schoenholz et al. 2016): an ordered region, a chaotic region, and a critical boundary curve $\chi_1=1$. Deviations of $q$ from its fixed point decay exponentially in $l$, while the correlation deviations $|c^l_{ab}-c^*|$ decay far more slowly near the boundary (hundreds of layers).
- **Trainable depth:** $\xi_c = -1/\log\chi_1$, like a half-life for layers. Overlaying roughly $6\xi_c$ as dashed curves on trained-accuracy heatmaps (depth $L$ vs $\sigma_w^2$) matches the accuracy boundary for MNIST and CIFAR-10 with SGD and RMSprop, and under varying dropout keep rate.

### Why normalization helps: variance bookkeeping [slides 25-27]
- For a residual stream with branch scale $\alpha$, $\mathrm{Var}(x_l)=(1+\alpha^2)^l$. Unnormalized ($\alpha=1$) this is $2^l$, with batch norm on the branch it is $1+l$ (variance grows linearly, so the norm grows as $\sqrt l$), and with $\alpha=1/\sqrt L$ it is $(1+1/L)^l\to e$. A plain He-init network stays flat.
- Batch norm keeps each branch's contribution $O(1)$ while the stream grows, so each block's *relative* contribution decays with depth, biasing the network toward identity (De and Smith, "Batch Normalization Biases Residual Blocks Towards the Identity Function").
- Pass/fail table (batch-norm-free alternatives): SkipInit with $\alpha=1$ trains at 16 layers but fails at 100 and 1000. Dividing the block by $\sqrt2$ fails at 1000. SkipInit with $\alpha=0$ or $1/\sqrt d$ trains at all depths (about 94% test accuracy at depth 1000, similar to BN). So a small learnable scalar on the branch at init is enough, even without batch norm.

### Pre-LN vs Post-LN vs peri-LN [slides 28-31]
- Pre-LN has a clean residual path and stream variance grows like $l$. Post-LN normalizes the stream, so each block multiplies the identity path by $\|x_l\|/\|x_l+F\|\approx 1/\sqrt{1+\mathrm{Var}F}$, and early signals are repeatedly attenuated by the division.
- At some inits this "repeated division" concentrates gradients at the last layers in Post-LN, while Pre-LN gradients are roughly flat across depth. Xiong et al. link this to Post-LN's need for learning-rate warmup.
- Depth utilization differs: in Post-LN early layers are redundant, in Pre-LN late layers are redundant (angular-distance and single-layer-drop plots on LLaMA-130M). Pre-LN enables deeper models but has limits.
- Peri-LN (norms both before and after the block, as in OLMo and Gemma) controls output growth: Pre-LN variance climbs into the thousands with depth and training, while Post-LN and peri-style stay near 1. One intuition is that pre-norm controls the forward activation behavior and peri-norm also controls the backward pass.
- Other norm-free designs: SkipInit (learnable $\alpha=0$, identity at init), Fixup (zero-init each branch, learnable scalar, shrink the branch so the update size is $O(\eta/L)$), and ReZero (learnable $\alpha=0$).

### Testing the theory: dynamical isometry and a 10k-layer plain net [slides 34-42]
- Hypothesis: controlling activation and gradient magnitudes across depth permits very deep training, and residuals are one easy way to get this. Can non-residual networks (plain convnets, transformer LMs) do it?
- **Dynamical isometry:** consider the end-to-end Jacobian $\partial h^L/\partial h^0$. Its singular-value spectrum says how gradients shrink or explode, and the ideal is a spectrum concentrated near 1. Orthogonal weights give unit Jacobian in the linear toy case.
- Nonlinearity is the bottleneck: even with orthogonal matrices, ReLU spreads singular values (some explode, some vanish), while tanh has a linear region that preserves them.
- Recipe for a 10,000-layer non-residual net (Xiao et al. style): use tanh, keep preactivations small at init (near the linear regime), choose $(\sigma_w,\sigma_b)$ at the critical line, and use an orthogonal-like init. It trains at reasonable speed, but there is no gain past about 1.2k layers because it starts out as essentially a large linear model.
- Further variants: start from a ResNet and remove skips, remove batch norm, use a special scaled leaky ReLU, orthogonal init plus K-FAC. All rely on the same variance and correlation tracking.

### Skipless transformers [slides 43-48]
- Attention alone is contractive: without MLPs or skips (simple attention networks) token representations collapse rapidly, with the correlation $c\to1$.
- Toy model at init: $X_l=A_lX_{l-1}$ with $A=\sigma(QK^\top/\sqrt{d_k}+B)$. The token Gram matrix $\Sigma_l=\frac1d X_lX_l^\top$ unrolls to $\Sigma_L = A_L\cdots A_1\Sigma_0(A_L\cdots A_1)^\top$.
- Control $\Sigma_l$ with a Cholesky factorization $\Sigma_l=L_lL_l^\top$ and set $A_l=L_lL_{l-1}^{-1}$. Then the product telescopes to exactly the target kernel. The real method is more complicated because $L_lL_{l-1}^{-1}$ is not a valid self-attention matrix. The target chosen is a pattern that decays exponentially with token distance.
- Result: a 36-block skipless transformer goes from untrainable (loss about 7.5) to 2.79 on WikiText-103, but skipless E-SPA needs about 5x the iterations to match Pre-LN's training loss. Far from practical, but surprising that it works at all.
- Takeaway: the prescription is "track the end-to-end Jacobian and stay near identity". This is hard (multi-layer, end-to-end) yet tractable (only init and local behavior matter).

### Beyond the identity residual: hyper-connections, mHC, attention residuals [slides 49-58]
- Hyper-connections (ByteDance, ICLR 2025): several residual streams, with learned or data-dependent weights that mix information into and out of the layer. Gating is risky and needs care in the gate weights.
- Training tricks: initialize residual mixing $A=I$ (unit Jacobian), read the layer input from a single stream, and write the output with $B=1$ (equal write into all streams). This reduces to a Pre-LN residual net at init. During learning, constrain the learned matrices near init with a normalized input, $\tanh$ gating and scaled offsets (e.g. $\mathcal A_r(H)=s_\alpha\circ\tanh(\bar H W_r)+A_r$).
- Results: faster OLMoE-1B-7B training (about 1.8x token efficiency at the same loss, with gains improving as the number of streams grows).
- Instability: composed across 60 layers, unconstrained mixing matrices give forward and backward gains that drift far from 1 (backward gain reaches about $10^3$), so gradient magnitudes become uneven.
- Orthogonal mixing would preserve norms and angles but is not what works here. A **doubly stochastic** matrix (rows and columns sum to 1, the Birkhoff polytope) has an eigenvalue of 1 and the rest at most 1, preventing blow-up at the cost of some directions vanishing. mHC (DeepSeek) projects the residual mixing onto this manifold, and the propagation plots in a 27B model become flat near 1. It gives consistent loss gains across compute and token scaling and is used in DeepSeek-V4.
- Attention residuals: each layer takes a softmax-weighted average over earlier layers' outputs, using a learned per-layer query with residual outputs as keys and values. Init is uniform over previous layers (not identity), and softmax can concentrate on a few layers or skip layers ("dead layers"), but it works well in practice.

### Recap [slide 59]
- Residual networks are the core enabler empirically and one of the few things understood theoretically. Variance tracking and end-to-end Jacobians are simple tools because depth-wise layers compose simply. But the theory is not fully predictive (AttnRes, mHC).

## Concepts Introduced
- [[Residual Connection]] — identity shortcut $x_{l+1}=x_l+F(x_l)$ giving signal and gradient a direct path through depth
- [[Residual Stream]] — the running sum of block outputs that every layer reads from and writes to
- [[Ensemble of Short Paths View]] — unraveled ResNet as $2^n$ paths with binomial length, where gradient lives on short paths
- [[Curse of Depth]] — deep LLM layers (past about layer 18) contribute little, so stable training does not mean full depth use
- [[Signal Propagation Theory]] — tracking activation and gradient magnitudes and input-pair correlations across depth at initialization
- [[Edge of Chaos]] — the critical boundary $\chi_1=1$ between ordered and chaotic phases where information propagates
- [[Trainable Depth]] — $\xi_c=-1/\log\chi_1$, a half-life-like depth scale predicting where training fails
- [[Dynamical Isometry]] — end-to-end Jacobian whose singular values stay near 1, enabling very deep plain networks
- [[Jacobian]] — end-to-end layer Jacobian whose spectrum governs gradient shrinkage or explosion
- [[Batch Normalization]] — normalization that shrinks residual branches, making variance grow as $1+l$ instead of $2^l$
- [[Layer Normalization]] — norm whose placement (pre, post, peri) controls stream growth and gradient concentration
- [[Pre-LN vs Post-LN]] — clean-residual placement vs normalizing the stream, with different gradient and depth-use profiles
- [[Residual Branch Scaling]] — SkipInit, Fixup, ReZero and $1/\sqrt L$ scaling that make the branch small at init
- [[Skipless Transformer]] — transformer without skip connections trained via Cholesky-based attention init
- [[Hyper-Connections]] — multiple residual streams with learned mixing; mHC constrains mixing to doubly stochastic matrices
- [[Attention Residuals]] — softmax-weighted averaging over earlier layers' outputs instead of an identity skip

## Connections to Other Lectures
- **Lecture 05-06 (Optimization 1, muP):** same variance-tracking style of analysis, now with correlation $c$ and Jacobian spectra instead of optimizer dynamics. See Maximal Update Parametrization for the width analogue of depth scaling.
- **Lecture 01 (Introduction):** the course's own shortcut-scaling experiment reappears here.
- **Lecture 03 (Basics):** warmup, which Xiong et al. tie to Post-LN gradient concentration.
- **Lecture 12 (Architecture 1: signal propagation in time):** the sequence-axis counterpart of this depth analysis, and A4 compares transformers and RNNs.
- **Lecture 13 (Quiz Review: Architecture 1):** quiz problems on stability.
- **Lecture 14 (Architecture 2: Expressivity):** what stable signal propagation does not guarantee.
- **cme295:** the transformer block structure and Pre-LN/Post-LN context.

## Open Questions
- If most gradient and prediction signal flows through short paths and deep layers are redundant, how should depth be used efficiently (the Curse of Depth)?
- Why does the $6\xi_c$ trainable-depth prediction hold so well for SGD and RMSprop, and does it extend to Adam and real transformers?
- Is the doubly stochastic constraint in mHC the right manifold, or just a convenient one that prevents blow-up while allowing directions to vanish?
- Attention residuals start far from identity and still train well, so what replaces the identity-init heuristic?
- Can skipless transformers close the roughly 5x training-speed gap?
