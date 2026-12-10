---
type: Lecture Notes
title: "Quiz Review: Architecture 1 (Stability)"
course: CS 312 Deep Learning Alchemy
university: Stanford
lecture_id: "13"
video: https://youtube.com/watch?v=k5J1pvMsSdQ
slide_url: https://deep-learning-alchemy.github.io/assets/quizzes/stability_answer_slides.pdf
tags: [quiz-review, architecture, stability, residual-connections, normalization, rnn, gru, transformer, gradient-flow]
timestamp: 2026-10-29T00:00:00Z
---

# Quiz Review: Architecture 1 (Stability)

**Course:** CS 312 Deep Learning Alchemy
**Video:** [YouTube](https://youtube.com/watch?v=k5J1pvMsSdQ)
**Slides:** [PDF](https://deep-learning-alchemy.github.io/assets/quizzes/stability_answer_slides.pdf)

## TL;DR
Suhas Kotha goes through the answers to Quiz 4 (Architecture 1: stability) in about 30 minutes. The quiz asks you to predict how norm placement, residual connections and the recurrent update change activation and gradient sizes across depth and across time. A few ideas explain most answers. Post-norm pins activations at norm 1 but shrinks gradients to early layers. In the unraveled view, early layers affect the output many times, so they get bigger gradients and later layers grow the stream to keep up. The tanh RNN already has built-in norm control. A residual across time makes the hidden-state norm pile up and the gradients blow up; gates, not residuals, fix recurrence.

## Key Takeaways
- **Post-norm keeps activations flat but shrinks early gradients.** Each post-norm shrinks the output back down. In the backward pass these shrink factors multiply, so early layers get the smallest gradients. Without residuals, gradients are tiny everywhere.
- **Stream growth over depth comes from residuals, not from the layer type.** A Transformer and a tanh RNN show similar norm growth. A plain stack with no residuals or MLPs stops growing after a few layers.
- **Norms and RoPE matter much more for Transformers.** Pre-norm helps the Transformer (about 0.1) and barely moves the RNN. Post-norm hurts the Transformer and does not affect the RNN. RoPE helps the Transformer and slightly hurts the RNN.
- **The Transformer uses its context the most, so it is hurt most when context is removed.** For the last-token loss, RNN gradients fall off exponentially with distance, GRU less so. For the full-sequence loss the gradient profile is flat.
- **Residual norms can be pinned halfway through training with no real cost.** Pinning them to their values at initialization stops training.
- **One residual per block is enough to train, at about 0.1 loss cost.** In the attention-residual model, the last layer pays most attention to the latest layers.
- **"Add residuals everywhere" fails in time.** A time residual is "a horrendous idea". A norm saves part of it but is still worse than the plain RNN. The GRU wins because its gate depends on the input, and learned gates are often near 0 or 1.

## Detailed Notes

### Problem 1: Activation and gradient norms over depth [00:05–03:52]
- Three variants: remove pre-norm (residual, no norm), swap pre-norm for [[Post-Norm]], or remove the residual and keep pre-norm.
- **Activations.** No pre-norm grows slowly with depth. Post-norm stays flat. No residual has much larger, unbounded growth.
- Post-norm renormalizes every layer, so the norm is pinned at exactly 1 "by definition".
- Why the residual stream grows: the [[Unraveled View of Residual Networks]] (from the first lecture). Whatever the first layer writes to the stream affects all later layers, so early layers have more influence on the output. Later layers compete for influence by writing larger values into the stream.
- Without residuals, nothing regulates the norm, so it grows in an odd, uncontrolled way.
- **Gradients.** No residual has "crazy small" gradients at every depth. No pre-norm has the largest gradients at the earliest layers. Post-norm has the smallest gradients at the earliest layers.
- Why: under the unraveled view, early layers feed the output many more times, so they get more gradient. Post-norm reverses this. Each post-norm shrinks a grown output, and in the backward pass the shrink factors pile up. The last layer gets none; the first layer gets all of them.

### Problem 2a: Stream growth in a Transformer vs an RNN [03:56–05:25]
- Compare the residual-stream norm ratio (layer 4 vs layer 1) for the default 8-layer Transformer and the 4-layer RNN.
- **Answer: both grow about the same.** The main cause is the residual (unraveled) structure, not the layer type. So the tanh RNN grows like the Transformer.
- Extra experiment: remove the residuals, MLPs and all else. There is still some growth at first, but none after a few layers. So [[Residual Stream Norm Growth]] is tied to the usual training tricks (residuals, MLPs), not to being an RNN.

### Problem 2b: Which intervention helps which model more [05:25–09:10]
- **Answer: Transformer, RNN, Transformer.**
  - Pre-norm helps the Transformer more (about 0.1 gain vs about 0.03 for the RNN).
  - Post-norm (pre-norm off) hurts the Transformer a lot and barely changes the RNN, so the RNN has the better loss gap.
  - [[RoPE]] helps the Transformer and slightly hurts the RNN.
- Reasoning for norms: the RNN's tanh output is always in $[-1, 1]$, so it has natural norm control. Plots of layer-output quantiles show the norms change the shape of the outputs a little, but not much. The Transformer is naturally unbounded and needs norms far more. The assignment ablations already showed pre-norm helps and post-norm hurts the Transformer.
- Reasoning for RoPE: a Transformer sees all inputs at once and has few other ways to encode position. An RNN processes tokens in order, so it gets little from positional embeddings.
- Student point: an earlier lecture showed RoPE matters little next to residuals, attention and MLPs. Answer: it still helps over nothing; the earlier loss gaps were just much larger.

### Problem 3a: Removing context tokens [09:10–11:06]
- Measure last-token loss while keeping 1,023 tokens of context, then fewer, down to one.
- **Answer: B = Transformer, A = GRU, C = RNN.**
- The Transformer attends to all earlier tokens; an RNN must cram them into a fixed memory. The Transformer uses context most, so removing it hurts most.
- GRU vs tanh RNN: the [[Gated Recurrent Unit]] is built to use earlier tokens better, so removing them costs it more. A model that ignores context would be a flat line.

### Problem 3b: Gradient of the loss with respect to each hidden state [11:06–14:35]
- The gradient size at position $i$ shows how much the loss depends on that hidden state.
- **Answer:** last-token loss gives a gradient that falls off exponentially away from the end; full-sequence loss gives a roughly flat profile. See [[Gradient Decay Over Context Distance]].
- The plain RNN decays very strongly: it "does not know how to properly manage its memory", so early tokens have almost no influence. GRU is much better but still decays faster than the Transformer.
- Asides on the Transformer curve: an uptick at the end (extra focus on the most recent tokens), and a gradient about 10x larger at position 1 because of an [[Attention Sink]].
- Full-sequence loss: imagine each token depends only on the previous one. The total loss is a mix of all per-token losses, so it depends on each hidden state about equally.
- A student asked about a shaded band on the orange curve; probably error bars.

### Problem 4: Pinning residual-stream norms [15:04–18:49]
- Train half the run, record each layer's activation norm $s_j$, then rescale every activation to norm $s_j$ for the rest of training.
- **Answer: no impact** (within the $\pm 0.02$ band; slides give a 0.0043 gap). See [[Residual Norm Pinning]].
- The loss curves match almost the whole way. A small spike at the switch is expected whenever the architecture changes. Regret creeps up a little at the end but stays small.
- Why it works: the scale is fixed, but the weights can still do useful operations. Over training the RMS-over-depth curve rises then falls a bit, staying in the same range, so pinning loses little.
- Pinning to the norms of the model at initialization "just basically does not train". The trick only works after training reaches reasonable norms.

### Problem 5a: One residual per block [18:52–19:58, 23:06–23:34]
- Normally each block has two residuals (attention, MLP). Here each block has one, with attention and MLP stacked inside.
- **Answer: about 0.1 loss regret (choice D).** No residuals at all does not train; one is enough for most of the benefit, but the damage is still real.
- Asked for the reasoning, the TA said it is hard to derive; it mostly comes from intuition built by ablating residual schemes in the assignment.

### Problem 5b: Attention residuals across depth [19:58–23:56]
- [[Attention Residuals]]: each layer forms a learned mix of all earlier residual values.
- **Answer: choice D, slightly more attention to later layers.** The full heatmap shows the same pattern for most layers.
- Possible reason (not well established): later layers already attend to earlier ones, so attending to a later layer also covers earlier ones. How spread out the weights are is an empirical fact; they start uniform at initialization.
- Student ideas: an attention sink across depth, or QK norm on the depth attention. The TA notes Transformer tools were built for depth and RNN tools for time, and now ideas move between them. The rows do give the very first layer the most weight among early layers. Non-uniform initialization is untested; uniform was chosen as a stable start.

### Problem 6a: Changing the recurrent update [23:56–27:32]
- Four updates: tanh RNN, full GRU (read and write gates), [[Time Residual Recurrence]], and time residual plus a norm.
- **Answer (best to worst): GRU < RNN < normed time residual < time residual.** Slides give final losses 3.18, 3.52, 3.56 and 5.48.
- A "transformer person" might add residuals everywhere. Across time this is a bad idea: the model does not train well.
- A residual across time works only with a gate. That is how GRUs and LSTMs came about, and why Transformer work now tries gated residuals across depth (see [[Gated Residual Connection]]).
- Analysis: the state RMS is normally steady across time. With a time residual it piles up over time. As in Problem 1 (no pre-norm), gradients to early positions become huge, but the recent tokens are the ones that matter. Gradients blow up.
- The norm fixes the bad gradients, but the residual adds little, and the norm limits the model further. Lesson: add norms when they improve training stability, and remove them where you can.

### Problem 6b: Fixed vs input-dependent write gate [27:32–29:34]
- Replace the GRU's input-dependent write gate with a fixed value, tuned jointly with LR.
- **Answer: a fixed gate is far worse.** Write gate 0 is terrible (the model never looks at new input). Other fixed values are close to each other, but all are much worse than the full GRU.
- Gate statistics in the assignment: values differ a lot across layers and vary a lot within a layer. At least half of write-gate values are near 0 or 1. The model needs to sometimes write and sometimes not write at all, which no single fixed value gives. See [[Data-Dependent Gating]].

### Next unit [29:34–29:51]
The course moves from stable training to capacity: how expressive a model is, how to improve capacity, and how to remove bottlenecks. The next assignment comes out that night; no class on Tuesday so students can vote.

## Notable Quotes
- "Post-norm, by definition, is going to keep the activation norm flat." [00:45]
- "Every time you shrink it, what's going to happen is that when you're going through the backward pass, these shrink factors are going to accumulate." [03:27]
- "The naive RNN does not know how to properly manage its memory." [12:36]
- "Adding residual across time is a horrendous idea, and your model just doesn't train very well." [24:46]
- "If you don't have the gate, then you're just screwed." [25:15]
- "You should add norms when they improve your training stability and try to get rid of them where you can otherwise." [27:25]

## Concepts Introduced
- [[Post-Norm]] — normalize after the residual add; flat activations, small early-layer gradients
- [[Pre-Norm]] — normalize inside the branch; the identity path stays unscaled
- [[Residual Connection]] — identity skip path that drives stream growth and keeps gradients alive
- [[Unraveled View of Residual Networks]] — early layers feed the output many times; later layers grow to compete
- [[Residual Stream Norm Growth]] — stream norm rising with depth, similar in RNNs and Transformers
- [[Exploding and Vanishing Gradient Problem]] — gradients shrinking or growing exponentially over depth or time
- [[Recurrent Neural Network]] — tanh recurrence with built-in norm control and weak long-range memory
- [[Gated Recurrent Unit]] — gated recurrence that uses context far better than a plain RNN
- [[Data-Dependent Gating]] — input-dependent gates that beat any fixed gate value
- [[Time Residual Recurrence]] — a residual across time; hidden-state norm piles up and gradients blow up
- [[Gated Residual Connection]] — a residual scaled by a learned gate; the RNN fix now tried across depth
- [[Gradient Decay Over Context Distance]] — last-token gradients fall off with distance; full-sequence is flat
- [[Attention Sink]] — about 10x larger gradient on the first token in the Transformer
- [[Residual Norm Pinning]] — fixing stream norms halfway through training at no real cost
- [[Attention Residuals]] — each layer attends over all earlier layers' residual values
- [[RoPE]] — rotary positions; helps Transformers, slightly hurts RNNs

## Connections to Other Lectures
- **Lecture 11 (Signal Propagation in Depth):** unraveled view, pre-norm vs post-norm gradients, stream growth, attention residuals (Problems 1, 2, 4, 5).
- **Lecture 12 (Signal Propagation in Time):** RNN, GRU and Transformer gradient flow over time, gating (Problems 3 and 6).
- **First lecture of the course:** no-residual models do not train; RoPE matters less than residuals, attention and MLPs.
- **Lecture 14 onward (Architecture 2):** the capacity unit that comes next.

## Open Questions
- Why does normalizing a time residual hurt loss even when it fixes the gradients?
- Why does the last layer of an attention-residual model prefer later layers, and what happens with non-uniform initialization?
- Would an attention sink or QK norm across depth help attention residuals?
- Does pinning norms still cost nothing at larger scale or earlier in training (between initialization and halfway)?
