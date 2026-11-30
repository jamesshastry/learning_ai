---
type: Lecture Notes
title: "Architecture 1: Signal Propagation in Time"
course: CS 312 Deep Learning Alchemy
university: Stanford
lecture_id: "12"
slide_url: https://deep-learning-alchemy.github.io/assets/slides/lecture_08.pdf
tags: [sequence-models, rnn, lstm, attention, attention-sinks, state-space-models, linear-attention, gated-deltanet, memory-capacity, signal-propagation]
timestamp: 2026-10-27T00:00:00Z
---

# Architecture 1: Signal Propagation in Time

**Course:** CS 312 Deep Learning Alchemy
**Slides:** [PDF](https://deep-learning-alchemy.github.io/assets/slides/lecture_08.pdf)

*Notes generated from slides only; no lecture recording was available.*

## TL;DR
Lecture 11 asked how signals travel through depth. This lecture asks the same question along the sequence axis, and the answers turn out to be very different, because the inputs depend on position and the weights are shared across time. The slides generalize the end-to-end Jacobian to a causal block matrix $M_{ts}=\partial y_t/\partial x_s$ and name three concerns: retention (can a signal travel far), mixing (can the right item be stored and retrieved), and capacity (how much can be carried). Part 1 covers retention, from vanilla RNNs (exploding or vanishing products of Jacobians) to the LSTM's residual-like cell with a forget gate. Part 2 covers mixing in attention: direct paths, the no-op problem and attention sinks, and the recurrent forms of linear attention (Mamba-2, Gated DeltaNet). Part 3 covers capacity: fixed-size states versus a growing KV cache, how many key-value pairs a state can hold, and the pitfalls of probe-based measurements. The lecture ends with hybrids (Qwen's 3:1 Gated DeltaNet to attention mix).

## Key Takeaways
- **Time is not just another depth axis.** An RNN looks like a very deep network with tied weights and fresh inputs at every step, but the fixes differ. Time mixing can use short, direct connections (attention) and does not need sequential depth, whereas in depth we really did need to make deep stacks trainable.
- **The generalized Jacobian has three jobs: retention, mixing, capacity.** The lower-triangular block matrix $M$ with blocks $M_{ts}$ says how well information flows between any pair of positions (retention), how different inputs interact (mixing), and how many inputs can pass through at once (capacity). The architecture trade-off is how to balance them.
- **The LSTM is the "residual connection" of time.** The cell update $c_t=f_t\odot c_{t-1}+i_t\odot g_t$ gives a near-identity path for error across 1,000+ steps. Unlike depth, a dead unit in time means dropped inputs, so a forget gate that can downscale the carry is preferred over simply dropping units.
- **Depth-era init tricks did not transfer.** Orthogonal/unitary RNNs, edge-of-chaos init, and diagonal-timescale S4/LRU all solve toy tasks (T of 784 to 1,000+) but gave no language-modeling gains, until Mamba added input-dependent gating. Sequence models need stability across time, not just a good initialization.
- **Attention makes softmax's sum-to-one constraint a liability.** Rows must sum to one, so a head that wants a no-op has to dump mass somewhere. Many heads dump it on a useless token (first token or [SEP]), producing attention sinks and massive activations. Sigmoid attention without normalization cuts the sink on token 1 from 18.2% to 0.4% at equal loss; gating (Qwen3) cuts sink activation from 46.7% to 4.8%.
- **Linear attention is an RNN with a matrix state.** $S_t=S_{t-1}+k_tv_t^\top$, $y_t=q_t^\top S_t$ gives parallel (quadratic) training and serial (linear) inference. Adding a decay gate gives Mamba-2/RetNet, and adding a delta-rule erase gives DeltaNet and Gated DeltaNet.
- **Capacity is bounded by state size, and linear readouts underuse it.** A vector state holds $d$ numbers, a matrix state $d\times N$, a KV cache $2dt$. With $d_k=64$, outer-product memory fits about 64 random pairs, best linear about 128, and softmax over a cache around $e^{14}\approx 1.2$M. Probe-based capacity benchmarks (MQAR) can mislead because of learning-rate sensitivity and over-optimization.

## Detailed Notes

