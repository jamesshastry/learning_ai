---
type: Lecture Notes
title: "Generalization 2: Compression"
course: CS 312 Deep Learning Alchemy
university: Stanford
lecture_id: "17"
slide_url: https://deep-learning-alchemy.github.io/assets/slides/lecture_11.pdf
tags: [generalization, compression, kolmogorov-complexity, minimum-description-length, sharpness, looping, mixture-of-experts, data-augmentation, data-efficiency]
timestamp: 2026-11-17T00:00:00Z
---

# Generalization 2: Compression

**Course:** CS 312 Deep Learning Alchemy
**Slides:** [PDF](https://deep-learning-alchemy.github.io/assets/slides/lecture_11.pdf)

*Notes generated from slides only; no lecture recording was available.*

## TL;DR
This is the second of two generalization lectures. It takes the "description length" and "sharpness" items from last week's list of five principles and grounds them in algorithmic information theory. A crash course covers Shannon coding, Kolmogorov complexity, Solomonoff induction, and the Minimum Description Length (MDL) principle. The rest applies that view to three levers when data is scarce. In architecture, maximize program runtime at fixed description length (looping, MoE, tokenization, pause tokens, CoT). In optimization, prefer flat minima (small batch, high learning rate, SAM). In data, filter less and augment more, because models are not optimal compressors. The math is explicitly non-rigorous, and the lecture offers it as intuition for design rather than as practical recipes.

## Key Takeaways
- **Cross-entropy loss is a compression objective.** A prefix-free code with lengths $s_i$ implies a distribution $q_i \propto e^{-s_i}$. Expected code length is the cross-entropy $H(P,Q)$, and the excess over the optimum is $\mathrm{KL}(P\|Q)$. So minimizing our standard loss means minimizing bits and minimizing KL.
- **Kolmogorov complexity is the sample-level version of entropy.** $K(x)$ is the length of the shortest program that outputs $x$. It is universal up to a constant, and in expectation it matches entropy plus the complexity of the distribution: $H(P) \le \mathbb{E}[K(x)] \le H(P)+K(P)+O(1)$.
- **Solomonoff induction is Occam plus Bayes, with a bound that does not grow with n.** Its prior $2^{-K(P_i)}$ gives total error at most $K(P)+H(P)$. Per-sample loss therefore falls like $K(P)/n$, much faster than the empirical $n^{0.23}$ rate quoted in the slides. It is incomputable, so MDL turns it into an objective: loss plus description length, which is regularization.
- **Parameter count is the wrong description length. Maximize runtime at fixed description length.** Overparameterized models generalize and big models distill into small ones. So the lecture treats a model as (description length, runtime) and scales runtime through depth (looping), width (MoE), and sequence (tokenization, pause tokens, CoT).
- **Looping and MoE flip their verdicts in the data-efficient regime.** In the one-pass regime, unique layers beat looped layers and MoE beats dense. With limited data and many epochs, looping can beat scaling unique parameters (Chen et al. 2026, about 2.2x compute-efficiency gain), and MoE may tolerate fewer epochs (Jha et al. 2026). This is the assignment.
- **Flat minima are cheaper to describe.** Flatter solutions need fewer bits at every error tolerance (Hochreiter and Schmidhuber 1997). Smaller batch, higher or non-decayed learning rate, and SAM reduce sharpness and often help generalization. This is not universal (parameterization dependence, negative correlations).
- **When data-limited, keep everything and augment.** Compress all data points instead of filtering. Augmentation adds invariances the compressor did not infer and can be read as spectral clustering over an augmentation-defined similarity graph, which is why it helps despite the Data Processing Inequality.

## Detailed Notes

### Framing and Outline [slides 1–7]
- Last week's five principles for extracting value from limited data: regularization (statistics), sharpness (optimization), description length (architecture), conditioning on less related data (fine-tuning, in-context learning), and procuring more data (augmentation, filtering). This week revisits items 1 to 3 and 5 through compression.
- Outline: algorithmic information theory, then three applications (description length in architecture, sharpness in optimization, exploiting inefficiencies via data).
- The deck states the treatment is not rigorous (it ignores semimeasures, constants, and so on) and cites Kolmogorov complexity as inspiration for methods that generalize.

### Information Theory: Codes, Entropy, Cross-Entropy [slides 8–23]
- Shannon (Bell Labs, 1948) asked how many bits it takes to send symbols over a channel.
- Worked example: symbols apple, banana, cherry, durian with probabilities 1/2, 1/4, 1/8, 1/8. A fixed 2-bit code costs 2 bits per symbol. The code $0, 10, 110, 111$ costs $\tfrac12\cdot1+\tfrac14\cdot2+\tfrac18\cdot3+\tfrac18\cdot3 = 1.75$ bits. It is prefix-free, so a decoder never needs separators.
- General rule: give symbol $i$ a length of about $-\log p_i$ (rounded up). Conversely, any prefix-free code defines $q_i \propto \exp(-s_i)$.
- **Shannon source coding theorem:** $H(P) \le \mathbb{E}_{x\sim P}|f(x)| \le H(P)+1$, with $H(P)=\mathbb{E}[-\log P(x)]$. Entropy ties together the inherent randomness of a distribution (a fair coin is maximal) and the difficulty of compressing samples from it.
- A suboptimal code with implicit $Q$ pays the cross-entropy $H(P,Q)=\mathbb{E}_P[-\log Q(x)]$. Then $H(P,Q)-H(P) = \mathbb{E}_P[\log P(x)-\log Q(x)] = \mathrm{KL}(P\|Q)$. Cross-entropy at least entropy is the same statement as the source coding theorem.
- Summary: compressing a distribution costs its entropy, and minimizing cross-entropy loss is minimizing bits and minimizing KL divergence.

### Complexity Theory: Kolmogorov Complexity [slides 24–36]
- Shift from optimally coding samples from a known distribution to the algorithmic view: complexity is the length of the program that produces something.
- Setup: a Turing machine maps program bitstrings $h$ to outputs $x$ if it halts. Prefix-free machines have no program that is a prefix of another. A universal machine $U$ simulates any other machine given its description.
- **Kolmogorov complexity:** $K(x)=\min_h\{|h| : U(h)=x\}$. All zeros and $0101\ldots$ are low (a short loop emits them). A random string has high complexity with high probability.
- Machine-independence: if $U'$ gets a short description, $U$ can simulate it, so $K_U(x)\le K_{U'}(x)+|U'|$. Complexity is universal up to an additive constant.
- **Distributional complexity** $K(P)$ is the shortest program that evaluates likelihoods (given $x$, output $P(x)$).
- **Algorithmic coding theorem:** $H(P)\le \mathbb{E}_{x\sim P}[K(x)]\le H(P)+K(P)+O(1)$. The lower bound is just Shannon. The upper bound comes from the lemma $K(x)\le -\log P(x)+K(P)+O(1)$. The program has three parts: encode $P$ ($K(P)$ bits), run a prefix-code builder ($O(1)$), and Shannon-encode $x$ under $P$ ($-\log P(x)$ bits).
- $K$ as a compressor induces the universal distribution $\propto 2^{-K(x)}$. It can be written as a mixture of all computable hypotheses weighted by their complexity: $2^{-K(x)}\lesssim \sum_i 2^{-K(P_i)}P_i(x)$.

