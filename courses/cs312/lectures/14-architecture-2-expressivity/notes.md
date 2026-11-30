---
type: Lecture Notes
title: "Architecture 2: Expressivity"
course: CS 312 Deep Learning Alchemy
university: Stanford
lecture_id: "14"
slide_url: https://deep-learning-alchemy.github.io/assets/slides/lecture_09.pdf
tags: [expressivity, universal-approximation, depth-vs-width, sawtooth, linear-regions, softmax-bottleneck, attention-rank, mixture-of-experts, transformer-expressivity, chain-of-thought]
timestamp: 2026-11-05T00:00:00Z
---

# Architecture 2: Expressivity

**Course:** CS 312 Deep Learning Alchemy
**Slides:** [PDF](https://deep-learning-alchemy.github.io/assets/slides/lecture_09.pdf)

*Notes generated from slides only; no lecture recording was available.*

## TL;DR
After two lectures on training stability through signal propagation, this lecture asks what networks can represent (theory) and what they prefer to represent (practice). Universal approximation is true but uninformative, because it needs exponentially many units. Telgarsky-style sawtooth constructions give exponential depth-over-width separations, but Hanin and Rolnick show these are brittle: noise destroys them, and at init and after training the number of linear regions grows only linearly with neuron count. Empirically, parameter count matters more than shape (Kaplan; Wide ResNets; EfficientNet), which motivates MoE as a way to add total parameters without FLOPs. The last part covers transformer-specific limits: the softmax (output-rank) bottleneck, low-rank attention scores, attention versus RNN/SSM capacity, transformer "shortcuts" to automata, circuit-complexity hierarchies, and chain of thought as a substitute for depth.

## Key Takeaways
- **Two notions of expressivity.** Theoretical: which functions can the network represent? Practical: which functions does training actually prefer to find? A good theory should separate architectures (deep vs wide), not just say "infinite width works."
- **Universal approximation is not the end of the story.** One hidden layer with any non-polynomial activation suffices, but the grid construction needs $(L/\varepsilon)^d$ units, and a lower bound for 1-Lipschitz functions is about $\varepsilon^{-d/2}$ weights: exponential in dimension.
- **Depth can beat width exponentially, in theory.** Telgarsky's theorem: depth $2k^3+8$, width 3 cannot be matched by depth $\le k$ and width $< 2^k$ (the $L^1$ gap is at least $1/64$). The proof uses a sawtooth built by composing a two-layer "fold."
- **The exponential advantage is fragile and mostly unused.** Per-layer slope $\pm 2$ amplifies noise by $2^{k-j}$, so noise $\sigma \lesssim 2^{-k}$ is needed. Along a 1-D slice, regions grow roughly linearly with total neurons, at init and after training. This matches Kaplan et al.: loss depends mostly on parameter count, not shape.
- **Total parameters, not active ones, are what matter, so use MoE.** Replace the FFN with many experts and a sparse gate. FLOPs stay fixed while parameters grow. Load balancing needs an auxiliary loss.
- **The output layer is the key transformer bottleneck.** Logits have rank at most $d$ (log-probs $d+1$) against a vocabulary far larger than $d$. Gradients are projected onto a $d$-dimensional subspace, with 95-99% of gradient norm lost, and higher head rank trains up to 16x faster. Attention-score rank ($d_{head} < n$) matters less, since point retrieval is easy at low rank.
- **Sequence expressivity has precise hierarchies.** Fixed-depth transformers can learn low-depth shortcuts to automata but they are brittle (they fail beyond the training length). Constant precision gives AC0, fixed depth TC0 (parity yes, S5 no), and growing depth or chain of thought reaches regular languages and then P.

## Detailed Notes

### Framing and Universal Approximation [slides 1-8]
- Reminder lines: A5 (Capacity) is due with the quiz on Tue 11/10. The previous two lectures covered training via signal propagation. Today's topic is building more powerful and expressive networks.
- **Classic result:** for any non-polynomial $\sigma$, $f(x) \approx \sum_{i=1}^N a_i\,\sigma(w_i^\top x + b_i)$ for every continuous $f$ on a compact set (Cybenko 1989 for sigmoids; Hornik 1991; Leshno et al. 1993; Pinkus 1999).
- **Step 1, one input, ReLU case.** Write a 1-D piecewise-linear interpolant with knots $t_i$ and slopes $s_i$ as a sum of hinges: $\hat g(t) = g(t_0) + s_0\sigma(t-t_0) + \sum_{i=1}^{N-1}(s_i - s_{i-1})\sigma(t-t_i)$. Each hinge adds the change in slope at a knot.
- **Why not polynomials:** polynomial units only sum to polynomials of the same degree, so the family is not dense. Other activations are handled via derivatives in $w$ (Leshno).
- **Step 2, $d$ inputs.** Weierstrass: $f$ is close to a polynomial $P(x)=\sum_j c_j (w_j^\top x)^{k_j}$. Replace each power by its 1-D hinge interpolant $\hat g_{k_j}$, giving $f(x)\approx\sum_j c_j \hat g_{k_j}(w_j^\top x)$. This is a single hidden layer made of $J$ groups of $N$ hinges.
- **Why this is not enough.** Representability with near-infinite units says nothing useful. The grid construction takes $(L/\varepsilon)^d$ units, and a lower bound for 1-Lipschitz functions is $\gtrsim \varepsilon^{-d/2}$ weights (Yarotsky 2017). In addition, the representation might be brittle (measure zero) or a very hard minimum to find.
- The rest of the lecture has three parts: (1) depth vs width, (2) realized expressivity, (3) expressivity in practice, specifically transformers.

### Part 1a: Telgarsky's Depth Separation [slides 9-14]
- **Theorem (Telgarsky 2016):** a ReLU network of depth $2k^3+8$ and width 3 cannot be approximated by depth $\le k$ and width $< 2^k$: $\int_{[0,1]^d}|f-g|\,dx \ge 1/64$. The gap is a constant fraction of the domain. It holds for any semi-algebraic gate (ReLU, max, piecewise polynomials).
- **Fold construction.** Two ReLU layers fold $[0,1]$ onto itself: $f(z)=\sigma(2\sigma(z)-4\sigma(z-0.5))=\min(2z,\,2-2z)$ on $[0,1]$. The $k$-fold composition $f^k$ has $2^{k-1}$ teeth and $2^k$ linear pieces using only $O(k)$ ReLUs ($2k$ in the deep net).
- **Why shallow nets fail.** A one-hidden-layer net with $w$ units is a sum of $w$ hinges, so it has at most $w+1$ pieces on a line and needs $w \ge 2^k$ to match $f^k$. Deep: $2k$ units. Wide: $2^k$ units.
- **Crossing-count argument.** A function with few linear pieces crosses a horizontal line few times. $f^k$ crosses $1/2$ exactly $2^k$ times. A network $g$ with $l$ layers and $m$ ReLUs has crossings $\mathrm{Cr}(g)\le 2(2m/l)^l$, while $\mathrm{Cr}(f^k)=2^k+1$. If $g$ crosses far fewer times, it is on the wrong side for a constant fraction of teeth, so $\int|f^k-g| \ge 2^{k-2}\cdot 2^{-k}/4 = 1/16$ whenever $\mathrm{Cr}(g)\le 2^{k-2}$.
- **Higher dimensions.** Folding generalizes: for $L$ layers of width $n$ and input dim $n_0$, the number of linear regions is $\Omega\big((n/n_0)^{(L-1)n_0}\, n^{n_0}\big)$, versus $O(N^{n_0})$ for one layer of $N$ units (Montufar, Pascanu, Cho and Bengio 2014).
- **Even 2 vs 3 layers separates.** A radial function (for example a radially symmetric sine) is easy with 3 layers (width poly($d$)) but needs width $\ge c\,e^{cd}$ with 2 layers to reach error below $c$ (Eldan and Shamir 2016). A 2-layer net is a sum of ridges with no obvious radial symmetry.

### Part 1b: Depth vs Width Empirically [slides 15-19]
- **LM loss depends mostly on parameter count, not shape** (Kaplan et al. 2020). Very deep or very wide models (changing aspect ratio) do not break the model. The only truly destructive choices are 0- or 1-layer models.
- **Vision:** at similar size, wide ResNets of about 40 layers beat 1001-layer thin ones on CIFAR-100 (WRN-28-10, WRN-40-4 vs ResNet-1202 and pre-act-1001; Zagoruyko and Komodakis 2016). EfficientNet's compound scaling (depth, width, resolution jointly) beats scaling any one alone at about equal FLOPs (Tan and Le 2019). Slide values at roughly equal FLOPs: ResNet-50 76.0% top-1 up to 81.1% for the best compound-scaled model.
- **Downstream tasks:** depth may matter more than pretraining loss suggests (Tay et al. 2022).
- **Systems aside.** Hardware constraints push architecture shapes toward very different optima. MobileLLM (small, on-device) goes deeper and thinner, shares embeddings to save parameters, and repeats weights (looping).

### Part 1c: Getting More Parameters via Mixture of Experts [slides 20-24]
- Since total parameters matter, how can we add them without FLOPs? Replace the big feedforward block with many big feedforward networks plus a selector (gate). The number of experts can grow without changing FLOPs (Fedus et al. 2022, Switch Transformer).
- **Why MoE:** same compute as a dense model, but many more inactive parameters, with significant compute and memory wins.
- **Routing:** a simple sparse gate computed as an inner product between the token and a gating vector per expert (logistic-regression-like), picking the top expert(s). It is used broadly in modern MoE models and in other "routing" settings such as h-nets (Dai et al. 2024).
- **Balanced usage heuristics:** systems efficiency needs even expert utilization, which is hard to optimize directly. The Switch Transformer adds an auxiliary loss $\alpha N \sum_i f_i P_i$ (with $f_i$ the fraction of tokens routed to expert $i$ and $P_i$ the mean router probability). The derivative with respect to $p_i(x)$ is $\tfrac{\alpha N}{T^2}\sum \mathbb{1}[\arg\max p(x)=i]$, so more frequent use means stronger downweighting.
- **Summary of Part 1:** depth gives provable advantages via oscillatory constructions that are hard to capture; in practice parameter count dominates; total, not just active, parameters matter.

### Part 2: Realized Expressivity, the Sawtooth Is Fragile [slides 25-31]
- **Puzzle:** theory predicts exponential depth benefits, but practice shows little dependence on depth.
- **Fragility (Hanin and Rolnick 2019):** adding a small amount of noise collapses most of the sawtooth. Each layer has slope $\pm 2$, so noise at layer $j$ is amplified by $2^{k-j}$: $\sup_x|f^k_\varepsilon(x)-f^k(x)|\approx 2^k\sigma$. The max noise that retains the sawtooth is $\sigma \lesssim 2^{-k}$.
- **Counting complexity on a 1-D slice** $x = vt + c$. Layer 1: find zeros of $Wvt+b$ (the piecewise-linear boundaries). Later layers: each interval is linear, so solve for zeros inside each interval. Slide example: 3 breakpoints on layer 1, 4 new zeros on layer 2, 8 regions on the line in total (exact).
- **At init:** $\mathbb{E}\,\#\{\text{regions along a segment } I\} \approx |I|\cdot\#\text{neurons}\cdot C_{grad}C_{bias}$ (random ReLU nets with He init). For depth 1 to 8, regions on $[-1,1]$ grow linearly with total hidden neurons (about one region per neuron). This agrees with the "total neurons matter" empirical story, not the sawtooth depth story.
- **After training:** complexity over 20 epochs of MNIST (2-D version of the count) drops initially, then stabilizes near init values, with no depth exponentials.
- **Spectral bias** (Rahaman et al. 2019): in a mixture of frequencies, low frequencies are fit first. High frequencies need many regions or large weights, and at init there are few regions while GD grows weights slowly.
- **Summary:** complexity in theory is exponential in depth, but in practice it is roughly linear in neurons. Exponential constructions are brittle, and learning high-frequency functions needs very large norms or gradients.

### Part 3a: Transformer Matmuls and the Softmax Bottleneck [slides 32-38]
- Transformer expressivity has two axes: architecture constraints (stacked ReLU-style blocks) and temporal dependence. Component limits: the residual stream lets blocks incrementally transform the representation, and the input embedding is limited but later layers can transform it. The output embedding is the open question.
- **Matmul dimensions** (the running example is a $d=512$, 8-block model, 4096-token vocabulary): attention scores $QK^\top$ have rank $\le d_{head}=64 < n$ (Bhojanapalli et al. 2020); the MLP is $W_2\sigma(W_1 h)$ with $512\to2048\to512$; logits $= Wh$ with $W\in\mathbb{R}^{4096\times512}$ have rank $\le 512$.
- **Softmax bottleneck (Yang, Dai, Salakhutdinov and Cohen 2018; Kanai et al. 2018):** $\mathrm{rank}(HW^\top)\le d \Rightarrow \mathrm{rank}(HW^\top - \log Z\,\mathbf 1^\top)\le d+1$. The matrix of log-probabilities over contexts and next tokens cannot have rank above $d+1$. This is the most consequential bottleneck: it is a single matmul at the very end, so later layers cannot add expressiveness, and $d \ll |V|$.
- **A representation bottleneck is a gradient bottleneck** (Godey and Artzi 2026). In the backward pass, gradients are projected onto a $d$-dimensional subspace. 95-99% of the gradient norm is lost in GPT-2, Pythia, Llama-3 and Qwen-3. This hurts learning of the whole network below the head, not just the LM head.
- **Changing head rank:** for 2B-scale models with the head factored to rank $D = 32\ldots4096$, higher rank trains much faster, with gaps of up to 16x.

### Part 3b: The Attention Rank Bottleneck [slides 39-42]
- Attention scores are also low rank ($d_{head}<n$), but they sit mid-network and there are many copies (heads, layers). So does it matter?
- Bhojanapalli et al. 2020, BERT-large SQuAD F1: standard $d=1024$, $d_{head}=d/h$ gives 90.89 (8 heads, 336M) and 90.61/90.45 (16/32 heads). Fixing $d_{head}=128$ with $d=512$ gives 89.6 (8 heads, 168M) up to 90.95 (32 heads, 319M). Small $d_{head}$ constrains attention patterns, but the cost is modest.
- **Why muted:** a one-hot row (point retrieval) is reachable with $d_{head}\approx16 \ll n=128$. A random, diffuse row needs $d_{head}\ge n$. Many retrieval tasks are easy even at low rank. The slide plots best $\mathrm{KL}(\text{target}\,\|\,\text{row})$ against $d_{head}$.

### Part 3c: Attention vs RNN/SSM Capacity [slides 43-46]
- Recall the SSM lecture (12): which sequence models have the capacity for which tasks?
- **q-sparse average:** average $q$ numbers selected by a query position. Attention needs rank about $q\log N$, while an RNN needs $\Omega(N)$ bits of hidden state.
- **String copying** (repeat $L$ tokens after a copy token): attention does direct lookup, an RNN must store everything (Jelassi, Brandfonbrener, Kakade and Malach 2024; Sanford, Hsu and Telgarsky 2023).

### Part 3d: Transformers and Automata, Shortcuts and Hierarchies [slides 47-55]
- These tasks might be unfair to SSMs, so look at "naturally sequential" tasks such as parity, computed by a finite-state automaton. How many steps are needed?
- **Low-depth shortcuts** (Liu, Ash, Goel, Krishnamurthy and Zhang 2023): transformers can approximate sequential computation with low depth. Parity can be computed by counting and taking mod 2 (not just flipping bits one step at a time). For any finite automaton, each step is a matrix and matmul associativity lets us group them into a tree, giving a log-depth solution.
- **Learned in practice:** on $T=100$ sequences across 19 semiautomata, transformers hit about 99% in-distribution accuracy with depth $\ll T$. In the gridworld automaton the learned attention matches the expected uniform sum at the bottom, then left-boundary, then right-boundary attention.
- **But brittle:** parity-by-counting fails beyond the training length, since shortcuts exploit the training horizon. Recurrent models do generalize past the training duration.
- **Complexity hierarchy** (Merrill and Sabharwal 2023; Merrill, Petty and Sabharwal 2024): $AC^0 \subset TC^0 \subseteq NC^1 \subseteq L \subseteq P$. Constant-precision transformers sit in AC0 and cannot do parity. Fixed-depth transformers (and S4, Mamba) are in TC0: parity, counting, majority yes; the S5 word problem and general finite automata no (if $TC^0\neq NC^1$). Nonlinear RNNs or growing-depth transformers can do finite automata. Graph connectivity needs only $\log n$ depth. All of P needs poly($n$) depth, and polylog depth cannot unless $P=NC$.
- **Chain of thought substitutes for depth** (Merrill and Sabharwal 2024; Li, Liu, Zhou and Ma 2024): $n$ extra tokens act like added depth. With $O(\log n)$ steps no known problem is helped. With $O(n)$ steps, all regular languages (S5, any automaton), within TIME($n^2$) but not all CFLs. With poly($n$) steps, exactly P (for example graph connectivity in $O(n^2)$ steps).
- **Recap:** depth helps provably (generic: Telgarsky; sequence: Merrill) and transformers approximate sequential computation cleanly, but LMs do not use the exponential expressivity in practice and constructions are brittle. Transformer-specific limits: low-rank bottlenecks in the softmax and attention.

## Concepts Introduced
- [[Expressivity]] — what functions a network can represent (theory) and prefers to represent (practice)
- [[Universal Approximation Theorem]] — one hidden layer with a non-polynomial activation approximates any continuous function on a compact set
- [[Depth Separation]] — provable exponential gap between deep narrow and shallow wide ReLU nets (Telgarsky)
- [[Sawtooth Construction]] — composing a two-layer fold $k$ times to get $2^k$ pieces from $O(k)$ units
- [[Linear Regions of ReLU Networks]] — counting piecewise-linear pieces as a measure of complexity
- [[Spectral Bias]] — networks fit low-frequency components first
- [[Mixture of Experts]] — sparse expert FFNs add total parameters at constant FLOPs
- [[Load Balancing Loss]] — auxiliary loss penalizing uneven expert usage
- [[Softmax Bottleneck]] — output logits and log-probs have rank at most $d$ and $d+1$
- [[Gradient Bottleneck]] — low-rank LM head projects away most of the gradient norm
- [[Attention Rank Bottleneck]] — $d_{head}<n$ limits attention patterns, but retrieval is easy at low rank
- [[Transformer Shortcuts to Automata]] — transformers learn low-depth solutions for finite-state tasks
- [[Circuit Complexity of Sequence Models]] — AC0, TC0, NC1 hierarchy for transformers and SSMs
- [[Chain of Thought]] — extra tokens substitute for depth, up to all of P

## Connections to Other Lectures
- **Lecture 03 (Basics: Scaling Laws):** the "parameter count over shape" finding is the same Kaplan-style result used for scaling-law prediction.
- **Lectures 11 and 12 (Architecture 1: Signal Propagation in Depth and Time):** those lectures made deep and recurrent nets trainable. This lecture asks what they can express, and the SSM capacity comparison continues lecture 12.
- **Lecture 13 and Lecture 15 (Quiz Reviews: Stability, Capacity):** lecture 15 reviews the capacity ideas here.
- **Lectures 08-09 (Loss Landscapes):** realized expressivity (init and trained complexity) is about what optimization actually finds, not what the architecture allows.
- **Lectures 16 and 17 (Generalization, Compression):** spectral bias and low effective complexity link to generalization and compression.
- **Other courses:** cme295 (transformers, MoE, chain-of-thought reasoning) and cs336 where present.

## Open Questions
- Why does training land near init-level complexity rather than exploiting depth? Is it the optimizer, the data, or the loss?
- Can the sawtooth fragility be avoided with specially structured tasks where depth truly pays off (for example reasoning with depth-bound structure)?
- How much of the 16x head-rank speedup is from expressivity versus optimization (gradient flow), and could mid-network low-rank bottlenecks matter at larger scale?
- Can shortcut solutions be made length-robust without sacrificing parallelism?
- With MoE, which parameter count (total vs active) should enter scaling-law predictions?
