---
type: Lecture Notes
title: "Architecture 1: Signal Propagation in Time"
course: CS 312 Deep Learning Alchemy
university: Stanford
lecture_id: "12"
video: https://youtube.com/watch?v=9lrkGaHZbJk
slide_url: https://deep-learning-alchemy.github.io/assets/slides/lecture_08.pdf
tags: [sequence-models, rnn, lstm, attention, attention-sinks, state-space-models, linear-attention, gated-deltanet, memory-capacity, signal-propagation]
timestamp: 2026-10-27T00:00:00Z
---

# Architecture 1: Signal Propagation in Time

**Course:** CS 312 Deep Learning Alchemy
**Video:** [YouTube](https://youtube.com/watch?v=9lrkGaHZbJk)
**Slides:** [PDF](https://deep-learning-alchemy.github.io/assets/slides/lecture_08.pdf)

## TL;DR
Tatsunori Hashimoto follows the depth lecture with the other axis of a language model: time. He first finishes one leftover topic, attention residuals (used in Kimi models). He then names two reasons why time is different from depth: every position carries an input you cannot drop, and the weights are shared across positions. He frames the whole lecture with a generalized Jacobian $M_{ts}=\partial y_t/\partial x_s$ and three questions: retention (can a signal travel far), mixing (can the model combine the right inputs), and capacity (how much can the state hold). Part 1 goes from vanilla RNNs (exploding and vanishing gradients, gradient clipping) to the LSTM, whose cell is a residual path in time, and to the forget gate and GRU. Attention then replaces long sequential paths with direct connections. Part 2 shows that softmax attention is good at sharp lookup and averaging but bad at doing nothing, which creates attention sinks and massive activations. It then derives linear attention, Mamba-2 and Gated DeltaNet. Part 3 asks how many key-value pairs a state can hold, warns that probe benchmarks like MQAR are fragile, and ends with hybrids such as Qwen's 3:1 Gated DeltaNet to attention mix.

## Key Takeaways
- **Time is not just a very deep network.** In depth, a block that does nothing is fine. In time, a dropped step means a lost input ("Every single one of these inputs is very important to us"). Time models also share weights across positions, so the per-step Jacobians point the same way and blow up faster than in depth.
- **Three questions organize sequence design.** Retention is the old depth question (can $x_1$ reach $y_7$). Mixing asks how many inputs combine in an output and whether that is done well. Capacity asks how many facts the state can carry. Inputs are usually much bigger than the state, so capacity really matters here.
- **Gradient clipping was the RNN workaround, not a fix.** It bounds only the exploding side. Clipped gradients are often not a descent direction, so the loss plateaus far above where it should.
- **The LSTM is a residual connection in time, and the forget gate makes it work.** The original LSTM (1997) had a near-identity cell path. But writes made the cell variance grow, so recent inputs were washed out. The forget gate (Gers et al. 2000) gives data-dependent control of that variance. Hashimoto says the modern LSTM really starts there.
- **Attention wins because time does not need to be sequential.** Depth must be sequential; time does not. Attention connects every input directly to every output, so the longest path is O(1). The costs are quadratic compute in sequence length and a mixing problem.
- **Softmax attention cannot easily do nothing.** Weights must sum to one. Upper layers often want no new information, so heads dump weight on a useless token. This makes attention sinks and huge activations on position 0. Unnormalized sigmoid attention or gated attention removes sinks with little or no loss cost.
- **Linear attention is an RNN with a matrix state.** Dropping the softmax lets you compute $Q(K^\top V)$, which is linear in length. Train in parallel, run inference as a recurrence. Add a forget gate and you get Mamba-2. Add an input gate and a delta-rule erase and you get Gated DeltaNet, the most widely used modern design.
- **Capacity is fuzzy and hard to measure.** An $n$-dimensional vector holds about $n$ numbers. Linear readouts use a matrix state poorly; softmax over a KV cache has by far the best signal-to-noise. Probe tasks like MQAR are overfit by papers, and Mamba trains only in a very narrow learning-rate window. In practice, everyone builds hybrids with a little attention.

## Detailed Notes

### Leftover from depth: attention residuals [00:05–04:32]
- The standard residual transformer has identity skip connections. An **attention residual** replaces the skip with a learned weighted average (a convex combination) over the outputs of all earlier blocks. Each block can then read directly from any earlier block, instead of all blocks reading and writing one shared residual stream.
- Upside: richer information flow. Downside: the depth lecture showed that gating residuals is dangerous. If no block reads from a module, its gradient is dead and it is never used again.
- Systems cost enters for the first time in this course. Attending over every layer costs memory for backpropagation, so in practice you attend over groups of layers ("blocks").
- This breaks the "identity is special" rule from last lecture. The initialization is uniform attention over all earlier blocks, which is very far from identity. Even so, with careful setup it works, and Kimi has deployed it in large models.

### Why time is different from depth [04:32–08:05]
- Both problems need a signal to travel a long path. Early fixes in time mirror fixes in depth, but modern solutions are "just conceptually very different".
- **Position dependence:** in depth, if block 3 is an identity, later blocks can do the work. In time, dropping step 3 loses that step's input.
- **Weight sharing:** time models slide the same weights across positions, so they are stationary and handle variable-length input. Depth uses different weights per layer.
- Training long RNNs was hard; the paper titled "On the difficulty of training recurrent neural networks" exists for a reason. Hashimoto recalls these struggles from grad school. The assignment asks students to train RNNs.

### The generalized Jacobian: retention, mixing, capacity [08:05–12:14]
- The depth lecture used the end-to-end Jacobian: the best linear approximation of the network, which shows whether signals blow up. Time models have many inputs and many outputs, so the Jacobian becomes a lower-triangular block matrix with blocks $M_{ts}=\partial y_t/\partial x_s$.
- Three readings: [[Retention, Mixing, and Capacity]]. Retention: can signal go from $x_1$ to $y_7$? Mixing: which inputs feed $y_t$, how sensitive is it to each, and do they interact well? Capacity: how many items can affect the output, i.e. how many facts can the model remember while reading?
- Inputs are often far bigger than outputs (a long context to predict one token) and bigger than the state. This lecture is language-model-centric, and no single architecture does everything once systems costs count.

### Part 1: RNNs and exploding/vanishing gradients [12:14–17:12]
- A [[Recurrent Neural Network]] is the tanh MLP from the depth lecture with an extra input $W_xx_t$ at each layer and a loss at each step: $h_t=\tanh(W_xx_t+W_hh_{t-1})$.
- Stacking tanh layers is unstable unless weights are carefully initialized and scaled. In practice, trainability "went off a cliff" past some sequence length; you could tune your way to stability only up to a point.
- [[Exploding and Vanishing Gradient Problem]]: the end-to-end Jacobian is a product of per-step Jacobians. If top eigenvalues line up and exceed 1 it explodes; below 1 it vanishes. Pascanu, Mikolov and Bengio show the same vanishing / exploding phase picture as in depth, with only a narrow stable slice.
- RNNs used [[Gradient Clipping]] instead of a structural fix: run in the unstable regime and clip. This is "sketchy" because clipped gradients are degenerate by definition, and they can still vanish.
- Student question: what does "degenerate" mean? Unclipped, gradients overflow numerically. Clipped, the step is often not a descent direction, so the loss plateaus (e.g. at 6 or 7 when it should reach 3).
- It is worse than depth because every step has the same weights, so the same sensitive directions multiply again and again.

### Part 1: LSTM, forget gate, data-dependent gating [17:12–25:30]
- Historically the residual idea came to time before depth. The original [[LSTM]] (Hochreiter and Schmidhuber) has a cell $c_t$ that runs across time with an identity path, plus a gated write: input gate $i_t$ times candidate $g_t$. Output $h_t$ depends on $c_t$ and feeds back into the gates, so the gates depend on the input and on time. On toy tasks it learns dependencies thousands of steps long.
- Problem with this "proto-LSTM": the residual variance grows as you keep writing. As with pre-norm, early writes dominate and later contributions shrink. In depth that was acceptable; in time it is "pretty fatal", because the most recent positions matter most.
- Side note: layer norm was first motivated by normalizing what is added back into an RNN.
- The fix is the [[Forget Gate]]: $c_t=f_t\odot c_{t-1}+i_t\odot g_t$, which can shrink the cell. Dead units in time are dropped inputs, so the model must sometimes forget to make room.
- Student question: why not use post-norm? Post-norm can over-weight the last layers instead. The real need is [[Data-Dependent Gating]]: the model must be able to say "this input is important, let it in now". Fixed norms cannot do that, and depth has no per-layer inputs, which is why sequence models have many more data-dependent gates.
- The modern LSTM really starts with Gers, Schmidhuber and Cummins; without the forget gate you get nowhere near modern LSTM performance.
- [[State-Space Models]] follow the same pattern: a state carried with a near-identity path, a forget-like decay and a write. The key difference: LSTM gates depend on $h_{t-1}$ (nonlinear in time), which blocks parallel computation. Newer models remove that dependence to gain parallelism.

### Can depth tricks remove the gates? LSTM demos [25:30–27:06]
- Attempts to use depth-style init tricks (orthogonal weights, critical init) to train plain deep RNNs have "failed on language models". Some gating or nonlinearity, as in Mamba, is needed.
- Classic LSTM demos: handwriting generation and Karpathy's text LSTM, where some units track interpretable features of the text.

### GRU, large sweeps, and why LSTMs fell out of use [27:06–33:05]
- The [[Gated Recurrent Unit]] merges the forget and input gates into one weighted average, which keeps the state near unit variance. The cost: you cannot simply zero out your history; "Every erasure has to be linked to a write." When the model is always at capacity this is a fine simplification.
- Student question: could you fully write ($z_t=1$) and then forget? Yes, but you must always write something new to forget; you never get a clean empty state. In practice this is workable, which is why GRUs compete with LSTMs.
- Around 2015, large architecture searches and sweeps found that coupling gates or adding peepholes did nothing, while removing the forget gate or output tanh broke training. The conclusion: no obvious free lunch beyond a tuned LSTM or GRU.
- Two reasons nobody trains LSTMs now. (1) They use only several hundred positions of context, while modern models take tens of thousands. (2) They are serial in both forward and backward passes, so GPUs sit idle. Architecture design is [[Architecture-Systems Co-Design]]: "It has to be a good architecture that fits well on your hardware."

### Attention: direct connections instead of long paths [33:05–37:17]
- Attention began in machine translation, as a learned version of word alignment: at each output step, the input is a weighted average over an RNN run on the source.
- The key break from depth: depth must be sequential; time need not be. If you can look up the right word directly, you can be shallow and connect inputs straight to outputs, with input-dependent gating deciding the mix.
- Kaplan et al. show transformers use extra context and model size much better than LSTMs. Attention "is short circuiting" retention, much like a residual connection makes training easier.
- Student question: why is everyone trying to get rid of attention? It is quadratic in sequence length, and it has fixable issues like attention sinks.

### Part 2: what mixing do we want? [37:17–40:39]
- Attention: $y_t=\sum_{s\le t}A_{ts}v_s$ with softmax weights over $q_t\cdot k_s$. Max path length is O(1), cost is quadratic.
- The model must turn a variable-length past into a fixed-size input, so it must mix positions. Three kinds of mixing: **sharp retrieval** (a name at position 7), **averaging** (is this a movie review?), and **no-op** (take nothing from the past).
- Softmax handles the first two well. It is bad at no-op because it always forms a weighted average. Upper layers often already have what they need in the residual stream and just want the MLP.

### Part 2: attention sinks and massive activations [40:39–49:02]
- BERT studies (Clark, Manning and others): middle layers put a lot of weight on the meaningless [SEP] token, with no special gradient flow. Machine-translation studies deleted most heads with little loss. Many of these heads were implementing no-ops.
- Not all heads are idle. [[Induction Head]]s look back, find a position and copy what follows. This is easy for attention and "very, very difficult for LSTM-style models".
- [[Attention Sink]]: from layer 0 up, heads shift from local diagonal patterns to putting most weight on position 0. In streaming inference with [[KV Cache]] eviction, throwing out the first token made perplexity blow up, because the model relied on it for no-ops.
- [[Massive Activations]] (Sun, Chen, Kolter and Liu): huge activation spikes at position 0 dominate anything written to the residual stream and act as a "universal key" heads can always attend to. An explicit key-value bias or a special sink token makes them go away.
- [[Sigmoid Attention]]: softmax and normalized sigmoid both show sinks; sigmoid with no normalization has essentially none. Removing normalization hurts "but not by that much", and the result holds at 1B parameters.
- Fixes once you know the problem is no-op: a softmax whose denominator has an extra logit (so weights can sum to less than one), a special sink token, removing the normalizer, or [[Gated Attention]], an input-gate-like multiplier on the attention output. Gating is popular (Qwen3) and is in the assignment.
- Student questions: Is the sink bad for performance? Hashimoto is not sure; removing it helps in one study but not another. Why enforce it explicitly? A TA notes a general principle: when the model naturally finds an invariant (as with norm equilibria and hyperball), enforce it directly. How does the model know token 1 is special? Often it is a BOS token, and position embeddings also tell it.

### Part 2: from attention to state-based mixing [53:00–01:00:44]
- Materializing $QK^\top$ costs $n^2d_k$. Long-running agents push $n$ ever higher, so we want cost quadratic in $d_k$, not $n$.
- [[Linear Attention]]: with no nonlinearity, move the parentheses, $Q(K^\top V)$, and cost becomes $2nd_vd_k$. Unrolled, it is an RNN: $S_t=S_{t-1}+k_tv_t^\top$, $y_t=q_t^\top S_t$. Train with the parallel matrix form, run inference with the cheap recurrent form. This "very simple and basic observation" opened up the modern family of state space models.
- [[Mamba-2]]: add a forget gate $\gamma_t$ to linear attention, $S_t=\gamma_tS_{t-1}+k_tv_t^\top$, plus a direct term $v_t^\top D$. The parallel form survives, so you get hardware efficiency and extra expressiveness.
- [[Gated DeltaNet]]: $S_t=\gamma_t(I-\beta_tk_tk_t^\top)S_{t-1}+\beta_tk_tv_t^\top$. $\beta_t$ is an input gate. $(I-\beta kk^\top)$ acts like a projection that removes what was stored along the new key before writing. This is the [[Delta Rule]]. It is like the GRU's "erase when you write", but per direction instead of shrinking the whole state.
- Q&A: the $D$ term in Mamba passes the current input straight to the output (Mamba also uses a short convolution). $\gamma_t$ and $\beta_t$ should be two different small MLPs of $x_t$. Does compressing into one state hurt retrieval? Up to the rank of $S_t$, orthogonal keys store exactly; past that, keys interfere. Delta-style models erase old keys, so they interfere less than Mamba, which keeps adding.

### Part 2: matrix states and the trade-offs [01:01:27–01:09:00]
- LSTM and GRU carry a vector state the size of the hidden layer, so a bigger state means a bigger network. Matrix states decouple state size from per-step compute, which is why they memorize much better.
- On synthetic retrieval: decay-only models like Mamba-2 fall off past 8K context. DeltaNet does better but, without input gating, long noisy inputs overwrite what it needs. All of them fail under heavy long-context stress.
- Summary: attention is great at averaging and sharp retrieval, bad at no-op (now easy to fix), and its real drawback is systems cost. LSTMs no-op and average easily but cannot do sharp retrieval, because erasing one token means erasing the whole state. Gated DeltaNet-style models can hold several linearly independent items and forget selectively.
- Student point: a no-op means "add nothing" in attention but "keep the same state" in a delta recurrence. Hashimoto agrees.

### Part 3: capacity [01:09:00–01:17:53]
- Attention can store a huge amount in its KV cache and look it up anytime. Modern SSMs train well enough, so the focus shifts to capacity: fit as much as possible into the state.
- Transformers copy long strings far better than older SSMs, though matrix-state models are closing the gap.
- Collins, Sohl-Dickstein and Sussillo (2017): LSTMs store about 3 to 5 bits of task-specific information, and an $n$-dimensional vector state stores about $n$ numbers. LSTM variants differ in trainability, not capacity.
- [[Associative Memory Capacity]] for matrix states (framing from a former Stanford student's blog): read $S$ with a key and you get signal ($v_j$ times $k_j^\top k_j$) plus interference from all other stored pairs. Write rules compared: outer product (linear attention), delta rule, best linear (least squares), softmax over a cache, and an MLP memory (used in test-time training). In the simulation, best linear stores exactly up to the key dimension; delta and linear attention are worse; softmax attention has much better signal-to-noise, though it "is cheating" by using far more memory.
- [[Multi-Query Associative Recall]] (Arora et al.): accuracy versus state size. Attention is at the top but has a huge state; Mamba sits on a good Pareto frontier; convolutions and sliding-window attention are worse. The task is brittle and "overoptimized" by papers.
- Pitfall: Mamba solves the task only in a tiny learning-rate window. A sweep in factors of 10 could jump right over it. "The empirical stuff is very important... but it can be very difficult sometimes to actually measure it."
- Summary: $n$-dimensional vectors hold $n$ numbers; linear readouts cannot read out everything a matrix stores; careful empirical probing is needed.

### Hybrids and recap [01:17:53–01:20:06]
- [[Hybrid Attention Models]]: Qwen uses three Gated DeltaNet layers per attention layer, paying a third of the quadratic cost and making long-context serving much cheaper. "Basically everybody" does this. A careful study finds ratios like 6:1 or 12:1 still work on many tasks: you need some attention, but not much. Hybrids can even beat pure attention.
- Recap: the RNN story echoes depth, but attention is a different idea built on short, direct connections. The rest is driven by systems trade-offs: attention is good but too expensive, so how far can linear attention and matrix memory go? Unlike earlier lectures, "it's still a work in progress."

## Notable Quotes
- "In depth, I can ignore certain blocks... But in time, we cannot do that. We can't afford that luxury. Every single one of these inputs is very important to us." [06:32]
- "Whenever you're training an RNN, there is a point... up to which you can hyperparameter tune your way to stability. And after that, we're just out of luck." [14:00]
- "Funnily enough, technically, the residual connection for time happens earlier than the residual connection for depth." [17:21]
- "What we want here is data-dependent norm control." [22:52]
- "Every erasure has to be linked to a write." [28:12]
- "It can't just be a good architecture. It has to be a good architecture that fits well on your hardware." [32:27]
- "Now, in temporal structures, we don't actually need to be sequential. That's not an inherent constraint for us." [34:31]
- "There's a third operation, which it is much less good at handling, which is to do nothing." [39:28]
- "If you normalize, and the model wants to do a no op, it will find a way to do a no op by turning one of your tokens into a sink token." [47:03]
- "Somehow, it seems to be the case that you need some attention. But you don't need that much attention." [01:18:59]
- "This is much more of like it's still a work in progress." [01:20:04]

## Concepts Introduced
- [[Retention, Mixing, and Capacity]] — three readings of the generalized Jacobian for sequence layers
- [[Recurrent Neural Network]] — tied-weight recurrence that acts like a very deep network across time
- [[Exploding and Vanishing Gradient Problem]] — products of same-weight Jacobians blow up or shrink
- [[Gradient Clipping]] — RNN workaround that bounds only exploding gradients
- [[LSTM]] — gated recurrence whose cell is a residual path in time
- [[Forget Gate]] — gate that shrinks the cell so new inputs can get in
- [[Data-Dependent Gating]] — gates computed from the input, needed because every step has an input
- [[Gated Recurrent Unit]] — merges forget and input into one weighted average
- [[Architecture-Systems Co-Design]] — an architecture must also fit the hardware
- [[Induction Head]] — head that finds a past position and copies what follows
- [[Attention Sink]] — weight dumped on a useless token because softmax must sum to one
- [[Massive Activations]] — huge position-0 activations that act as a universal key
- [[Sigmoid Attention]] — unnormalized attention that allows a true no-op
- [[Gated Attention]] — a gate on the attention output, used in Qwen3
- [[KV Cache]] — attention's state, growing with every token
- [[Linear Attention]] — $Q(K^\top V)$, an RNN with a matrix state
- [[State-Space Models]] — recurrent models with linear-in-time state updates and parallel training
- [[Mamba-2]] — linear attention plus an input-dependent forget gate
- [[Delta Rule]] — erase along the key, then write
- [[Gated DeltaNet]] — forget gate, input gate and delta-rule erase on a matrix state
- [[Associative Memory Capacity]] — how many key-value pairs fit before interference equals signal
- [[Multi-Query Associative Recall]] — toy probe of state capacity
- [[Hybrid Attention Models]] — a few attention layers mixed with many linear recurrent layers

## Connections to Other Lectures
- **Lecture 11 (Signal Propagation in Depth):** same Jacobian and variance tools; pre-norm vs post-norm, dead units, and attention residuals. The forget gate is the time version of controlling branch variance.
- **Lecture 13 (Quiz Review: Architecture 1):** reviews stability in depth and time.
- **Lecture 14 (Architecture 2: Expressivity):** the next lecture leans further into systems and what each mixer can represent.
- **Lecture 3 (Basics):** the Mamba learning-rate window echoes the course's first-lecture warning to sweep the learning rate carefully.
- **Lectures 8–9 (Loss Landscapes):** the narrow stable window for RNNs parallels narrow stable learning-rate regions.
- **Hyperball optimizer (Optimization lectures):** cited as another case of enforcing an invariant the model finds on its own.

## Open Questions
- Can a recurrent mixer match attention's sharp retrieval and capacity without its quadratic cost, or are hybrids the end state?
- What hybrid ratio is best, and how well do toy results like 12:1 transfer to real workloads?
- Do attention sinks do any useful work beyond acting as a no-op? Hashimoto was unsure whether removing them helps performance.
- Is there a good theory of capacity for matrix states with nonlinear readouts?
- How much of the reported weakness of recurrent models comes from narrow learning-rate windows missed by coarse sweeps?
