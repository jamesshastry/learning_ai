---
type: Lecture Notes
title: "Language Models"
course: CS221 Artificial Intelligence
university: Stanford
lecture_id: "17"
video: https://youtube.com/watch?v=3orP3u2-jcg
slide_url: https://stanford-cs221.github.io/autumn2025-lectures/language_models.pdf
tags: [language-models, next-token-prediction, n-gram, scaling-laws, pre-training, post-training, rlhf, tokenization, systems, open-weight-models]
timestamp: 2025-11-17T00:00:00Z
---

# Language Models

**Course:** CS221 Artificial Intelligence: Principles and Techniques (Autumn 2025)
**Video:** [YouTube](https://youtube.com/watch?v=3orP3u2-jcg)
**Lecture material:** [Slides (PDF)](https://stanford-cs221.github.io/autumn2025-lectures/language_models.pdf)

The title slide credits the lecture to Ken Liu, and the speaker refers to Percy in the third person. This is a non-executable, non-examinable "gentle introduction" lecture.

## TL;DR
A language model is a distribution over token sequences. By the chain rule it factorizes into per-position next-token classifiers over a vocabulary, $P(x_{1:n})=\prod_i P(x_i\mid x_{1:i-1})$. The lecture builds this up through the tensor view (shapes $(B,T)\to(B,T,D)\to(B,T,V)$), contrasts three implementations (raw counting, n-grams, neural networks), and gives three reasons modeling language pays off: many tasks are sequence completion, one objective gives multitask learning, and the models scale. It then sketches the ingredients that make modern LLMs work: architecture (why an MLP fails and what a Transformer fixes), pre-training versus post-training (SFT, RLHF, safety tuning), tokenization (BPE) and systems (quantization, sharding, kernel fusion). It closes with the closed, open-weight and open-source model landscape.

## Key Takeaways
- **A language model is just a distribution over sequences.** Chain-rule factorization means you only need a model that predicts one token given the past, applied autoregressively by sampling and feeding the token back in.
- **Everything is a tensor.** Token IDs of shape $(B,T)$ become embeddings $(B,T,D)$ and the model outputs $(B,T,V)$ probabilities. This is a $V$-class classification at every position, with labels obtained by shifting the input by one.
- **Counting fails, n-grams approximate, neural nets generalize.** Exact-sequence counts give probability 0 for almost every string. An n-gram model applies a Markov assumption over the last $n-1$ words. Neural networks are trained by gradient descent on the same next-token loss.
- **One simple objective buys multitask learning and scaling.** Next-token prediction forces the model to memorize facts, learn math and imitate reasoning. Loss keeps falling smoothly as data, parameters and compute grow (Kaplan, Chinchilla).
- **Pre-training makes the model knowledgeable; post-training makes it useful.** A base model is "autocomplete on steroids". Instruction following (SFT then reward model then policy-gradient RL, i.e. RLHF) and safety tuning turn it into an assistant, but jailbreaks form an endless cat-and-mouse game.
- **Architecture, tokenization and systems are enabling details.** A Transformer shares parameters across positions, creates dynamic weights via attention, and enables KV caching. BPE gives a subword vocabulary. Quantization, parallelism and kernel fusion let 100B-scale models fit on 80 GB GPUs.
- **LLMs are industrial artifacts.** Training costs tens of millions of dollars, so frontier models come from companies. Open-weight and fully open-source models give students more access.

## Detailed Notes

### Scale of Modern Language Models [00:00–05:10]
- LMs are everywhere: ChatGPT, phone keyboard autocomplete ("a tiny language model"), Cursor code completion, robotics, and more.
- **Data scale.** Qwen-3 was trained on 36T tokens, about 27T words, about 144 TB of raw text. That is about 90 billion sheets of paper stacked about 9,000 km high (the space station is about 400 km up). Typing it at 50 wpm would take about a million years.
- **Compute scale.** Llama 3 used 16T tokens at 405B parameters. The $6ND$ rule gives $\approx 3.9\times10^{25}$ FLOPs, close to Meta's reported figure. At about $4.32\times10^{19}$ FLOPs per H100-day this is about 880,000 H100-days (650,000 years on a MacBook) and about \$42M at \$2 per H100-hour for one pre-training run with no failures.
- Teams are large: 150+ contributors on Qwen-3, and three pages of authors on Llama 3 and GPT-4. The result is "giant matrices of numbers".
- Plan: (1) what LMs are, (2) why model language, (3) what makes them work, (4) where we are today.

### What Is a Language Model? [05:45–09:30]
- "Language" is a structured sequence of characters, covering English, Tamil, Python and sign language. Structure comes from a **vocabulary** (what symbols are allowed) and a **grammar** (rules for how they follow each other).
- A model of language should say how likely a sequence is, and so help predict or produce it.
- Example: "The stock market crashed and investors ___". A Chinese word for "desk" is wrong vocabulary. "golfing" has wrong semantics and grammar. "panicked" and "celebrated" are both plausible. Preferring "celebrated" over "panicked" would require world knowledge, because panic is more common in text. The slide shows a model putting 64% on "panicked" and 30% on "celebrated".
- A language model is then an object that takes a prefix and completes it, here done sequentially.

### The Tensor View and Autoregression [09:28–15:00]
- Vocabulary: a string-to-index dictionary (10 words in the toy example). Input IDs have shape $(T,)$. An embedding turns each into a $D$-vector, giving a $(T,D)$ matrix ($6\times4$ in the example).
- The model outputs a length-$V$ probability vector, a **multi-class classification over the vocabulary** for the next word.
- Predicting at every position gives output shape $(T,V)$. Row $t$ is $P(\text{word}\mid x_{1:t})$, which reuses the same forward pass for more training signal.
- **Decoding.** Take the argmax (greedy decoding) or sample from the distribution. Append the chosen token to the input and repeat. This is **autoregression**.
- **Batching.** Shapes become $(B,T)\to(B,T,D)\to(B,T,V)$, as in homework 2.

### The Probabilistic View and Objectives [15:04–19:15]
- A language model is a distribution over all sequences. The slide example gives "...investors panicked" 0.02, "...celebrated" 0.015 and "...golfing" 0.0001. The 2% is over all possible sequences, not just completions of this prefix.
- Chain rule (repeated Bayes rule, from the Bayesian network lectures):

$$P(x_1,\dots,x_n)=\prod_{i} P(x_i\mid x_{1:i-1})$$

- So only a one-token-at-a-time conditional model is needed.
- **Next-token prediction (NTP):** input $(B,T)$, output $(B,T,V)$, learns $P(x_t\mid x_{<t})$. This is the dominant pre-training objective.
- **Masked language modeling (MLM):** predict a missing token from both sides, e.g. `import ___ as np` where `numpy` and `jax.numpy` are plausible but `import` is wrong grammar. It was popularized by BERT (2018) and is used less today.

### Implementing a Language Model [19:17–24:20]
1. **Count whole sequences.** Compile a corpus (news, Reddit, etc.) and use empirical probabilities. A string that never appeared gets probability 0, which is the usual case for long text. The speaker's own example swaps "and" for "or" and finds nothing.
2. **n-gram LMs.** Assume each word depends only on the previous $n-1$ words (a Markov assumption with window $n-1$ instead of 1, as in the Bayesian network lectures). For $n=3$:

$$P(\text{panicked}\mid \text{The}\dots\text{investors})\approx P(\text{panicked}\mid \text{and},\text{investors})$$

   - Counting now gives non-zero values from the same documents. In the example, "stock market" appears twice and is followed by "crashed" once, so $P(\text{crashed}\mid\text{stock},\text{market})=1/2$. The result is a giant lookup table.
3. **Neural networks.** A network maps $(T,)\to(T,D)\to(T,V)$ and is trained with gradient descent. The labels come free: shift the input sequence by one position ("stock" labels "The", "market" labels "stock"). Compute cross-entropy loss, backpropagate, and update.

### Why Model Language? Three Reasons [24:25–36:10]
1. **Many tasks are sequence completion.** Examples are emailing the teaching team for an extension (the right words get the extension, "I was bored" does not), writing code, and replying to an advisor.
2. **Next-token prediction yields multitask learning.**
   - A Wikipedia article on Alan Turing forces the model to memorize facts such as dates.
   - Math text forces it to predict correct expressions or counterexamples.
   - A logic puzzle (who is a dancer, who is an actor?) forces it to use in-context entailment. Whether this is true reasoning or memorization is disputed.
   - The same puzzles were solved symbolically with first-order logic in the logic lectures. Here there are no symbols or rules, just "a giant pile of text, predict the next token".
   - GPT-2 (OpenAI 2019) framed this as "language models are unsupervised multitask learners". The alternative, meta-learning, collects tasks and updates on each one's performance with a meta-gradient. None of that is needed here.
3. **They scale.**
   - Instead of separate models for translation or coding (for example DaVinci Codex), one model (GPT-5.1) does chat, code, tools, translation and summarization.
   - The old 380M-parameter models are dwarfed by models possibly 100x larger. The speaker says a 100x larger model beats Llama-3 405B, which is 1000x larger. Sizes are unofficial.
   - **Kaplan et al. (OpenAI, 2020):** test loss falls smoothly as compute, data and parameters increase. **Chinchilla (DeepMind, 2022):** fix a FLOP budget, vary parameters, and read off the optimal model size and the loss it reaches.

### Architecture: Why Not an MLP? [36:14–45:45]
- Architecture should not be the bottleneck. Pick the most scalable one. "Attention Is All You Need" introduced the Transformer. The lecture does not cover it and points to CS224N, CS336 and CS231N. It instead shows how a vanilla MLP from homework 2 fails:
  1. **Parameter count depends strongly on $T$ and $V$.** Flattening $(T,D)$ into $(T,V)$ with one layer needs $TD\cdot TV=O(DVT^2)$ weights. We want large $T$ (a whole homework in the prompt) and large $V$ (many languages, code). Transformers share parameters across positions (the Q, K, V projections), and only the embedding and output layers depend on $V$.
  2. **Fixed weights.** An MLP is effectively a frozen lookup table and has no position preferences. Attention creates "dynamic weights" in a frozen model, so it can attend to a rare word over fillers like "and" or "the".
  3. **No computation reuse.** Changing one token (say "and" to "or") requires a full forward pass because all activations mix through a big linear layer. Transformers can cache earlier work (KV cache).

### Pre-training [45:54–54:20]
- Pre-training trains a giant model on a giant text corpus with next-token prediction. The goal is broad knowledge, and the model is not asked to do any particular task.
- **Data.** The example is OLMo's pre-training data. Its main component is DCLM-baseline, about 3T tokens and 3B documents. It is about 1.4% of Common Crawl, kept after URL filtering, English filtering, deduplication, and a model-based quality filter. Even this "clean" data contains Stack Overflow page templates, navigation text and other junk, so curation is heavy.
- **GPT-3 (2020):** with no task-specific training, average accuracy over 42 benchmarks rises as parameters grow. **In-context (few-shot) learning**: put examples (such as English to French pairs) in the prompt and the model completes the pattern. This is valid input for a missing-token predictor, but "why would it work at all" is surprising.

### Post-training [54:30–01:05:15]
- A base model is "autocomplete on steroids". Given "Explain the moon landing to a six-year-old in a few sentences", GPT-3 emits more questions, because lists of questions are common in web text.
- **Instruction following (InstructGPT / RLHF, OpenAI 2022):**
  1. SFT: next-token prediction on question-answer data.
  2. Collect human preference labels over sampled answers and train a **reward model** to approximate them.
  3. Treat the LM as a **policy** and each generation as an action. Optimize reward with policy gradient (in practice, variance-reduced with a baseline), as in the MDP and RL lectures.
- **Safety tuning:** refusals (for example for a Molotov cocktail) are not the natural text distribution, so they are trained in with the same tools. Jailbreaks exploit gaps: asking in the past tense, the "grandma bedtime story" framing, leetspeak, base64. The speaker notes these were mostly patched, and calls it a cat-and-mouse game.
- Other post-training goals: less memorization, concision, warmth, less sycophancy. Techniques on the slide: SFT, RLHF, RLVR (a verifier replaces human labels) and data curation.

### Tokenization and Systems [01:05:19–01:12:20]
- **Tokenization.** Whole words cannot cover rare or misspelled input and characters are too fine-grained, so use subword units. **Byte-pair encoding:** start with single characters (plus common words and special tokens) and iteratively merge the most frequent adjacent pair into a new token until the vocabulary reaches the target size. Many LM quirks come from tokenization, but "we cannot train them without them at this point".
- **Memory arithmetic.** A 70B model at 2 bytes per parameter needs 140 GB for weights alone. Training with gradients, activations and Adam states needs about 8x, about 1.12 TB. One H100 has 80 GB. (The spoken "7 billion" is a slip: the slide and arithmetic use 70B.)
- **Quantization:** lower precision. 2-bit means 4 bins, rounding weights to the nearest bin, about 16x less memory. It works down to about 2-bit for inference and 4-bit for training, which remains active research, and 2-bit inference loses a lot.
- **Parallelism:** data parallelism (split the data) when the model fits on one GPU. Otherwise split the model by layer (pipeline: idle GPUs while waiting) or split matrices by row or column.
- **Hardware awareness:** memory bandwidth is the usual bottleneck, so **kernel fusion** (for example FlashAttention) combines many small memory-to-compute operations into one.
- Not covered: test-time scaling ("a scratch pad"), distillation, tool use, training infrastructure, optimizers, evaluation, multimodality.

### Where We Are Today [01:12:06–01:19:38]
- LMs fit many modalities: a robot's images, language and actions can all be tokens.
- "LM" in public usage now means large LMs, built mostly by organizations with their own incentives, since universities lack the compute.
- **Closed frontier models** (OpenAI, Anthropic) sit behind paid, identity-tracked APIs. The papers from 2019 to 2022 give the rough recipe, but the details are secret. They beat humans at coding competitions and do well on FrontierMath and HLE.
- **Open-weight models** (Qwen, Llama, Kimi, DeepSeek) can be fine-tuned (Unsloth), served (vLLM) or RL-trained (veRL), with licenses varying. Data, compute and algorithms stay hidden. Kimi K2 reportedly beats some closed models on certain benchmarks.
- **Open-source models** (OLMo, and Percy's Marin project) release data, code, algorithms and weights. They are mostly academic and smaller.
- Safety concern: models can hack, help with bioweapons and forecast, to the point that people write books arguing that if anyone builds even more powerful models "everyone will die". Two further slides were skipped.

## Notable Quotes
- "Many people who work on language models today don't really know language more than that, really." [06:09]
- "It's basically still an autocomplete on steroids, right? It just follows the patterns that it sees from the text." [54:46]
- "All we're saying is just, here's a giant pile of text. Predict the next token." [30:35]
- "It's an ongoing cat and mouse game between the model developers who want to make their model not answer bad questions, and people who just want to make the models answer bad questions." [01:04:26]
- "You just take a sequence, shift it by one, and use that as your own label." [24:12]

## Concepts Introduced
- [[Language Model]] — a distribution over token sequences, implemented as a next-token classifier
- [[Next-Token Prediction]] — $V$-class classification at each position with shifted-input labels
- [[Autoregressive Language Modeling]] — sample a token, append it, repeat
- [[Masked Language Modeling]] — predict a missing token from both sides (BERT)
- [[N-gram Language Model]] — count-based model with an $(n-1)$-word Markov window
- [[Multi-Task Learning]] — one objective teaches facts, math and reasoning at once
- [[Scaling Laws]] — loss falls smoothly with compute, data and parameters
- [[Pre-training]] — next-token training on web-scale curated text
- [[Post-Training]] — turning a base model into an assistant (SFT, RLHF, safety tuning)
- [[In-Context Learning]] — task examples in the prompt steer completions
- [[RLHF]] — RL against a reward model fit to human preferences
- [[Reward Model]] — learned approximation of human preference labels
- [[Jailbreak Attacks]] — prompts that bypass safety tuning
- [[Byte-Pair Encoding]] — iterative frequency-based merges for subword tokens
- [[Quantization]] — low-precision weights to cut memory

## Connections to Other Lectures
- **Lecture 02 (Learning I) and 04 (Learning III):** tensors, gradient descent and the MLP from homework 2 are reused here as the LM and as the foil for Transformers.
- **Lectures 12 to 14 (Bayesian Networks):** the chain rule factorization and the Markov assumption reappear as autoregression and n-grams.
- **Lectures 15 and 16 (Logic):** the logic-puzzle example contrasts symbolic entailment with next-token prediction.
- **Lectures 07 to 09 (MDPs, RL, Policy Gradient):** RLHF treats the LM as a policy with a learned reward and uses policy gradient with a baseline.
- **Lecture 18 (AI and Society) and 19 (AI Supply Chains):** industrialization, open versus closed models and safety lead into these.
- **Other courses:** cs336 (LMs from scratch, source of the sample pre-training documents), cme295 (Transformers and LLMs), cs224r (RL for post-training).

## Open Questions
- Is next-token accuracy on logic puzzles reasoning or pattern memorization? The speaker says this is disputed.
- Will scaling curves keep going? "Some people will say we're starting to hit" limits, but there is no practical barrier yet.
- Can safety tuning ever be robust to a huge input space, or are refusals trained from examples always full of holes?
- Can 4-bit training work at large scale? The speaker says it is not figured out.
- Why do labs release open-weight models? The speaker says "there must be reasons", without naming them.