### Induction: Solomonoff and MDL [slides 37–48]
- The real question is induction: given observations, infer the generating process. Example: predict the next bit of $0010111010110101011110001\_$ from an unknown program.
- Two classical principles. Occam's razor: among consistent theories, take the simplest (but what does simple mean?). Bayes' rule: $P(H_i|D)=P(D|H_i)P(H_i)/\sum_j P(D|H_j)P(H_j)$.
- **Solomonoff induction** (1964) uses the prior $\sum_i 2^{-K(P_i)}P_i(x)$. The posterior is $P(P_i|S)\propto P_i(S)2^{-K(P_i)}$ and the next-bit prediction is $P(0|S)=\sum_i P_i(0|S)P(P_i|S)$. This is Bayesian inference over all programs with a simplicity prior, combining Occam's razor, Bayes, and a universal complexity.
- **Error bound:** $\mathrm{KL}\big(P,\sum_i 2^{-K(P_i)}P_i\big)\le \mathbb{E}_P[-\log(2^{-K(P)}P(x))]=K(P)+H(P)$ up to constants. Entropy grows with sequence length but $K(P)$ does not, so the excess error is a constant and the loss decays like $K(P)/n$. The slides contrast this with the $n^{0.23}$ rate measured earlier in the course.
- **MDL:** Solomonoff induction is incomputable, so reformulate it as an objective, $\mathrm{MDL}(h)=\min_h\{H(P,Q_h)+K(Q_h)\}$. Solomonoff's argument gives $\mathrm{MDL}\le H(P)+K(P)$. This equals last week's regularization recipe: add a description-length penalty to the train loss, and different definitions of description length give different methods.
- Example: weight decay is the parameter-norm notion, $L(\theta)=H(P,Q_\theta)+\|\theta\|^2/2$ (Van Camp and Hinton 1993).

