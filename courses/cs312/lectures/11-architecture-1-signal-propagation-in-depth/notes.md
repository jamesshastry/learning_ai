---
type: Lecture Notes
title: "Architecture 1: Signal Propagation in Depth"
course: CS 312 Deep Learning Alchemy
university: Stanford
lecture_id: "11"
video: https://youtube.com/watch?v=QLb1KU19C0Y
slide_url: https://deep-learning-alchemy.github.io/assets/slides/lecture_07.pdf
tags: [architecture, residual-connections, signal-propagation, normalization, initialization, dynamical-isometry, skipless-transformers, hyper-connections, mhc, depth]
timestamp: 2026-10-22T00:00:00Z
---

# Architecture 1: Signal Propagation in Depth

**Course:** CS 312 Deep Learning Alchemy
**Video:** [YouTube](https://youtube.com/watch?v=QLb1KU19C0Y)
**Slides:** [PDF](https://deep-learning-alchemy.github.io/assets/slides/lecture_07.pdf)

## TL;DR
Tatsunori Hashimoto opens the architecture unit by studying depth: why deep networks were hard to train, and why the residual connection fixed it. He says he will not give a "grand unifying theory" of architecture, and instead picks a few parts that can be analyzed. Part 1 is empirical: keep the shortcut clean, residual blocks make small corrections, and many layers end up doing little. Part 2 reuses the muP style of variance tracking, now at initialization only, and adds geometry: the correlation of two inputs forward and the Jacobian backward. This gives the ordered/chaotic phase diagram, a trainable-depth prediction, and an explanation of batch norm, SkipInit, and Pre-LN vs Post-LN. Part 3 tests the theory by removing skips: a 10,000-layer plain ConvNet and a skipless transformer (E-SPA) both train. It ends with hyper-connections and DeepSeek's mHC, which work well without being pure identity, so the theory is "a very useful rule of thumb", not an "ironclad law".

## Key Takeaways
- **Signal propagation is the core need for depth.** The error signal at the top must reach every layer. A plain 56-layer net has higher *training* error than a 20-layer one, so the failure is in optimization, not in expressivity. Residuals reverse this.
- **Keep the residual path clean.** Anything on the shortcut that is not a plain addition hurts: ReLU after the merge (ResNet v1), constant scaling, gating, 1x1 conv, dropout. Dropout is worse than Gaussian noise because it zeros the backward signal, while noise only makes it noisy.
- **A clean shortcut is necessary but not enough.** Where you put norms and ReLUs still matters. A ReLU before the addition only adds positive values, so the stream norm keeps growing.
- **Residual nets are "shallow in a way".** Most gradient flows through short paths. You can drop single ResNet blocks, or about half the late layers of LLaMA-style LLMs, with small loss in accuracy. Easy training is not "a free expressivity lunch".
- **Track magnitude and geometry at init.** Magnitude is the activation and gradient variances $q^l$ and $\tilde q^l$. Geometry is the correlation $c^l$ of two inputs. The multiplier $\chi_1$ decides if inputs collapse ($\chi_1<1$), scramble ($\chi_1>1$), or keep their relation ($\chi_1=1$). The depth scale $\xi_c$ from $\chi_1$ predicts which nets train on MNIST.
- **Normalization sets the ratio of branch to stream.** With no norm the stream grows like $2^l$. Batch norm on the branch gives about $1+l$. Scaling by $1/\sqrt{L}$ gives a limit near $e$. A learnable scalar $\alpha$ set to 0 at init (SkipInit) trains 1,000 layers without batch norm.
- **Post-LN puts a norm on the residual path.** Early signals are divided again and again, so the last layers dominate the gradient at init (this is why Post-LN needed warmup). Pre-LN is more even but has the opposite bias. Many recent models put norms both before and after each block.
- **Residuals are sufficient, not necessary.** With tanh, small preactivations and orthogonal weights, a 10,000-layer plain ConvNet trains, but it is no better than 1,000 layers. A skipless transformer can train if you pick a target token-mixing pattern and factor it into the layers.
- **Identity is a heuristic.** Hyper-connections (several mixed residual streams) and mHC (mixing constrained to doubly stochastic matrices, used in DeepSeek V4) beat the plain residual while not being pure identity.

## Detailed Notes

### Why depth was hard [00:05–06:03]
- Optimizers had convex-optimization theory to start from. Architecture work has mostly come from ablations and large combinatorial tests, so the lecture isolates a few tractable ideas instead of a full theory.
- History: as an undergrad in statistics, the speaker was told that "only four people in the world" could make multilayer nets work. For a long time five layers was "non-trivial". In Glorot and Bengio's plots, activations by layer 4 are nearly zeroed out.
- Early fixes were layer-by-layer pre-training: train each layer separately with outside signals, then fine-tune end to end. Initialization and normalization (the muP idea of keeping activations at the same scale, and orthogonal init) got training to dozens of layers, but 30, 50, 100 or 1,000 layers still failed.
- Kaiming He's ResNet plot: a 20-layer net gets lower training error than a 56-layer net. The 20-layer net is a special case of the 56-layer net, so this is an optimization problem.
- Two high-level needs of an architecture: signal propagation (covered today) and representation learning (not covered today). The ResNet gives a "highway" from input to output. Forward signal and backward error both pass straight through.

### Game plan [06:03–09:24]
- Part 1: empirical studies and ablations of the residual. Part 2: "theory light", a muP-style analysis focused on architecture. Part 3: exotic alternatives, such as networks tens of thousands of layers deep with no skip connections, based on signal propagation (mean field) theory.
- The speaker finds residual theory unsatisfying because "we know the answer", so theory often just explains the residual after the fact. Part 3 tests whether the theory can predict something new.

### ResNet v1 to v2 [09:28–11:40]
- ResNet v1 put a ReLU after each merge. A ReLU zeros about half the signal, and its gradient on the zero side is zero, so signal is lost going backward.
- People soon removed non-addition steps from the shortcut and reordered ReLU and batch norm. This is ResNet v2, which trains a 1,000-layer network with much lower error. (A student asked about the steps in the error curve: they come from the learning rate schedule.)

### Messing with the shortcut [11:43–17:05]
- Interventions from Kaiming's study: scale the shortcut by a constant, add an input-dependent gate, exclusive gating (a weighted average of the two branches), a 1x1 conv, or dropout. Almost all are worse than the plain identity.
- Scaling the shortcut makes training very hard. Some gates train, but only with sigmoid bias init around -6 or -7, which forces the gate fully open, so it is the plain ResNet at init and gets worse during training. Dropout on the shortcut is "catastrophic".
- The course's lecture 1 example repeats this on the class transformer: changed skip scales make training much worse, and Gaussian noise does not help and sometimes hurts. The effects are smaller than in Kaiming's paper, partly because his nets are much deeper.
- Why dropout is worse than noise: in the backward pass, a dropped unit sends no gradient back. Gaussian noise only makes the backward cotangents noisier. Summary: "don't mess with the residual."

### A clean residual is not the whole story [15:33–17:40]
- Variants with clean shortcuts (C, D, E in the paper) still differ, depending on where batch norm and ReLU go. ReLU before the addition gives higher error, because only positive values get added and the norm grows. A muP-style view says you want to add both positive and negative signal.

### Long tail of small contributions [17:40–21:52]
- Sorting ResNet layers by how much they add to the stream shows a few large contributors and a long, decaying tail.
- The unraveled view (Veit et al.): since signals add, a residual net is a set of paths, one for each choice of "go through $F_i$ or skip it". Seen this way, most signal comes from a short set of paths.
- Dropping a single ResNet layer barely changes test error, while dropping any VGG layer makes it "shoot up". On ImageNet many layers have almost no effect. In a 100-layer network most paths are short, and most of the gradient comes through very short paths.

### Dead layers in LLMs [21:52–24:49]
- Recent papers drop layers in DeepSeek, Qwen and LLaMA models. You can remove about half of the later layers (especially in LLaMA) and MMLU drops little. Angular distance between adjacent late layers is small, as expected if those layers do little.
- Residual nets are written as corrections to a straight-through backbone, so they stay close to the identity. This gives good optimization but "you shouldn't think of this as a free expressivity lunch". Open question: can we get easy training without dead layers?

### Student questions on the ensemble view [24:49–26:58]
- The ensemble picture alone does not prove that dropping a layer is safe. You also need the assumption that no single path or layer contributes too much.
- Should we just use shallow nets? Pruning after training works, but training an already pruned net is harder. Small changes may matter during optimization. For language models there is a quadratic penalty when you move away from the best width/depth trade-off.

### Signal propagation theory setup [27:02–32:55]
- Goals: a theory that says more than "keep the residual clean" (for example, where to put LayerNorms), and that links muP training dynamics to architecture signal propagation. Based on Schoenholz et al. and Greg Yang. The speaker prefers this physics-style view.
- Model: stacked MLP layers $h^l=W^l\phi(h^{l-1})+b^l$, with $W_{ij}\sim\mathcal N(0,\sigma_w^2/n)$ and $b_i\sim\mathcal N(0,\sigma_b^2)$. Unlike muP, no learning-rate or output-scale changes. Only the init scales $\sigma_w$ and $\sigma_b$ matter. The point: "even my initialization is part of my architecture."
- Magnitudes: forward and backward vector lengths $q^l$ and $\tilde q^l$, the same as the muP analysis.
- Geometry (new): send two random inputs $a,b$ through the net and track their correlation $c^l$. We want it to stay the same through depth. If it collapses, the net cannot tell inputs apart. If it blows up, the inputs get scrambled.
- Backward: reason about the Jacobian $J$, the linear (first-order Taylor) map of the whole model. If $J^\top$ is low rank it collapses some gradients. If it is the identity, gradients pass through exactly.

### The critical multiplier and the phase diagram [32:55–36:01]
- $\chi_1$ is the multiplicative rate at which two vectors become more or less correlated per layer. $\chi_1<1$: random inputs collapse onto each other. $\chi_1>1$: they grow apart and, since the weights are random, become uncorrelated. $\chi_1=1$: correlations stay "preserved for all eternity".
- The basic requirement for very deep nets: they must be non-degenerate in the limit of infinite depth. You can apply this to learning rates, representations, or here to pairs of vectors.
- In the $(\sigma_w,\sigma_b)$ plane there is a curve where $\chi_1=1$. Larger $\sigma_b$ gives the ordered phase (collapse). Much larger $\sigma_w$ than $\sigma_b$ gives the chaotic phase (full decorrelation).

### Trainable depth matches real training [36:01–40:21]
- Because $\chi_1$ is multiplicative, it defines a half-life: $\xi_c=-1/\log\chi_1$, the trainable depth. If two vectors collapse with a half-life of about five layers, the signal vanishes after a few multiples of that.
- Sweeping $\sigma_w$ gives predicted depths (dashed lines at 2, 4 and 6 times $\xi_c$). The red regions of high MNIST accuracy with SGD line up "cleanly" with these lines.
- The same analysis with dropout at every layer also predicts the trainable region. This answers a different question from muP ("how deep can I train?" rather than "what learning rate?") with the same tools.
- Q&A: $c$ is computed as in muP from random inputs. $\chi_1$ is the leading-order term of the decay of $c$, found by taking a log and a limit, like the alignment variables in the muP lecture.

### Why normalization helps: variance bookkeeping [40:35–44:17]
- Batch norm and LayerNorm are interchangeable for this argument.
- With no norm, each block adds an $O(1)$ branch to an $O(1)$ stream, so the size doubles per layer, giving $2^l$. With batch norm on the branch, each block adds a unit amount, giving about $1+l$. With a $1/\sqrt{l}$ scale the product tends to $e$, the same scaling as depth-muP.
- So the norm is not just a stabilizer. It sets "how big the residual stream is relative to" the module added back in. De and Smith replicate this on CIFAR: exponential growth with no norm, linear growth on the skip path, and constant size on the normalized branch.

### SkipInit and the alpha table [44:17–48:03]
- Replace batch norm with a scalar $\alpha$ on the branch and choose $\alpha$ for stability, muP style.
- Results: batch norm trains. No norm with $\alpha=1$ blows up after 16 layers. $\alpha=1/\sqrt{d}$ (depth-muP style) trains up to 1,000 layers with careful hyperparameters. Dividing each block by $\sqrt2$ is stable forward but not backward, so it fails past some depth. A learnable $\alpha$ initialized to 0 starts as the identity and trains about as well, a little worse than batch norm.
- All of these have a clean shortcut, yet some train and some blow up. You still need variance analysis.
- With $\alpha=0$ the model could learn $\alpha=1$ and blow up, but it does not. It "slowly anneals itself" into use. A theme for the rest of the lecture: "one of the keys to training cursed architectures is to just initialize them at identity."

### Pre-LN vs Post-LN in transformers [48:07–53:15]
- The original Transformer used Post-LN. With today's lens, the problem is easy to spot: there is a LayerNorm on the residual path. Pre-LN moves it into the branch and is one of the few changes "literally everybody" uses.
- Pre-LN stream: grow, divide, grow, divide. Its RMS still grows with depth. Post-LN controls output size more directly.
- In Post-LN, early signals pass through many norms and get attenuated, so the last layers dominate the gradients at init. Early on this required careful warmup. With QK norm and other tricks it no longer blows up right away, but Post-LN still trains worse. Pre-LN gradients are more even at init.
- "Tracking variances across your network, very important."
- The Curse of Depth paper shows the reverse bias: in Post-LN dropping the last layer hurts most, and in Pre-LN the first few layers dominate. Pre-LN is "just a different kind of allocation of gradient weights".
- Recent models (the speaker names Grok as perhaps the first to popularize it) put norms both before and after each block, to control input and output sizes and stop norm growth on the stream.

### Beyond batch norm [53:18–56:01]
- SkipInit ($\alpha=0$), ReZero and Fixup remove batch norm or rescale the model. Fixup matches batch norm, and ReZero's multipliers stay near 1 during training.
- Theory recap: move the muP analysis to architecture, which is simpler because it is all at init. The key question is: is your network close to the identity at init? Much architecture work comes from plain variance tracking: does a vector grow or shrink, how much of the stream does it take, and what happens when you repeat the step.

### Q&A: feature learning and the assignment [56:05–59:28]
- A student argues late-weighted gradients are clearly bad for feature learning (early layers stay random). The speaker agrees: you must reach the early layers, but you also do not want the late layers to do nothing. Pre-LN fixes only some of the problems.
- Gradient-norm plots and layer-drop plots measure different things. They are loosely correlated, not one-to-one.
- The assignment measures these quantities for pre-norm and post-norm in the class setup. A TA (name heard as Suhas) tried to reproduce one plot and found different trends. Papers also disagree, so "looking within your settings" is more reliable.

### Testing the theory: no skips [59:31–01:01:43]
- So far the only reliable way to get good signal propagation is the residual. The theory rests on "n of 1 pieces of evidence", so it may just be a post-hoc story. Two tests: a very deep plain ConvNet made identity-like at init, and a skipless transformer, which the speaker did not know was possible before preparing the lecture.

### The end-to-end Jacobian and dynamical isometry [01:01:43–01:04:31]
- The scalar $\chi_1$ is not enough. Use the end-to-end Jacobian: linearize the whole network at init and ask how input perturbations map to the output. It tells how gradients propagate.
- Work by Andrew Saxe (with Surya Ganguli and Jay McClelland) on MNIST: changing a gain $g$ and the init changes the singular-value spectrum of $J$. A heavy-tailed spectrum blows up some directions and shrinks others to 0. A spectrum tightly concentrated near 1 preserves inputs, maybe rotated.
- The Jacobian is too complex to derive in theory, but its spectrum can be computed numerically, so it is a useful concept.

### Orthogonal init, tanh, and a 10,000-layer ConvNet [01:04:31–01:08:17]
- Orthogonal weight matrices are rotations, so the linear Jacobian stays at 1. With tanh, this trained very deep plain nets in toy settings.
- The problem was ReLU: stacking ReLU layers makes the Jacobian spectrum spread out with depth (heavy tails). Smooth activations like erf with orthogonal weights keep singular values near 1.
- Recipe (Xiao et al.): tanh, very small preactivations so tanh stays in its linear region near 0, and orthogonal matrices so each layer is a rotation at init. A 10,000-layer ConvNet trains predictably and about as fast as a shallower one.
- Caveat: it is only as good as a 1,000-layer net. "We basically just trained a big, fat linear model with a little bit of nonlinearities." Later papers improve this with the same class of ideas.

### Skipless transformers [01:08:19–01:12:17]
- Stack only attention layers, with no MLPs and no skips: attention is a weighted average over positions, so repeating it mixes tokens until all token representations collapse onto each other within a few layers. Attention is "this really contractive operation". Only the skip and the MLP stop this.
- Fix (E-SPA): reason about the end-to-end map. Choose the token-mixing pattern you want from start to end, then factor it into per-layer attention matrices by solving a linear algebra problem. The slides do this with a Cholesky factorization $\Sigma_l=L_lL_l^\top$ and $A_l=L_lL_{l-1}^{-1}$, so the product telescopes. The target was the identity before; here it is a chosen mixing pattern.
- E-SPA is much worse and slower than a normal transformer, but "the fact that this is trainable at all is actually quite remarkable". (Slides: a 36-block model reaches loss 2.79 on WikiText-103, needing about 5x the steps of Pre-LN.)
- Prescription: start at init, make the init sane, look at the Jacobian or something like it. This is hard to compute analytically, but sometimes you can control it, for example with orthogonal matrices.

### Hyper-connections [01:12:17–01:15:26]
- "Can we improve upon perfection?" Hyper-connections use several residual streams ($H_1$, $H_2$, ...) that mix at each layer through learned weights $\alpha$. Each block reads a linear combination of the streams. More expressive, but gating is risky.
- Careful init: the stream-to-stream mixing is the identity (no mixing at init). Each block reads from one randomly chosen stream, not a uniform mix, to break symmetry. The output weight $\beta$ writes to all streams. The forward pass at init is exactly the identity (the backward pass is not, "but that's fine").
- During training, the learned matrices are explicitly kept close to their init.
- Results: more streams do better, and training needs fewer FLOPs.

### mHC: doubly stochastic mixing [01:15:29–01:18:01]
- DeepSeek's Manifold Hyper-Connections paper sees the expected problem: with longer training the mixing weights become uneven, and the gradient gain per layer is uneven across layers.
- Fix: restrict the mixing to doubly stochastic matrices (rows and columns sum to 1). These have an eigenvalue equal to 1, so signal cannot collapse to 0: at least one path always carries it.
- After this, forward and backward signal propagation stays almost exactly at 1, nearly by construction. They show loss gains at several FLOP counts and deploy it in DeepSeek V4.
- Q&A: these streams do not do coin flips like the unraveled view. They take linear weighted averages, so many matmuls stack up going up the network. A bad choice of matrices "is going to end very badly", which is why mHC limits them to a safe family.

### Wrap-up [01:18:03–01:19:06]
- Attention residuals (attention across depth instead of across time) are deferred to the next lecture on signal propagation in time.
- Deep learning needs deep networks, deep networks need signal propagation, and residuals plus variance analysis give it. But the theory is not fully predictive: hyper-connections, mHC and attention residuals do not strictly keep everything at identity, yet they work.

## Notable Quotes
- [01:45] "Kind of cool, but only four people in the world can get multilayer neural nets to work."
- [15:16] "for the most part, don't mess with the residual."
- [23:14] "you shouldn't think of this as a free expressivity lunch."
- [30:12] "a much more general way to think about architectures is even my initialization is part of my architecture."
- [47:48] "one of the keys to training cursed architectures is to just initialize them at identity."
- [51:32] "tracking variances across your network, very important."
- [01:00:22] "this is a very strange theory, because the theory supported on n of 1 pieces of evidence."
- [01:07:52] "we basically just trained a big, fat linear model with a little bit of nonlinearities."
- [01:10:57] "the fact that this is trainable at all is actually quite remarkable."
- [01:18:57] "there's definitely areas where this is not like an ironclad law. It's just a very useful rule of thumb in training very, very deep networks."

## Concepts Introduced
- [[Residual Connection]]: identity shortcut $x_{l+1}=x_l+F(x_l)$ that gives forward signal and backward gradient a direct path
- [[Residual Stream]]: the running sum that every block reads from and adds to
- [[Ensemble of Short Paths View]]: a ResNet as many paths, where most gradient flows through short ones
- [[Curse of Depth]]: many late LLM layers can be dropped with little loss, so stable training does not mean all layers are used
- [[Signal Propagation Theory]]: tracking magnitudes and input correlations through depth at init
- [[Edge of Chaos]]: the boundary $\chi_1=1$ between the ordered and chaotic phases
- [[Trainable Depth]]: $\xi_c=-1/\log\chi_1$, a layer half-life that predicts how deep a net can train
- [[Jacobian]]: the linear map of the whole network at init, whose spectrum controls gradient flow
- [[Dynamical Isometry]]: end-to-end Jacobian singular values near 1
- [[Orthogonal Initialization]]: weight matrices set to rotations so they neither shrink nor grow signals
- [[Batch Normalization]]: on the residual branch it turns $2^l$ stream growth into about $1+l$
- [[Layer Normalization]]: transformer norm whose placement sets stream growth and gradient balance
- [[Pre-LN vs Post-LN]]: norm on the branch vs on the residual path, with opposite layer biases
- [[Residual Branch Scaling]]: making each branch small at init ($1/\sqrt{L}$, SkipInit, Fixup, ReZero)
- [[SkipInit]]: a learnable scalar on each branch, initialized to 0, so the net starts as the identity
- [[Attention Rank Collapse]]: stacked attention without skips or MLPs makes all token representations collapse
- [[Skipless Transformer]]: a transformer with no skips, trained by factoring a target mixing pattern into the layers (E-SPA)
- [[Hyper-Connections]]: several residual streams with learned mixing, initialized to the identity
- [[Manifold-Constrained Hyper-Connections]]: mHC, hyper-connections with doubly stochastic mixing, used in DeepSeek V4
- [[Attention Residuals]]: attention over earlier layers' outputs instead of a plain skip (next lecture)

## Connections to Other Lectures
- **Lecture 01 (Introduction):** the shortcut-scaling and Gaussian-noise experiment on the class transformer is revisited here.
- **Lecture 03 (Basics):** warmup, which this lecture links to Post-LN gradient concentration.
- **Lectures 05-06 (Optimization 1, muP):** the same variance tracking. See Maximal Update Parametrization; depth-muP's $1/\sqrt{L}$ scaling reappears in the branch-scaling table.
- **Lecture 12 (Architecture 1: Signal Propagation in Time):** starts with attention residuals and moves the analysis to the sequence axis.
- **Lecture 13 (Quiz Review: Architecture 1):** quiz problems on stability, pre-norm and the unraveled view.
- **Lecture 14 (Architecture 2: Expressivity):** what good signal propagation does not give you, linked to the "no free expressivity lunch" point.

## Open Questions
- If late layers can be dropped, how can we keep easy training but avoid dead layers?
- Pre-LN favors early layers and Post-LN favors late layers. Is there a placement where all layers contribute?
- Why does the $\xi_c$ trainable-depth prediction match so well on MNIST, and does it hold for Adam and real transformers?
- The 10,000-layer plain net is only as good as 1,000 layers. Can skipless nets use their depth for real representation learning?
- mHC and attention residuals work without being pure identity. What theory would predict them in advance?
