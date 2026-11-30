---
type: Lecture Notes
title: "LLMs 101 (Supplementary)"
course: CS 312 Deep Learning Alchemy
university: Stanford
lecture_id: "02"
slide_url: https://deep-learning-alchemy.github.io/assets/slides/llms_101_slides.pdf
tags: [llm-basics, pretraining, transformer, cross-entropy, optimization, adamw, rope, initialization, training-stack, scaling-recipe]
timestamp: 2026-09-23T00:00:00Z
---

# LLMs 101 (Supplementary)

**Course:** CS 312 Deep Learning Alchemy
**Slides:** [PDF](https://deep-learning-alchemy.github.io/assets/slides/llms_101_slides.pdf)
**Handout:** [PDF](https://deep-learning-alchemy.github.io/assets/slides/llms_101_handout.pdf)

*Notes generated from slides only; no lecture recording was available.*

## TL;DR
A vocabulary-building tour of the course's default pretraining stack: DCLM text tokenized with a 4096-token vocabulary and packed into 1024-token rows, a decoder-only pre-norm transformer (RMSNorm, RoPE, QK norm, SwiGLU) trained with next-token cross-entropy and AdamW under a linear warmup/decay schedule. The lecture is not about phenomenology; it fixes the defaults and notation that every later experiment varies. The handout adds precise definitions and a "Our setting" note for each config field.

## Key Takeaways
- **Four ingredients define any run.** Data, architecture, objective and optimization. Later lectures change one at a time and predict the effect on held-out loss.
- **The objective is per-token cross-entropy on held-out text.** $L(\theta)=\mathbb{E}[-\log Q_\theta(x)]$ in nats per token; perplexity is $e^{L}$. Training and validation loss are the primary outcome.
- **The default optimizer recipe is AdamW with many small knobs.** Peak LR 0.003, $\beta_1=0.9$, $\beta_2=0.95$, weight decay 0.1 (masked), clip at norm 1, 1% warmup then linear decay, batch 64, 9,375 steps.
- **Architecture details exist for stability.** Residuals, pre-norm RMSNorm and QK norm control scale. RoPE gives relative positions, SwiGLU gives the MLP nonlinearity.
- **Initialization is dimension-aware.** Matrices use std $1/\sqrt{d_{in}}$; embeddings and unembeddings share one Gaussian drawn at different scales.
- **One-parameter model ladder.** Depth $L$ sets width $d=64L$, heads $H=L$, $d_{ff}=3.5d$; parameters grow about $d^3$, so compute climbs fast.
- **Diagnostics are RMS statistics.** Track RMS of parameters, activations and gradients, per module or globally, as optimization-health signals.

## Detailed Notes

### Scope and the Four-Part Cartoon [slides 1–8]
The lecture is for students who need the "vocabulary" of deep learning or have trained models without seeing the internals; it is not for those who have taken CS 336 or want phenomenology. The agenda is the default training stack, the code in the repo, and a personal experiment workflow. The pre-training cartoon builds a model with parameters $\theta$ and adds, one slide each:
- **Data:** a distribution over inputs (e.g. internet text).
- **Architecture:** how $\theta$ maps to a prediction (a transformer producing log-likelihoods).
- **Objective:** the error of $\theta$ via a loss (cross-entropy on predicted likelihoods).
- **Optimization:** how the model updates from its loss (gradient descent).

The stack is admittedly not state of the art, but it reflects real practice, and students are told they need not memorize every component.

### Data [slides 9–10; handout §2]
Documents are tokenized (SentencePiece, $V=4096$ including special tokens), joined with boundary markers and concatenated, then chunked into fixed rows. The default is 600,000 rows of 1024 tokens: one BOS token that is not predicted plus 1023 targets. A row can hold pieces of several documents and a long document can span rows, so chunk and document boundaries differ. Attention is not reset at a boundary token.
- 600,000 rows give 614.4M input tokens and 613.8M targets per pass. The pool is 9.6M DCLM rows, shuffled with `data_seed=42` before taking the subset.
- Attention cost is quadratic in context length. Rows are stored as binary arrays that are memory-mapped.
- Validation uses a fixed set of 1,000 DCLM rows, evaluated about 100 times per run and at the final step.

### Objective: Autoregressive Cross-Entropy [slides 11–14; handout §1]
An autoregressive model factorizes $Q_\theta(x)=\prod_i Q_\theta(x_i\mid x_{<i})$. The loss is
$$L(\theta)=\mathbb{E}_{x\sim P}\Big[-\sum_i \log Q_\theta(x_i\mid x_{<i})\Big],$$
normalized per token (the handout divides by $T-1$). The slide's example: if the true next token ("pickle") gets probability 0.05, it costs $\log(1/0.05)=4.605$ nats.
- Natural logs give nats; $\exp(L)$ is perplexity. Comparing loss across different tokenizers or data is unsafe.
- Training uses the true prefix (teacher forcing). A causal mask lets all positions be predicted in parallel; sampling is only for generation.
- There is no label smoothing, padding mask or auxiliary loss, and the loss is computed in fp32. Weight decay lives in the optimizer, not the reported loss.
- Validation estimates the population objective; repeatedly selecting designs on it makes it part of the design process, so a final test set is needed for independent assessment.

### Optimization Loop [slides 15–19; handout §3.1–3.3]
A minibatch estimates the gradient: $\theta_{t+1}=\theta_t-\alpha\nabla_\theta\hat L_s(\theta_t)$. Backpropagation computes the last layer's gradient first and then earlier layers via the chain rule; PyTorch autograd records the graph. The common workflow is: take a batch, compute the loss, divide by `num_micro_batches`, call `loss.backward()`, then `optimizer.step()`.
- **Batch size 64** means 65,536 input tokens per update.
- **Gradient accumulation** splits a logical batch into $M$ microbatches, with parameters fixed until all have contributed. Clipping and the update happen once. It saves activation memory but is not bitwise identical, and compilation is disabled when $M>1$.
- **Epochs:** the default is 1.0 epoch, so $600{,}000/64=9{,}375$ steps. Training stops at the budget, not on validation plateau. Epochs and distinct examples are different interventions even at equal token counts.

### Learning-Rate Schedule, Momentum, Adam [slides 20–22; handout §3.4–3.6]
Default schedule: warmup for the first 1% of steps (93 steps), then linear decay, peak 0.003. For $S$ steps and $W$ warmup steps, $\alpha_s=\alpha_{max}\,s/W$ during warmup and $\alpha_{max}(S-s)/(S-W)$ after. Alternatives are cosine decay, $\alpha_{max}(1+\cos\pi u)/2$, and warmup-stable-decay (flat, then decay over the last $x\%$; `wsd0.1` is a 10% decay). The scheduler starts at index zero, so the first warmup update has zero LR.
- **Momentum:** $b_s=\mu b_{s-1}+g_s$, $\theta_{s+1}=\theta_s-\alpha_s b_s$. It accelerates when successive gradients agree and cancels when they disagree. This buffer sums gradients, unlike Adam's $(1-\beta)$ averaging, so LR interpretations differ.
- **Adam** keeps a first moment $m_s$ and second moment $v_s$ (EMA of squared gradients), with bias correction, and updates $\theta\leftarrow\theta-\alpha\,\hat m/(\sqrt{\hat v}+10^{-8})$. One motivation for normalizing is smaller steps on noisy coordinates. Defaults are $\beta_1=0.9$, $\beta_2=0.95$.
- The default optimizer is AdamW (fused on CUDA). The SGD option uses momentum $\mu=\beta_1$ and coupled L2.

### Weight Decay, Clipping, Precision, Diagnostics [slides 23–25; handout §3.7–3.12]
- **Weight decay** $\lambda=0.1$ is decoupled in AdamW: $\theta\leftarrow(1-\alpha_s\lambda)\theta-\alpha_s\hat m/(\sqrt{\hat v}+\epsilon)$, so it scales with the LR schedule. Embeddings, norm scales and biases are excluded; an untied output projection is decayed.
- **Gradient clipping** rescales the global gradient by $\min(1,c/\lVert g\rVert_2)$ with $c=1$. It keeps direction but does not bound Adam's update norm, and weight decay is not bounded by it. Diagnostics taken right after backward see the pre-clip norm.
- **Precision:** the `mp` recipe keeps parameters, gradients and Adam state in fp32 with bf16 autocast; no grad scaler. Loss, RMSNorm and RoPE trig are in fp32.
- **Seeds:** `model_seed` (initialization) and `data_seed` (row selection and order) are separate. Seeds do not guarantee bitwise GPU determinism.
- **Diagnostics:** $\mathrm{RMS}(a)=\sqrt{n^{-1}\sum a_i^2}$, which divides by entry count unlike the norm. Logged are parameter, activation and pre-clip gradient RMS every 100 steps. Resuming a checkpoint restores optimizer moments, whereas loading weights starts a fresh optimizer.

### Architecture Overview, Residuals, Norms [slides 26–31; handout §4.1–4.5]
Dimension names: batch $B$, length $T$, vocab $V$, depth $L$, width $d$, heads $H$ with head size $d_h$, MLP width $d_{ff}$. The model is $H^{(0)}=E[X]$, then $L$ blocks each mapping $B\times T\times d$ to the same shape, then a final RMSNorm, unembedding to $B\times T\times V$ and softmax. The default depth is 8. The embedding is a $V\times d$ lookup table, equivalent to a one-hot matmul.
- **Residual:** $x\mapsto x+f(x)$ around attention and MLP, giving gradients an identity path. The lecture notes it can be "weirdly important" to get this right (a link to lecture 01).
- **Pre-norm block:** $H'=H+\text{Dropout}(\text{Attn}(\text{RMSNorm}(H)))$, then $H_{out}=H'+\text{Dropout}(\text{MLP}(\text{RMSNorm}(H')))$. Post-norm would normalize after the add.
- **RMSNorm:** $h_i\gamma_i/\sqrt{d^{-1}\sum_j h_j^2+10^{-5}}$. There is no mean subtraction, no offset, no batch statistics, and $\gamma$ starts at 1 with no weight decay.

### Attention, RoPE, QK Norm, MLP [slides 32–40; handout §4.6–4.10]
Single head: $Q=YW_Q$, $K=YW_K$, $V_a=YW_V$, scores $S=QK^\top/\sqrt{d_h}+C$ with causal mask $C$ ($-\infty$ above the diagonal), $P_a=\mathrm{softmax}(S)$, output $P_aV_aW_O$. The $T\times T$ matrix $P_a$ gives each position a weighted average over earlier values. Multi-head runs $H$ heads in parallel, concatenates $Hd_h$ dimensions and projects back with one $W_O$. Defaults: $d_h=64$, $H=8$, $d=512$, with $H$ growing and $d_h$ fixed as $d$ grows. Grouped-query attention exists but is off.
- **RoPE** rotates coordinate pairs of queries and keys by angle $t\omega_i$, $\omega_i=\theta^{-2i/d_h}$ with base 500,000. Since $R(t\omega_i)^\top R(u\omega_i)=R((u-t)\omega_i)$, $Q^\top K$ depends only on the offset $u-t$. Values are not rotated, there are no learned position parameters, and the architecture limit of 131,072 positions is separate from the trained context of 1,024.
- **QK norm:** an RMSNorm over each head's 64 query and key coordinates (after RoPE), another stability trick that reduces dependence of scores on raw norms.
- **SwiGLU MLP:** $\text{MLP}(Y)=(\text{SiLU}(YW_g)\odot YW_u)W_d$ with $\text{SiLU}(z)=z\sigma(z)$, bias-free, $d_{ff}=1792$ for $d=512$. It acts per token and does not mix positions.

### Unembedding, Dropout, Initialization, Scaling [slides 41–46; handout §4.11–4.14]
Unembedding maps $d$ to $V$ logits, and softmax $p_v=e^{z_v}/\sum_u e^{z_u}$ is translation invariant (subtract the max for numerical safety). Weight tying is off by default.
- **Dropout:** mask $m_i\sim\text{Bernoulli}(1-p)$ and rescale by $1/(1-p)$ (the slide writes $1/p$ with $p$ as keep probability). It is disabled at evaluation, and the default is $p=0$.
- **Initialization:** truncated Gaussian on $[-3,3]$, rescaled. Attention and MLP matrices have std $1/\sqrt{d_{in}}$, RMSNorm scales start at 1, and from one base table $A$ the embedding is $A/d$ and the unembedding $A^\top/\sqrt d$, aligned at the start but independent afterwards. There is no depth-dependent residual scaling.
- **Scaling recipe:** $L$ blocks, $d=64L$, $H=L$, $d_h=64$, $d_{ff}=3.5d$ (d4: $d=256$; d8: 512; d12: 768; presets d4 to d18). Attention and MLP parameters grow about $d^3$, so larger models trained on more tokens are expensive. Changing the preset does not change LR, batch size or steps. A depth-only comparison needs a custom config.
- The final slide hands off to a walkthrough of the repository code and runs.

## Concepts Introduced
- [[Next-Token Prediction]] — autoregressive pretraining target: predict token $x_{t+1}$ from its prefix
- [[Cross-Entropy Loss]] — mean negative log-probability of the observed next token, in nats per token
- [[Perplexity]] — $\exp$ of the per-token loss
- [[Teacher Forcing]] — conditioning on the true prefix during training
- [[Tokenization]] — mapping text to integer IDs, with a 4096-entry SentencePiece vocabulary here
- [[Gradient Accumulation]] — summing microbatch gradients before one update
- [[Learning Rate Schedule]] — warmup then linear, cosine or WSD decay
- [[Adam Optimizer]] — first and second moment EMAs with bias correction ($\beta_1=0.9$, $\beta_2=0.95$)
- [[Weight Decay]] — decoupled shrinkage toward zero, masked for embeddings, norms and biases
- [[Gradient Clipping]] — rescale the global gradient norm to at most 1
- [[RMS Norm]] — normalize each token by its root mean square, with a learned scale
- [[Pre-Norm]] — normalize the input to each residual branch, not the sum
- [[RoPE]] — rotate query and key pairs so scores depend on relative offset
- [[QK Norm]] — RMSNorm on queries and keys for stable attention scores
- [[SwiGLU]] — gated MLP, SiLU gate times an up-projection
- [[Weight Initialization]] — $1/\sqrt{d_{in}}$ truncated Gaussian; tied-direction embedding/unembedding

## Connections to Other Lectures
- **Lecture 01 (Introduction):** the residual-connection example and the prediction framing are the motivation for fixing this default stack.
- **Lecture 03 (Hyperparameter Tuning, Scaling Laws & Debugging):** varies the LR, batch size and model ladder (d4 to d18) defined here.
- **Lecture 04 (Quiz Review: Basics):** warmup, LR decay and seed variance rest on the schedule and seeds described above.
- **Lectures 05–07 (Optimization 1):** momentum, weight decay, Adam and muP formalize the optimizer components introduced here.
- **Lectures 11–13 (Architecture 1):** signal propagation through residual and norm placement builds on pre-norm, RMSNorm, QK norm and initialization.
- **Lecture 14 (Expressivity):** attention and SwiGLU MLP structure.
- **Lecture 16 (Regularization):** dropout and weight decay as regularizers.
- **Other courses:** the transformer details overlap with CS 336 and CME 295 where present in this repo.

## Open Questions
- Which defaults (LR 0.003, $\beta_2=0.95$, wd 0.1) transfer when width and depth change together?
- How much do QK norm, pre-norm and the init scheme each contribute to stability?
- Does the $1/d$ versus $1/\sqrt d$ embedding/unembedding scaling matter for the $d^3$ ladder?
- How should clipping interact with Adam, given that it does not cap the update norm?
- When does reusing the validation set across many design choices bias comparisons?