### Architecture: Maximize Runtime at Fixed Description Length [slides 49–65]
- Parameter count is a poor description length: overparameterized models generalize, and large models distill into small ones, so capacity is not saturated.
- Intuition credited to Minhak: choosing an architecture picks both a description length and a program runtime. Instead of minimizing description length, **maximize runtime subject to a description-length budget**. The slides draw a scaling axis along which runtime grows while the description stays fixed.
- **Depth, looping:** reuse the same layer repeatedly, so runtime rises with description fixed. From the Capacity assignment (lecture 15), looped layers always hurt versus unique layers in the one-pass regime, consistent with prior work. In the data-efficient (multi-epoch) regime Chen et al. 2026 show looping can beat scaling unique parameters. In the slide's plot, loss falls as loop count rises (1 to 12) across a 5e17 to 1e19 FLOP sweep, with a stated 2.2x compute-efficiency gain and tuned weight decay mattering.
- **Width, Mixture of Experts:** the opposite move, fixed runtime (activated parameters) with larger description length (total parameters). In the one-pass regime, more experts with one active improved performance, as in the assignment. There is limited evidence that MoEs tolerate fewer epochs and generalize worse than dense models (Jha et al. 2026). The assignment revisits looping and MoE with a data-efficiency lens.
- **Sequence dimension:** tokenization, where the prediction is smaller vocabulary for less data (supported by Chai 2026). This contrasts with compute-efficient tokenization results that grow the vocabulary with compute (Tao et al. 2024). **Pause tokens** insert placeholder tokens to buy more runtime, are similar to looping, and had initial experiments in Goyal et al. 2024. **Chain of thought** lets the model decide which tokens to spend, with Quiet-STaR (Zelikman et al. 2024) as an early pre-training exploration. Pause tokens and CoT are labeled open problems for pre-training.

### Optimization: Sharpness as Compressibility [slides 66–80]
- Folklore (Keskar et al. 2016): flatter minima generalize better. Jiang et al. 2019 compare generalization measures by correlation with the generalization gap. Reciprocal-alpha sharpness magnitude scores 0.516, sum-of-Frobenius over margin 0.381, PAC-Bayes 0.360, path-norm over margin 0.305, final gradient noise 0.292, Frobenius over spectral 0.243, cross-entropy 0.147, and parameter count -0.15.
- **MDL argument** (Hochreiter and Schmidhuber 1997): specify weights by repeatedly halving the hypothesis class. A flat minimum tolerates a coarse interval in each coordinate, so it needs fewer bits for the same error threshold. This is the conceptual twin of quantization: functions whose loss is insensitive to lower precision have shorter descriptions. Flat minima need fewer bits at every tolerance, so their minimum description length is lower.
- **Levers for lowering sharpness:** (1) small batch size, (2) high learning rate (peak, or schedules that do not decay), and (3) Sharpness-Aware Minimization. More stochastic training bounces out of sharp minima toward flat ones.
- **Batch-size evidence:** large batches did worse with limited data (LeCun 1998, Keskar 2016). It reappears for one-pass training (Marek et al. 2025) and infinite-compute pre-training (Min 2026). The plotted FineWeb-Edu loss is nearly flat for small batches and shoots up past about 256 to 1024 for SGD, Adafactor, Adam, and Muon (SGD worst, Muon most robust). A 153M-model sweep has a loss minimum near global batch 64 sequences. The slide warns that $\beta_2$ must be tuned.
- **Learning rate:** the assignment tests whether higher peak or non-decayed rates improve generalization.
- **SAM** explicitly reduces sharpness and helps generalization, especially with label noise. It may be minimizing an average-case rather than worst-case sharpness (Wen et al. 2022).
- Caveat: reducing sharpness does not always help. Dinh et al. 2017 show parameterization dependence, and Andriushchenko et al. 2023 find negative correlations.

### Data: Filter Less, Generate More [slides 81–93]
- Under a data constraint, we want more points: filter less and generate more.
- **Filtering:** pipelines usually keep only high-quality data for cost reasons. When data-constrained it is better to compress everything (Goyal et al. 2025 for CLIP-style multimodal models, Mohri et al. 2026 for language models).
- Keeping all the data is not the end. The Data Processing Inequality says that for deterministic $X'=f(X)$, $I(Y;X')\le I(Y;X)$ with $I(Y;X)=H(Y)-H(Y|X)$. Yet augmentation (color shifts, rotations, crops, a hat pasted onto a photo) still helps. So models are not optimal compressors of real data. Augmentation lets training run much longer than usual and has been critical for modern ML.
- **Mixup** (Zhang et al. 2018) interpolates input-output pairs, called "cursed" yet effective. AutoAugment (Cubuk et al. 2018) searches for augmentations. Removing domain dependence is an open question.
- **Why it helps:** augmentation supplies invariances the compressor has not inferred (for example, a flipped image keeps its class). Architectures can hard-wire them: protein and molecule models enforce 3D translation, rotation, and permutation invariance (Ngo et al. 2025), and vision models can ignore image angle (Tai et al. 2019). Augmentation gets the same effect without changing architecture, objective, or optimizer.

