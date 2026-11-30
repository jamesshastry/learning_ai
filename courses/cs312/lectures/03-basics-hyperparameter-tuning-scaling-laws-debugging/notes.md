---
type: Lecture Notes
title: "Basics: Hyperparameter Tuning, Scaling Laws & Debugging"
course: CS 312 Deep Learning Alchemy
university: Stanford
lecture_id: "03"
video: https://youtube.com/watch?v=tc5AVfyWkVs
slide_url: https://deep-learning-alchemy.github.io/assets/slides/lecture_02.pdf
tags: [hyperparameter-tuning, scaling-laws, stochasticity, seed-variance, debugging, diagnostics, experimental-methodology, loss-curves, qk-norm]
timestamp: 2026-09-24T00:00:00Z
---

# Basics: Hyperparameter Tuning, Scaling Laws & Debugging

**Course:** CS 312 Deep Learning Alchemy
**Video:** [YouTube](https://youtube.com/watch?v=tc5AVfyWkVs)
**Slides:** [PDF](https://deep-learning-alchemy.github.io/assets/slides/lecture_02.pdf)

## TL;DR
Tatsu opens the course proper by arguing that deep learning is an experimental science, closer to biology than to classic CS, so everything else rests on a few universal experimental skills. The lecture has four parts that mirror Assignment 1. (1) Hyperparameters: three case studies show that untuned hyperparameters produce false conclusions, and a walk through StepFun's learning-rate/batch-size study shows what a hyperparameter landscape looks like. (2) Scaling: scaling laws are the cheap-proxy ladder that lets you run many small experiments, but they are engineered and can fail. (3) Stochasticity: seed variance, its sources, why SGD behaves like a chaotic system, and paired significance tests. (4) Debugging: what to monitor (loss curves, activations, cotangents, gradients, parameters) and the habits of known-good controls, one change at a time, and interpolation.

## Key Takeaways
- **Deep learning is run like a biology lab.** The loop is idea, code, experiment, observation, learning. What matters is a tight loop, extracting the right conclusion from each run, and designing experiments that are cheap, because each one costs time and FLOPs.
- **A failed run only says that at least one choice was bad.** The experiment is a bundle of hyperparameters with a single readout, so attribution is hard. Tuning the baseline well and changing only your idea is what lets you attribute outcomes.
- **Untuned hyperparameters create false literature.** DP-SGD "didn't work" until the learning rate and batch size were pushed orders of magnitude out. Data repetition "saturated" until weight decay was raised. Mars and Lion beat AdamW only against untuned AdamW baselines.
- **Hyperparameter search is feasible only because the world is not adversarial.** Defaults are decent and most hyperparameters decouple. The loss is roughly quadratic in log learning rate, the optimal LR shifts with batch size, model size and data size, and AdamW's default $10^{-3}$ is forgiving but leaves performance on the table.
- **Scaling laws are cheap proxies, not guarantees.** Error is a power law in data/model size (a straight line in log-log). The Marin story shows a perfect small-scale fit followed by a blown-up big run, and parameter/FLOP accounting and non-transferring optimal hyperparameters can break the fit.
- **Training noise is chaotic and source-agnostic.** Init, data order and augmentation each yield about the same run-to-run spread (about 1-1.5% std on CIFAR-10, not additive). A tiny perturbation amplifies until runs are effectively independent, even in full-batch deterministic training. Paired tests recover power that naive error-bar overlap throws away.
- **Debug by knowing normal, knowing invariances, and keeping controls.** Compare against known-good smaller runs, track internal statistics (attention max, parameter norm, activation/cotangent scale), change one thing at a time, and interpolate between a working and a broken model.

## Detailed Notes

### Framing: Deep Learning as Experimental Science [00:00–05:24]
- The course structure: the lectures cover broad phenomena from papers and folklore, and the assignments reproduce them in a controlled toy system. The staff found that not every published phenomenon carries over to the toy system, so students must verify things themselves.
- Experiment loop: researcher has an idea, it is implemented as code, run as an experiment, observed, and fed back as learning. It is "a lot more like biology than computer science". Cited exemplars are Noam Shazeer's try-everything architecture papers from the pre-LLM-secrecy Google era.
- Three skills, one per assignment part: optimizing the system (**Part 1: hyperparameters**), being efficient (**Part 2: scaling**), and measuring the right thing (**Part 3: stochasticity**, plus **Part 4: debugging**). Tatsu stresses these are craftsman skills with no algorithm to follow.

### What Is a Hyperparameter, and Why Attribution Is Hard [05:24–09:00]
- Technically a hyperparameter is anything not directly learned from data: the optimizer, learning rate, architecture (e.g. QK norm yes/no), even experiment settings. Together they go into the "deep learning black box" and produce one outcome.
- **Attribution problem:** if the loss blows up, at least one choice was bad, but you can't tell which. This is why you want a well-tuned baseline and a single differing idea.
- Not all hyperparameters matter equally. **Learning rate** is the one to tune if you can only tune one, with no theoretical reason it is so sensitive. Adam's momentum parameters look important but usually are not. Model size and step count matter but are normally held fixed to keep compute fixed. LR is iso-compute, while size and steps change cost.

### Three Case Studies: What Happens When You Don't Tune [09:00–14:30]
- **DP-SGD for private language models.** The common belief was that differentially private SGD, invented in the 2000s, is a naive method that fails on high-dimensional LMs. With batch size 32 and LR $10^{-3}$ the benchmark scored in the tens (junk), where 50s-60s is good. A hyperparameter sweep found a high-performance region at learning rate and batch size orders of magnitude larger (slides: "naive choices were almost 100x off", found via a signal-to-noise analysis). A whole sub-area of private fine-tuning followed.
- **Repeating data** (Suhas's paper). With standard recipes, more epochs on limited data stop helping (slides: no benefit past about 600M params with a 200M-token dataset, even with infinite compute). Making weight decay much larger gives clean trends, a qualitatively different curve and a changed conclusion.
- **AdamW alternatives.** AdamW has dominated for years. Mars looks better than default AdamW but matches it once AdamW's LR is retuned. Lion beats AdamW at high weight decay, but a tuned AdamW weight decay beats Lion. Different optimizers need different hyperparameters (and probably scale differently).
- Tatsu is explicit that the mistakes are reasonable and only obvious in hindsight. Hyperparameters are "intellectually boring but empirically very important".

### Searchability and the StepFun Study [14:30–25:40]
- Assignment 1 lists about 21 hyperparameters, and an arbitrary function in 21 dimensions would be hopeless to optimize. Search works because (a) good defaults accumulated over years and (b) hyperparameters mostly decouple (tuning LR may require adjusting batch size, but not everything).
- StepFun (open-science scaling-law paper on LR and batch size) as a worked example:
  - Fixing batch size and sweeping LR on a log axis gives a nice convex, roughly quadratic curve. Suhas's rule applies here: sweep in log space with factors of about 3.
  - Default $\mathrm{LR}=10^{-3}$ is "not so bad" for any batch size (AdamW is forgiving), but the optimum **shifts** with batch size and vice versa. The 2D loss surface is a tilted quadratic, so LR and batch size should be varied together to stay near-optimal.
  - Across model size $N$ and data size $D$ (dots = minimizers of the search, colors = model sizes): optimal batch size depends essentially on $D$ only, while optimal LR depends on both. Tatsu says not to memorize the functional forms. The lesson is that optimal hyperparameters move with scale.
  - Worst case you would retune for every model, and at frontier scale one run costs millions of dollars, so you cannot do ten of them for an LR search.
- Mental model: stay vigilant, because gaps between baseline and intervention can flip with LR, know how LR and batch size co-vary, and spend compute efficiently since tuning is trial and error. This is why the quizzes always sweep learning rates.
- **vmap trick:** small models underuse GPUs because of kernel-launch overhead. In JAX (and PyTorch) you can fuse runs that differ only in a value like LR (same matrix shapes) into one batched computation, launching kernels once rather than per run. Useful for large grids over small models.
- Wrap-up advice: be rigorous at falsifying your own setup, search the right variables and scales (this takes experience), and err toward a smaller scale where you can actually tune.

### Scaling: Cheap Proxies for Expensive Experiments [25:40–34:25]
- Bottlenecks in the loop: learning from results, implementation (easier with agents), and running experiments, which is FLOP-bound and gets worse because bigger labs run bigger experiments. The cost chart cited (Epoch AI, 2025) shows Grok 4 at roughly a billion dollars.
- Biology analogy: drug development uses model organisms (yeast, cancer cells) and staged trials rather than testing on humans. ML is better off because complexity can be varied continuously (shrink a model layer by layer), though no recipe for downscaling exists. This is the **scaling ladder**.
- Kaplan et al. example: 1-6 layer transformers show how loss falls as depth/size grow, which can inform how much depth to add. Nothing requires scaling plots to be linear in log-log, but they often are.
- History (drawing on CS336 lectures 9-10): Bell Labs 1993 (train classifiers on small data and extrapolate), Kolachina et al. 2012 (machine translation vs data, with a power-law form "pow3" that is today's standard), and Hestness et al. 2017 (predictable scaling in MT, language modeling and speech, and the first to see the implication of simply scaling up).
- Mental picture: with zero data you sit on a guessing plateau, then error falls predictably, then it saturates at an irreducible error set by the model class. That is a sigmoid on a log x-axis, whose right tail is a **power law**.
- Joint data/model fits: Rosenfeld et al. 2020 $\mathrm{Err}=n^{-\alpha}+m^{-\beta}+C$ and Kaplan et al. 2020 $\mathrm{Err}=\big[m^{-\alpha}+n^{-1}\big]^{\beta}$ (slide notation, with $n$ the data and $m$ the model size in the Rosenfeld form and the roles per the slide for Kaplan; the slide's plot shows loss vs tokens for models from 393.2K to 708M parameters). They answer whether you need more data or a bigger model and underpin Chinchilla-style compute trade-offs. Pre-training has the cleanest relationships. Post-training and vision also have usable ones.

### Scaling Pitfalls [34:25–39:45]
- "Scaling laws are engineered, through a lot of pain." **Marin story:** train a ladder up to a dashed line, fit a law (the fit looks great), train slightly larger models (still fine, then slightly worse), authorize the big run and it blows up. Marin's post-mortem changed several things and nailed the next scaling law.
- Things that break scaling: optimal hyperparameters change with scale (batch size and LR must be scaled, and the fits are noisy, as in the DeepSeek paper); parameter/FLOP accounting (is an embedding lookup a FLOP? whether you count non-embedding parameters explains part of the Kaplan vs Chinchilla disagreement).
- StepFun's table of papers shows they disagree wildly on optimal LR and batch size as functions of $D$ and $N$ (DeepSeek vs StepFun). Teaser: find scaling rules or invariances (e.g. LR $=O(\sqrt{\text{batch size}})$) so hyperparameters tuned small transfer up, which later lectures on optimizers and parametrization address.
- Recap: bigger models and more data are better, so you must downscale to experiment, but scaling back up is tricky. It can look good until it does not.

### Stochasticity: Is Method A Really Better Than B? [39:45–55:10]
- Motivating quiz case: "no pre-norm" vs "no RoPE" loss curves almost overlap and differ by about 0.009. Do you need another seed? First, where does randomness come from and how big is it (you measure this yourself in the assignment).
- **Sources:** (1) data choice and order (minibatch SGD; fixing a seed doesn't change the nature), (2) initialization (Glorot/Xavier uniform with bound $\sqrt{6/(D_{in}+D_{out})}$ and He normal, needed for symmetry breaking since zero is a saddle with zero gradients), (3) stochastic regularization such as dropout or augmentation, which is rare in LM work.
- **Keller Jordan's CIFAR-10 study:** histograms of final accuracy when varying only init, only data order, only augmentation, or all three look similar. The standard deviation is on the order of 1-1.5% at epoch 1 for any single source, and enabling all three barely raises it. Sources do not add. Even init, which acts only at step 0, amplifies to the same noise level.
- Mental models that fail: "SGD is GD plus small noise" and "SGD is Brownian motion" (small perturbations stay small). Better: a **chaotic system** (weather, double pendulum). Perturbed runs stay close for a while, then diverge to the equilibrium level of independent draws.
- **Edge of Stability (Cohen et al.):** full-batch GD with a small LR gives a smooth curve, but a larger LR produces semi-random loss spikes with zero sampling noise. Chaotic dynamics are amplified into apparent randomness. GPU nondeterminism is enough to seed this anyway. This returns in the loss-landscape lectures.
- Know your run-to-run std. Shazeer's GLU paper and another Google architecture paper show tiny differences (1.9x losses) that are significant given reported standard errors. The GLU gain turned out to be one of the most persistent transformer changes.
- **Paired tests:** naive method is 5 replicates, standard error $=\sigma/\sqrt{n}$, 95% CI $=1.96\times$ SE, check overlap. But the measured spread mixes run-to-run noise with variation in test examples (worse for downstream evals than for perplexity). A and B are evaluated on the same examples, so the per-example differences have small variance, and pairing removes problem-difficulty variance. Applies to agentic evals like SWE-bench, where variation is mostly problem difficulty. In practice, knowing the order of magnitude of the noise is usually enough.

### Debugging: What to Watch and How [55:10–01:12:16]
- Failure modes: training blows up, training stalls or is too slow, or the method is no better than baseline when it should be. Experts Tatsu interviewed over several months had no formal process, so this is a systematization of folklore.
- **Observables.** External: loss curves, predictions. Internal: activations (forward), gradients and cotangents (backward), parameters plus optimizer state (the "sufficient statistic" for training at a time point). Activations/cotangents/gradients localize failing layers on a static snapshot. Parameters and loss curves track temporal dynamics.
- **Loss curves are the first-line temperature check.** Pre-training is low-noise, so anomalies are visible, whereas RL reward curves are noisy and hard to judge as normal. That is a reason to learn on pre-training first.
- **LR schedule imprints on loss curves:** annealing the LR to zero faster (e.g. 1-sqrt vs linear) drops the loss faster, and a schedule that stays high then drops produces a late cliff in loss. Cyclic raise-and-drop schedules (paper cited with Martin Jaggi's group on continual learning rates) cause matching loss dips and rises, so raising the LR can raise the loss.
- **Activations and cotangents:** the Glorot-Bengio analysis noticed activations collapsing toward zero in later layers and derived scaling so forward activations, and back-propagated gradients (cotangents), stay unit scale. Activations drive prediction and cotangents drive learning.
- **Gradient statistics:** post-norm transformer gradients at init grow toward later layers, while pre-norm gradients are flat across layers. Many architectural invariants are desiderata that signals not grow or shrink with depth or width.
- **QK norm (Scaling ViTs to 22B):** put a LayerNorm on queries and keys. Without it, the big model trains and then diverges. Gradient norm only says "it diverged", parameter L2 norm grows exponentially (suspicious but no smoking gun), logit max grows, and **attention max** blows up well before the loss shows trouble. With QK norm the attention/logit maxima stay bounded.
- **Habits:** know what normal looks like (spikes, norm growth, per-layer trends), know your invariances (with LayerNorm everywhere, large weight norms may be harmless, since the norm projects them), and keep matched known-good controls (a smaller run) to localize differences.
- **Marin live example:** a big run with gated attention showed rapidly growing gate norms relative to known-good smaller runs. Large gate norms made early-layer contributions tiny (growing exponentially with depth). Because layer norms are everywhere and MLPs can amplify small deltas, it was not immediately fatal. They added light weight decay to pull the norms back and did nothing more drastic.
- **Closing tips [01:15:25–01:16:48]:** change one thing at a time, and interpolate between a known-good model and the new idea until it breaks (or starts working).

## Notable Quotes
- "Hyperparameters are very boring intellectually, but they're very, very important empirically." [14:25]
- "Scaling laws are engineered, and not only are they engineered, they're like engineered through a lot of pain." [35:18]
- "SGD is actually a very, in some ways, unnatural object in deep neural networks, which is it's much closer, maybe, to a chaotic system." [46:38]
- "You can be in a setting that's fully deterministic, and yet you will get behaviors that look stochastic back out." [48:02]
- "An experimental mindset is about being paranoid about your system. Your experiments are always trying to deceive you." [01:17:03]

## Concepts Introduced
- [[Hyperparameter Tuning]] — treat tuning as essential experimental hygiene, with LR the highest-leverage knob
- [[Hyperparameter Attribution Problem]] — a failed run only says some choice was bad, not which
- [[Learning Rate and Batch Size Surface]] — quadratic-in-log-LR landscape whose optimum shifts with batch size, N and D
- [[Vmap Hyperparameter Batching]] — fuse runs differing in a hyperparameter into one batched computation
- [[Scaling Laws]] — predictable power-law relations used as cheap proxies for expensive runs
- [[Scaling Ladder]] — staged series of model sizes from cheap experiments up to the target scale
- [[Joint Data-Model Scaling Law]] — error as a sum of data and model power-law terms plus irreducible error
- [[Scaling Law Pitfalls]] — hyperparameter drift, FLOP/parameter accounting and the Marin blow-up
- [[Training Randomness Sources]] — init, data order and augmentation, each giving similar non-additive spread
- [[Chaotic Training Dynamics]] — tiny perturbations amplify to independent-run variance, even in deterministic training
- [[Paired Comparison Testing]] — compare methods on matched examples to cancel problem-difficulty variance
- [[Activation and Cotangent Monitoring]] — track forward and backward signal scale per layer
- [[QK Norm]] — LayerNorm on queries and keys, bounding attention logits to stabilize big runs
- [[Loss Curve Diagnostics]] — reading learning-rate schedule imprints and anomalies off loss curves
- [[Known-Good Controls]] — matched working baselines and one-change interpolation for debugging

## Connections to Other Lectures
- **Lecture 01 (Introduction: Deep Learning by Prediction):** this lecture supplies the experimental skills behind the prediction framing.
- **Lecture 04 (Quiz Review: Basics):** the seed-variance, warmup and LR-decay problems apply this lecture's stochasticity and loss-curve ideas.
- **Lectures 05-07 (Optimization 1, muP & Muon):** the LR/batch-size scaling teaser (LR $\propto\sqrt{\text{batch}}$) and hyperparameter transfer are developed there.
- **Lectures 08-09 (Loss Landscapes, Edge of Stability):** the chaotic spikes in full-batch GD return in detail.
- **Lectures 11-13 (Architecture 1, signal propagation):** the activation/cotangent and pre-norm gradient analyses are developed formally.
- **Other courses:** CS336 lectures 9-10 cover scaling laws in full, and CME295 covers the transformer components (pre-norm, QK norm context).

## Open Questions
- Can scaling-law fits be validated before the big run, so a Marin-style blow-up is predictable rather than a surprise?
- Which hyperparameters actually transfer across scale, and which scaling rules (e.g. LR vs batch size) are right, given that published fits disagree?
- Why does a single source of randomness, even init, saturate to the same variance as all sources combined?
- How should one tell a fatal internal-statistic deviation from a benign one in the presence of invariances?
- How do these diagnostics carry over to noisy settings such as RL, where "normal" is hard to define?