### Recap and Framing: Attention Residuals, Then Time [slides 1–8]
- Opening recap from lecture 11: **attention residuals** let a layer take a weighted average over the distant past of layer outputs. The query is a learned vector per layer, and keys and values are the residual outputs. The suggested initialization is uniform over previous layers, which is very much not identity. The softmax could concentrate on a few layers (skipping others, i.e. "dead layers"), but in practice it works well.
- Last lecture's concerns: getting 1000+ layer networks to train, and the fundamentals (Jacobian, variance tracking). This lecture asks whether time is the same problem. It is "very much not", and one reason is that we have position-dependent inputs and weight sharing.
- The RNN diagram: depth runs vertically across blocks 1..L, time runs horizontally across $h_1,\dots,h_t$, each step applying the same $W_h$ and a tanh to the new input $x_t$.
- Historical parallel: RNNs and LSTMs were hard to train, much like very deep nets before ResNets (Pascanu et al. 2013; Jozefowicz et al. 2015; Collins et al. 2017; Melis et al. 2017).

### A Generalized End-to-End Jacobian: Retention, Mixing, Capacity [slides 9–12]
- In depth, the end-to-end Jacobian maps last-layer gradients to the first layer, and its spectrum says how gradients shrink or explode across layers.
- In time, each output $y_t$ depends on many causal inputs $x_s$, $s\le t$. Define $M_{ts}=\partial y_t/\partial x_s\in\mathbb{R}^{d\times d}$ and stack them into a lower-triangular block matrix $M$ ($M_{ts}=0$ for $s>t$).
- Three reading questions: **retention** (does signal travel between any pair of inputs, as before), **mixing** (how different inputs interact, and whether the right piece can be stored and retrieved), **capacity** (how many inputs propagate and how many bits can be stored).
- Plan: Part 1 retention (RNN to LSTM), Part 2 mixing (attention), Part 3 capacity (SSMs vs LSTMs).