### Augmentation as Spectral Clustering [slides 94–103]
- Detour into contrastive self-supervised learning: learn embeddings from unlabeled data for downstream tasks with few labels. The dominant method is SimCLR (Chen et al. 2020). A variant uses the **spectral contrastive loss**, which upweights similarity for positive pairs (same source) and downweights it for different ones.
- Build a graph over all possible data points. Similarity between $x_i$ and $x_j$ is the likelihood that the augmentation process generated both. Its embedding can be very high or infinite dimensional, so we take a low-rank approximation.
- **Core theorem** (HaoChen et al. 2022): up to normalization, the minimizer of the spectral contrastive loss gives embeddings equal to the low-rank approximation of this graph, which is spectral clustering. An augmentation therefore implicitly defines a new relational structure over the data.
- Summary: keep as much data as possible, and use domain-specific augmentations to inject information a non-optimal compressor would otherwise miss.

### Overall Summary [slide 104]
- Algorithmic information theory yields useful design intuitions even where its literal prescriptions are impractical. Each lever works only "sometimes": minimizing sharpness for optimization, maximizing expressivity at fixed description length for architecture, and filtering less while generating more for data.

## Concepts Introduced
- [[Entropy]] — expected code length of the optimal compressor, $H(P)=\mathbb{E}[-\log P(x)]$.
- [[Cross-Entropy Loss]] — expected bits when coding $P$ with a code built for $Q$; the training loss.
- [[KL Divergence]] — excess code length $H(P,Q)-H(P)$.
- [[Shannon Source Coding Theorem]] — optimal expected prefix-code length lies between $H(P)$ and $H(P)+1$.
- [[Kolmogorov Complexity]] — length of the shortest program that outputs a string, universal up to a constant.
- [[Algorithmic Coding Theorem]] — $H(P)\le\mathbb{E}[K(x)]\le H(P)+K(P)+O(1)$.
- [[Solomonoff Induction]] — Bayesian prediction with the simplicity prior $2^{-K}$; error bounded by $K(P)+H(P)$.
- [[Minimum Description Length]] — minimize loss plus model description length; regularization from an information view.
- [[Layer Looping]] — reuse layers to add runtime at fixed parameters; helps in data-limited regimes.
- [[Mixture of Experts]] — fixed activated compute with larger total parameters.
- [[Pause Tokens]] — placeholder tokens that add sequence-dimension runtime.
- [[Sharpness]] — loss-landscape curvature, linked to generalization through compressibility.
- [[Sharpness-Aware Minimization]] — explicitly minimize loss under weight perturbation.
- [[Data Processing Inequality]] — deterministic maps cannot add mutual information.
- [[Data Augmentation]] — adds invariances a non-optimal compressor misses.
- [[Mixup]] — interpolate input-output pairs as augmentation.
- [[Spectral Contrastive Loss]] — contrastive objective whose optimum is a low-rank approximation of the augmentation graph.
- [[Tokenization]] — vocabulary size as a runtime-versus-description knob; smaller vocabulary for less data.

## Connections to Other Lectures
- **Lecture 16 (Generalization 1):** the regularization and description-length principles are formalized here. Weight decay is MDL with a norm penalty.
- **Lectures 8–9 (Loss landscapes, edge of stability) and 5:** sharpness, batch size, and learning-rate effects on flat minima feed the optimization section.
- **Lectures 14–15 (Expressivity and Capacity quiz):** looping and MoE results from the capacity assignment are the one-pass baseline reversed under data efficiency.
- **Lecture 3 (Scaling laws):** the $n^{0.23}$ data-scaling exponent is compared with Solomonoff's $K(P)/n$.
- **Lecture 18 (Generalization quiz):** reviews these ideas. Lecture 6 (Muon) also appears in the batch-size plot.
- Related courses: cs336 and cme295 on tokenization, MoE, and chain of thought.

## Open Questions
- Which description length matches deep nets, given that parameter count and norm both fail? Is runtime-at-fixed-description a predictive axis?
- Do pause tokens or CoT help in pre-training, as opposed to RL?
- Can augmentation be discovered without domain knowledge?
- When does lower sharpness fail to help, given parameterization dependence?
- Does MoE really generalize worse over many epochs?
