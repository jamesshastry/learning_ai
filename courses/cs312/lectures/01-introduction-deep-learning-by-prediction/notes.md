---
type: Lecture Notes
title: "Introduction: Deep Learning by Prediction"
course: CS 312 Deep Learning Alchemy
university: Stanford
lecture_id: "01"
video: https://youtube.com/watch?v=JLcCYvUawsM
slide_url: https://deep-learning-alchemy.github.io/assets/slides/lecture_01.pdf
tags: [deep-learning, alchemy, prediction, pre-training, language-models, hyperparameters, experiment-design, course-intro, ablations, residual-connections]
timestamp: 2026-09-22T00:00:00Z
---

# Introduction: Deep Learning by Prediction

**Course:** CS 312 Deep Learning Alchemy
**Video:** [YouTube](https://youtube.com/watch?v=JLcCYvUawsM)
**Slides:** [PDF](https://deep-learning-alchemy.github.io/assets/slides/lecture_01.pdf)

## TL;DR
The first half (Tatsu) argues that classical intuitions from convex optimization and statistical learning theory (bias-variance, well-tuned quadratic descent) do not describe how deep learning behaves, and that even published "new" phenomena like double descent are brittle. Rather than teach theory or phenomena catalogs, the course "embraces the alchemy": students run experiments and are repeatedly quizzed on predicting the outcome of new ones, building a personal world model of how optimizers, architectures, and hyperparameters map to loss and internal metrics. The second half (Suhas) scopes the setting to small-scale language-model pre-training: a ~35M-parameter, 8-layer Llama-style transformer trained with AdamW on DCLM, whose default run reaches a validation loss of about 2.93 in roughly 10 minutes on one H100. It walks through a learning-rate sweep, an architectural ablation, a residual-connection exploration, and a sample two-question quiz.

## Key Takeaways
- **Classical intuition misleads.** The over/under-fitting sweet spot, the Goldilocks learning rate on a quadratic, and even double descent either fail or turn out brittle once hyperparameters are tuned properly. Real training has parameters jumping chaotically and only falling into a basin when the learning rate is decayed.
- **Embrace the alchemy.** There is no general theory of deep learning yet (Rahimi's "alchemy" talk; Shazeer's GLU paper crediting "divine benevolence"). The course avoids classical theory, phenomenon memorization, and project-based learning in favor of prediction.
- **Prediction is the unit of learning.** Reliably predicting experiment outcomes is treated as understanding, the same way eclipse predictions tested orbital models. Every quiz question ships with a code diff, so the experiment is unambiguous and mechanically gradable.
- **Black-box framing.** Optimizer, architecture, data, and loss go into a box; out come the loss and internal metrics (activations, norms). Students predict both. Outcome metrics are practical (is A better than B, what is the curve shape, does it hold at scale), not the fourth digit of the loss.
- **Assessment rewards having run the experiments.** Quizzes are 85% of the grade, tutorials 15%, assignments about 0% (a permissive AI policy follows). A quiz rationale citing a real assignment experiment can recover up to 75% of a question's points, and assignments cannot be brought to the quiz.
- **Pre-training is the testbed.** Validation loss is low-noise and predictive of downstream utility, scaling laws make small-scale runs informative, and training from scratch is reproducible. A single small "model organism" is studied deeply, with a final exotic modality (e.g. DNA) to test generalization.
- **First empirical lessons.** At the default setting the best learning rate is about 3e-3 (loss about 2.93). Removing residuals kills training, attention matters more than the MLP, removing pre-norm just needs a roughly 3x lower learning rate, and the model is surprisingly robust to perturbing the residual stream.

## Detailed Notes

### Why deep learning needs new intuitions [02:49–06:45]
- LLMs, Waymo, AlphaFold, and AlphaGo use very different data and pipelines but share deep learning, so understanding it is the unifying lever. Despite years of popularity, understanding remains poor.
- Textbook picture: model complexity vs. error, with underfitting on one side, overfitting on the other, and a sweet spot that explains generalization from limited data. Tatsu calls this "very wrong" for deep nets, which have more parameters than data yet generalize.
- Double descent (error rises, then falls again past the interpolation point) is a better story but "not perfectly accurate either". After proper hyperparameter tuning and regularization, the curve can look like a single descent again. Takeaway: phenomena are contingent and brittle, with no crisp explanation for all of deep learning.
- Optimization example: the convex picture has gradient descent walking down a quadratic with a Goldilocks learning rate (too low converges slowly, too high bounces). In real training, parameters jump around wildly, far from the basin floor, and only when the learning-rate schedule lowers the rate do they fall into the basin. Slide label: "highly chaotic training".

### Embracing the alchemy [06:47–09:40]
- History: Ali Rahimi (random features / "random kitchen sinks", NeurIPS 2017 Test of Time Award) gave a talk calling deep learning alchemy and urging the field to move past it.
- Three years later (2020), Shazeer's gated linear unit paper, now used almost everywhere, ends by offering no explanation of why these architectures work and attributing success to "divine benevolence".
- In 2026 the situation is "not much better". The course's bet is to teach deep learning as it is, not wait a decade for the math version.
- Three "wrong" ways to teach it (per the slides): classical theory (convex optimization, uniform generalization), memorizing brittle phenomena (which makes you overfit to papers), and project-based learning ("the only one doing learning is Claude").

### Prediction as pedagogy [09:41–15:00]
- Core claim: reliably predicting the outcome of experiments leads to understanding. Students play repeated prediction quizzes and incrementally improve a world model; failures give immediate feedback.
- Worked example (difficulty hard, from the website): train the default 8-layer transformer and a variant where each layer's residual takes 0.5 of the previous layer and 0.5 of the layer two back (except the first layer). For each, take the best loss over six learning rates $\{10^{-4}, 3\times10^{-4}, 10^{-3}, 3\times10^{-3}, 10^{-2}, 3\times10^{-2}\}$. Predict $L_{\text{mixed}} - L_{\text{default}}$.
- Justifications: prediction is how science proceeds before theory (elliptical vs. circular orbits predicting eclipses, Eddington's relativity test), and prediction is central to ML itself. The analogy is pre-training on assignments, then evaluating on held-out prediction problems.
- What is predicted: treat deep learning as a black box taking optimizer, architecture, data, and loss (data is mostly fixed) and producing performance (loss) plus internal metrics (activations, gradient norms). Peeking inside the box is how students reason about mechanisms.

### Course structure: assignments, bonus questions, quizzes [15:07–26:00]
- Seven assignments: (1) basic skills such as experiment design, hyperparameters, debugging; (2) Optimization 1 (scaling, initialization, invariance, hyperparameters); (3) Optimization 2 (sharpness of minima, chaos); (4-5) Architecture (representation power and capacity; stability and signal propagation); (6) generalization and data efficiency; (7) an "exotic" chef's-choice setting (DNA or similar). Calibrated for 5 units, at least about 15 hours per week.
- Why 0%: from Tatsu's CS336 experience, heavy Claude Code use made grading unfair to students who did the work themselves. Zero weight removes the incentive and allows a permissive AI policy ("learn how to use AI rather than fight it"). Claude Code is not taking the quiz, so students must internalize what its experiments showed.
- Incentives to do them: they are quiz prep, partial credit requires citing them, and tutorials probe them in person. Each assignment has a bonus question: write your own quiz question. Points go for being selected and for tricking many classmates (0-2 student questions per quiz).
- Quizzes: seven, about every 1.5 weeks (the first in one week), 40 minutes, roughly 7-8 questions, on paper at the start of the slot, followed by discussion. Each has an appendix diff fully specifying runs and metrics, so the answer is objective. Difficulty tiers: easy (did the assignment and memorized runs), medium (guided open-ended extrapolation), hard (extrapolation plus intuition, with partial credit via citation). LLMs and programs grade the mechanical parts, with human regrades on request.
- Fairness stance: no fourth-digit-of-loss questions, and a question the whole class misses is a design failure. The real world is also "unfair" (is this run stable, will orange still beat blue at 10x scale, is 2.928 a reasonable benchmark loss), with wasted FLOPs as the cost of a bad prediction.

### Tutorials, compute, and fit [26:02–33:22]
- Tutorials: 30-minute in-person groups of about 4 with one instructor or CA, starting week 3, graded loosely (fail: clearly didn't do it or just ran Claude Code; low pass: understands what was run; high pass: shows generalization), about 15% of the grade.
- Compute is sponsored by Modal. Credits must not be used for research (usage is monitored, honor-code referral to OCS).
- Pitch and cons: no class has attempted to teach deep learning intuition. Tatsu says that since the field moved from math to deep learning he lost a sense of mastery and hopes to restore some of it. Students will not "know deep learning", but will know one very small LM very well. Cons: brand-new, experimental course, many long exams, some questions will feel unfair, you will learn a niche model, and backprop will not be taught (Suhas may offer 101 sessions).

### Scoping the setting: from the full pipeline to pre-training [34:15–41:30]
- Suhas lays out the pipeline: specify task, curate data, train, evaluate, deploy. Only training is in scope, the rest is held fixed.
- Training types (pre-training, fine-tuning, RL) narrow to nearly exclusively pre-training: fit a model to assign high likelihood to samples from a data distribution (e.g. internet text).
- Successes of pre-training: GPT-3-era models showing in-context learning, alignment (SFT, RLHF) that works only when the base model is strong, and RL on verifiable environments (math) that works best when the pre-trained model is good.
- Three practical reasons to study it: validation loss (held-out data) is predictive and low-noise; scaling laws allow small runs to extrapolate to large compute; and training from random initialization is reproducible and has few externalities.
- The first four to six assignments use language; the last switch modality (e.g. DNA) to expose which phenomena are brittle. An LLMs 101 supplementary session (Wed 9/23, 5-7 PM) covers basics.

### The four pillars and the default recipe [41:39–48:28]
- Four parts of a training setup: **data** (distribution over inputs), **architecture** (how $\theta$ maps input to prediction), **objective** (loss measuring error), **optimization** (how loss updates $\theta$). The course mostly varies optimization and architecture first, with data and objective largely fixed.
- Default run: about 35M parameters (the transcript says about 30M), 600M tokens, about 10 minutes on one H100, about $0.50 on Modal (Suhas revises toward about $1 once extra metric logging was added). Students are expected to do hundreds of runs, all branching from this default.
- Objective: autoregressive factorization $Q_\theta(x) = \prod_i Q_\theta(x_i \mid x_{<i})$. Cross-entropy loss $L(\theta) = \mathbb{E}_{x\sim P}[-\log Q_\theta(x)] = \mathbb{E}_{x\sim P}[-\sum_i \log Q_\theta(x_i\mid x_{<i})]$, normalized per token, lower is better.
- Architecture: Llama-style, 8 layers (a variable to perturb), embedding, then per layer RMSNorm + attention (RoPE, QK norm) and RMSNorm + MLP (SwiGLU) with residual connections (pre-norm), then an unembedding and softmax. Deeper models use a fixed aspect ratio, sequence length 1024.
- Optimization: minibatch SGD of batch size 64 using AdamW, $\theta_{t+1} = \theta_t - \alpha \nabla_\theta L(\theta)$ as a schematic only ("do not trust the bowl diagram"). The learning rate $\alpha$ warms up quickly and then decays linearly. Weight decay and gradient clipping add stability.
- Data: DCLM web text, tokenized into a 4096-token vocabulary, documents concatenated and cut into 1024-token sequences. Essentially fixed, so experiments can be done by watching only the loss.

### First experiment: a learning-rate sweep and generalization questions [48:29–52:25]
- Default learning rate $3\times10^{-3}$, swept over six values. Left plot: loss curves over about 10,000 steps (a fixed token budget gives a fixed step count). Right plot: final loss vs. learning rate, with a minimum near $3\times10^{-3}$ at loss about 2.93.
- Suhas expects students to know "2.93" by heart and recognize 2.91 as a very good run after hundreds of runs. This is the first level of understanding, treating the system as a black box probed by one knob.
- Q: does this transfer to larger models? A: the number is setting-specific, but the method generalizes. Redo the sweep at 12 or 24 layers and then fit how the optimal learning rate varies with depth (assignment 2 covers this). Tatsu adds that hyperparameter search habits (which hypers are sensitive, how they scale) transfer to other domains.

### Weekly workflow: ablations and exploring the residual connection [52:33–01:02:09]
- Each assignment has about 4-6 problems with a structured part and an exploratory part. Suhas stresses making plots (ask the model to write the plotting code) and spending effort on experiment design and visual internalization, not on infra.
- Structured example, part (a): retrain the default with one component removed at a time (pre-norm, residual connections, MLP, attention, positional embeddings). The baseline is best, attention matters far more than the MLP, and residuals are critical. The report is mostly for students to cite later.
- Exploratory example, part (b): to learn how the residual connection works, scale each skip by 0.5 or 2.0, inject Gaussian noise (std 0.1 or 1.0), at two learning rates (0.003 and 0.03), eight runs in total. Takeaway: the residual stream tolerates a lot, but a larger learning rate with large noise can be unstable (with a loss spike seen in one run), and "touching the residual is risky business".
- Student Q&A: a flipped ordering of the noise rows across learning rates is left as an open phenomenon to investigate (maybe track hidden states). On when to stop sweeping, Suhas spaces learning rates by 3x and weighs run budget between further sweep points and deeper follow-ups. Tutorials will discuss the quizzes and what was run, and solutions will explain the design intent.

### Sample quiz and answers [01:02:09–01:08:13]
- **Q1 (easy):** the ablations from part (a), each now run at five learning rates with the best value taken. Answer: removing pre-norm, which looked like it "did not train at all" in the single-learning-rate run, just needed a roughly 3x lower learning rate, so its best-LR loss is close to the others. Removing residuals still trains nothing. The remaining interventions keep the same ranking. Commentary: the assignment missed that pre-norm does not train at default or higher learning rates.
- **Q2 (hard):** the mixed 0.5/0.5 two-layer residual from the website. Answer: no difference, $|L_{\text{mixed}} - L_{\text{default}}| < 0.01$. Reasoning: the Gaussian-noise experiment moved loss by only about 0.02, so the residual stream is robust as long as relative magnitudes are right. Students were not expected to have run this exact variant, only to generalize.
- Side question: removing RoPE works fine, consistent with the NoPE result, since the causal mask leaks position information.

## Notable Quotes
- "I think deep learning has been unreasonably effective. I think there's no reason for deep learning to work this well." [03:17]
- "We offer no explanation as to why these architectures seem to work. We attribute their success to divine benevolence." (Tatsu, on the GLU paper) [07:56]
- "The way that we are going to learn is we are going to play a bunch of prediction quizzes." [09:47]
- "Claude Code's not taking the quiz, you are." [18:01]
- "I guarantee you, by the end, you guys are going to know that this run gets 2.93 loss." [49:40]

## Concepts Introduced
- [[Deep Learning Alchemy]] — the course's stance: no general theory, so progress comes from trial, intuition, and experiment
- [[Prediction Quizzes]] — the course's learning format: predict the outcome of a fully specified run, graded mechanically
- [[Deep Learning World Model]] — an internal model mapping optimizer, architecture, data, and loss to loss and internal metrics
- [[Double Descent]] — error rising then falling past interpolation, a better but brittle picture than bias-variance
- [[Pre-training]] — imitating a data distribution (e.g. web text) by maximizing likelihood, the course's focus
- [[Validation Loss]] — held-out loss, a low-noise metric predictive of downstream utility
- [[Scaling Laws]] — extrapolation from small compute to large, the reason small-scale pre-training is informative
- [[Small-Scale Model Organism]] — the ~35M-parameter 8-layer Llama-style default run all experiments branch from
- [[Autoregressive Factorization]] — decomposing sequence likelihood into per-token conditionals
- [[Cross-Entropy Loss]] — expected negative log likelihood of real samples, reported per token
- [[Learning Rate]] — the key hyperparameter, probed first via a sweep (best about 3e-3 at default)
- [[Learning Rate Sweep]] — training at several learning rates (spaced about 3x) and plotting final loss vs. rate
- [[Architecture Ablation]] — removing one component at a time to rank importance (residuals and attention matter most)
- [[Residual Connection]] — skip connection whose perturbations (scaling, noise, mixing) the model tolerates surprisingly well
- [[Pre-Norm]] — normalization before each sublayer, whose removal requires a lower learning rate to train

## Connections to Other Lectures
- **Lecture 02 (LLMs 101):** the supplementary handout defines the language-modeling terms used here.
- **Lecture 03 (Basics: Hyperparameter Tuning, Scaling Laws & Debugging):** deepens the learning-rate sweep and scaling-law reasoning started here.
- **Lecture 04 (Quiz Review: Basics):** the first real quiz in the format previewed at the end of this lecture.
- **Lectures 05-07 (Optimization 1):** extend "how does the optimal learning rate change with depth/width" into muP and Muon.
- **Lectures 08-10 (Optimization 2):** formalize the chaotic, non-convex training picture sketched in the intro.
- **Lectures 11-15 (Architecture):** return to residual connections, pre-norm, and expressivity.
- **Other courses:** CS336 (Language Modeling from Scratch), mentioned as the assignment-heavy sibling.

## Open Questions
- Which findings from the 8-layer, ~35M-parameter model transfer to larger models, and which are specific to this model organism?
- Why would a higher learning rate flip the ordering of results under heavy residual noise?
- How much can prediction accuracy on quizzes be taken as evidence of real understanding versus memorized run outcomes?
- How many sweep points or follow-up runs are enough before further compute is wasted?
- How much do the pre-training phenomena studied change when the modality moves from text to DNA?