### Part 1a: RNNs as Very Deep Networks [slides 13–16]
- Vanilla RNN: $h_t=\tanh(W_xx_t+W_hh_{t-1})$. The Jacobian across time is a product of per-step Jacobians: $\frac{\partial h_t}{\partial h_s}=\prod_{r=s+1}^{t}\mathrm{diag}(\tanh'(a_r))W_h$.
- Same failure mode as depth: with $\gamma$ bounding the nonlinearity's derivative, $\|\partial h_t/\partial h_k\|\le(\gamma\,\sigma_{\max}(W_h))^{t-k}$, so gradients diverge exponentially from unit singular value. Tied weights make this worse than the untied deep case.
- There is again a very narrow "window of stability". The standard RNN trick, **gradient clipping**, controls only the exploding side. Gradients remain degenerate and can still vanish (Pascanu, Mikolov & Bengio 2013, arXiv 1211.5063).

### Part 1b: LSTM as a Residual Connection in Time [slides 17–20]
- Hochreiter & Schmidhuber 1997: $c_t=c_{t-1}+i_t\odot g_t$, $h_t=o_t\odot\tanh(c_t)$. The **constant error carousel** $c$ is a residual connection through which the cotangent flows back across time. Input gate $i$ gates writes, and the output $h$ is gated per step. This learns with 1,000+ steps, like a ResNet.
- Variance growth and branch ratios: lecture 11 showed it is hard to balance skip vs residual variance (post-norm scales the residual and biases later layers; pre-norm does the opposite). Layer norm was originally invented for input scales in an RNN.
- Recurrent solution, the **forget gate** (Gers, Schmidhuber & Cummins 2000): $c_t=f_t\odot c_{t-1}+i_t\odot g_t$ downscales the "residual". Why prefer it over what we did in depth? In depth, dead units are wasted compute; in time, dead units are inputs we drop, so it matters more to use all steps.
- Principles carry across architectures: LSTM has gated recurrence whose gates depend on previous outputs (nonlinear), while modern SSMs have linear temporal dependence and nonlinear input gating, e.g. Mamba $h_t=e^{-\Delta_tA}\odot h_{t-1}+\Delta_tBx_t$ (Graves 2013; Gu & Dao 2023).

### Part 1c: Can Depth Tricks Remove the Gates? [slide 21]
- Table of attempts: IRNN / unitary RNN (orthogonal or unitary $W_h$) works on toy tasks to T of 1,000+ but gives no language-model gain. Critical (edge-of-chaos) init works at T=784 but not for LMs (PTB 89.9 vs 83.8). S4/LRU (diagonal timescales) handles Path-X but gives no LM gain until Mamba.
- Conclusion: sequence modeling needs more than initialization, namely stability across time (Le 2015; Arjovsky 2016; Chen 2018; Gu 2021; Orvieto 2023).

### What Actually Matters in LSTMs, and Why Attention Won [slides 22–31]
- Around 2015 LSTMs had many successes: handwriting generation (Graves 2013) and text generation with cells tracking interpretable features (Karpathy et al. 2015).
- **GRU** (Cho et al. 2014): merge forget and input gates and merge cell and output: $h_t=(1-z_t)\odot h_{t-1}+z_t\odot\tilde h_t$, $\tilde h_t=\tanh(Wx_t+U(r_t\odot h_{t-1}))$. One recurrent state suffices in principle if you forget only when new information needs the room.
- Large sweeps: Greff et al. (8 variants × 3 tasks × 200 runs) found only the forget gate and output tanh essential (coupling input and forget, or dropping peepholes, did not matter; removing the forget gate or output activation hurt). Jozefowicz et al. (10,000 runs) found a forget bias of 1 makes an LSTM roughly equal to a GRU, and nothing improved on the LSTM.
- Study lessons: Greff (5,400 runs) tune learning rate first, the rest barely interacts; Britz et al. 2017 (250k GPU-hours) report seed variance and deep decoders need residuals; Melis et al. 2017 a tuned LSTM beats newer cells.
- Context use in LSTM LMs is shallow: ablations suggest about 200 tokens, with word order mattering only in the last ~50 (Khandelwal et al. 2018; Miller & Hardt 2019).
- For time we are not inherently after sequential processing. We can connect inputs directly to outputs and use per-position, input-dependent gates to decide mixing. That is attention, where we want shallow rather than deep. Transformers scale better with model size and with context beyond 100–200 tokens (Kaplan et al. 2020).
- Summary: retention is one-dimensional signal propagation over time; the LSTM is the residual solution; like residuals it does not guarantee learnable units; attention exploits the lack of any need for depth.

### Part 2a: Attention as Gated Direct Access [slides 32–37]
- $y_t=\sum_{s\le t}A_{ts}v_s$, $A_{ts}=\frac{e^{q_t\cdot k_s/\sqrt d}}{\sum_{r\le t}e^{q_t\cdot k_r/\sqrt d}}$, with $A_{ts}\ge0$, $\sum_sA_{ts}=1$ (convex weights). Big advantage is path length (Vaswani et al. 2017 Table 1); the cost is deciding what the weights should be.
- What mixing do we want? **Sharp retrieval** (needle-in-a-haystack), **averaging** (topic or diffuse information), and **no-op** (upper layers with no need for temporal info). The slide plots these as attention weight vs past position: a spike, a flat profile, and near zero everywhere.

### Part 2b: Attention Sinks and Redundant Heads [slides 38–48]
- BERT (Clark et al. 2019): many heads put most weight on [SEP]. Over half of middle-layer attention goes to it, with no meaningful gradient activity.
- Translation (Voita et al. 2019): removing 38 of 48 heads costs only 0.15 BLEU; the remaining 10 have interpretable roles such as tracking position. Michel, Levy & Neubig 2019 found similar.
- Some heads do crucial work: **induction heads** (Olsson et al. 2022) copy-and-track past in-context tokens, but need scale (multiple layers, FLOPs) to learn.
- **Attention sink** (Xiao et al. 2023): beyond the first two layers most heads attend heavily to the first token, whose value is about 0. In StreamingLLM sliding windows, evicting the first token's KV degrades perplexity to 5,158; fix with an explicit sink token or attention gating.
- Massive activations on the first token erase residual contributions and form a "universal key"; adding explicit key/value bias removes them (Sun, Chen, Kolter & Liu 2024).
- Ablation on the sum-to-one constraint (Gu et al. 2025, ICLR; arXiv 2410.10781): softmax sink 18.2%, loss 3.73; sigmoid normalized by the sum 30.2%, 3.74; sigmoid with no normalization 0.4%, 3.70. At 1B parameters: softmax 45.1% (3.07) vs unnormalized sigmoid 2.5% (3.10).
- Fixes for letting attention do nothing: sink logits (gpt-oss; denominator sum > 1), a learnable sink token with a zero value slot, sigmoid attention, and attention gating (Qwen3; sink activation 46.7% to 4.8%).

### Part 2c: From Attention to State-Based Mixing [slides 49–58]
- Attention is $\rho(QK^\top)V$. With $\rho$ the identity, $QK^\top V=Q(K^\top V)$, cutting cost from $n^2d_k+n^2d_v$ to $2nd_vd_k$ (Shen 2018; Katharopoulos 2020; links to fast weight programmers).
- Recurrent form: $S_t=S_{t-1}+k_tv_t^\top$, $y_t=q_t^\top S_t$. The duality means training with the parallel quadratic form and inference with the serial linear one. Weighting $S_{t-1}$ by a constant $\gamma$ gives RetNet.
- **Mamba-2**: $S_t=\gamma_tS_{t-1}+k_tv_t^\top$, $y_t=q_t^\top S_t+v_t^\top D$, with $\gamma_t=f(x_t)$ input dependent. Gating makes linear attention more expressive and keeps duality.
- **Gated DeltaNet**: $S_t=\gamma_t(I-\beta_tk_tk_t^\top)S_{t-1}+\beta_tk_tv_t^\top$ with $\gamma_t,\beta_t$ functions of $x_t$. $\beta=0$ is a no-input op, and $(I-\beta kk^\top)$ erases content in the direction of the current key (related to fast-weight and test-time-training ideas).
- What each recurrence does per step: GRU/LSTM/Mamba average each channel; linear attention adds; Mamba-2/RetNet forget then add; DeltaNet forgets in the key subspace and writes.
- Forget vs store trade-off (1.3B models, accuracy %): Mamba-2 falls off at 8K needle tasks (passkey 99.2/98.8/65.4/30.4 at 1K–8K), DeltaNet is forced to retain and fails on long noisy essays (number-in-essay 98.4/45.6/18.6/14.4), Gated DeltaNet lets the gates zero out memory (number in essay 100/99.8/92.2/29.6) and is widely adopted.
- Mixing summary by operation: attention needs a sink for no-op, averages with uniform attention, and does sharp retrieval via large KV inner products; gated recurrence leaves state unchanged with $z=0,\alpha=1$ and can express EMA-style averaging; delta recurrence no-ops with $\beta=0,\alpha=1$ and can store $d$ linearly independent items (EMA only with a decay gate).

### Part 3a: Capacity of State-Based Models [slides 59–66]
- Attention: easy, direct propagation and unlimited precise recall, but quadratic systems cost and complex mixing (positions, sinks). LSTM/SSM: linear time and simple local mixing, but bounded long-range capacity and complicated training.
- Jelassi et al. 2024: transformers learn to copy from far fewer examples and generalize to longer strings; a fixed state must compress the input while a KV cache keeps every token. Pretrained Mamba loses at copying even when perplexity matches.
- State sizes: vector (RNN/LSTM) $d$ scalars, with quadratic compute cost to grow; matrix (linear attention, DeltaNet, Mamba-2) $d\times N$ with $N$ free to grow; KV cache $2dt$, growing linearly in time (quadratic total cost).
- LSTM capacity (Collins et al. 2017): variants all memorize about 1 number per unit; differences are in trainability.

### Part 3b: Linear Memory and How Many Pairs Fit [slides 67–70]
- Store $S=\sum_iv_ik_i^\top$, read $Sk_j=v_j(k_j^\top k_j)+\sum_{i\ne j}v_i(k_i^\top k_j)$: signal plus interference.
- Write/read rules: outer product (Hebbian, linear attention), delta rule $S\leftarrow S-\beta(Sk-v)k^\top$ (DeltaNet), best linear $S=VK^+$ (idealized delta), KV cache plus softmax $\sum_i\mathrm{softmax}(\beta k_i^\top q)v_i$, and an MLP $W_2\sigma(W_1q)$ with keys in $W_1$ and values in $W_2$ (Wang 2026 blog; Schlag et al. 2021; Geva et al. 2021).
- Pairs that fit (random unit keys/values, $d_k=64$, where interference equals signal): outer product about $d_k=64$; best linear and ReLU MLP about $2d_k=128$; squared-ReLU MLP $\approx 2d_k^2/3\approx2{,}700$; cubed-ReLU $\approx2d_k^3/15\approx35{,}000$; softmax with $\beta=\sqrt{d_k}$ about $e^{14}\approx1.2$M. More nonlinear readouts separate far more keys.

### Part 3c: Probing Capacity, Pitfalls, and Hybrids [slides 71–78]
- MQAR (Arora et al. 2023 Zoology; 2024 Based): context of key-value pairs then queries. Attention sits top (large state, high accuracy), sliding window is unfavorable, and various SSMs push the Pareto frontier. Highly dependent on the toy task and often over-optimized for.
- Pitfalls (Okpekpe & Orvieto 2025): attention trains nearly anywhere in learning rate while Mamba and Hyena have a narrow window, and a typical coarse LR grid can miss it. Recurrent models gain from width (more state), attention from depth.
- Takeaways: an $N$-element state holds at most $N$ numbers, but linear readouts can significantly underuse it; probes are important but trained probes and toy tasks are pitfalls.
- In practice: the newest Qwen models (Qwen Next) are 3:1 Gated DeltaNet to attention hybrids with good inference characteristics. There are few controlled ablations, though some evidence of low loss at small hybrid ratios.
- Recap: signal propagation and trainability echo lecture 11, but time mixing can use short direct connections, and the main concerns are systems-architecture trade-offs. These are still works in progress.

## Concepts Introduced
- [[Retention, Mixing, and Capacity]] — three axes of the generalized end-to-end Jacobian for sequence layers
- [[Recurrent Neural Network]] — tied-weight recurrence that behaves like a very deep network across time
- [[Exploding and Vanishing Gradient Problem]] — products of per-step Jacobians diverge exponentially from unit singular value
- [[Gradient Clipping]] — RNN trick that bounds exploding gradients but not vanishing ones
- [[LSTM]] — gated recurrence with a constant-error carousel, a residual path in time
- [[Forget Gate]] — gate that downscales the carried state so no inputs are lost
- [[Gated Recurrent Unit]] — LSTM simplification merging forget/input gates and cell/output
- [[Attention Sink]] — heads dumping weight on a useless token because softmax must sum to one
- [[Sigmoid Attention]] — unnormalized attention allowing a true no-op, removing sinks
- [[Linear Attention]] — reordering $Q(K^\top V)$ gives linear cost and an RNN with matrix state
- [[Gated DeltaNet]] — decay plus delta-rule erase gating on a matrix state
- [[State-Space Models]] — Mamba-style linear temporal recurrence with input-dependent gating
- [[Associative Memory Capacity]] — how many key-value pairs a state and readout can store before interference equals signal
- [[Induction Head]] — head that copies and tracks past in-context tokens
- [[KV Cache]] — state that grows linearly with time, storing every key and value
- [[Hybrid Attention Models]] — mixes of attention and linear recurrent layers (Qwen 3:1)

## Connections to Other Lectures
- **Lecture 11 (Signal Propagation in Depth):** same Jacobian and variance-tracking toolkit, residual versus skip balance, and attention residuals; the LSTM forget gate is the time analogue of the branch-ratio fix.
- **Lecture 13 (Quiz Review: Architecture 1):** covers stability for both depth and time.
- **Lecture 14 (Architecture 2: Expressivity):** extends the capacity question to what each mixer can represent.
- **Lecture 3 (Basics):** the LR-sensitivity pitfalls in MQAR echo the importance of tuning the learning rate first.
- **Lectures 8–9 (Loss Landscapes):** the narrow "window of stability" for RNN training parallels the narrow stable LR basins.
- **CME295 (Transformers & LLMs):** background on self-attention and the KV cache.

## Open Questions
- Can a sequence mixer match attention's capacity and sharp retrieval without its quadratic cost, or is some hybrid the equilibrium?
- What is the right controlled ablation for hybrid ratios, given that the evidence so far is thin?
- Do attention sinks serve a useful function (e.g., stabilizing representations) beyond acting as a no-op, given that sigmoid attention removes them at equal loss?
- Which readout nonlinearity gives the best capacity per parameter, and how does it interact with trainability?
- How much of recurrent models' reported weakness is architecture versus narrow learning-rate windows missed by coarse sweeps?
