---
type: Lecture Notes
title: "Diffusion LLMs"
course: CME295 Transformers & Large Language Models
university: Stanford
lecture_id: "08"
video: https://youtube.com/watch?v=rkByitBwAQo
tags: [diffusion-llms, discrete-diffusion, absorbing-state, elbo, kl-divergence, bert, dllm-cache, block-diffusion, distillation, speculative-decoding]
timestamp: 2026-12-14T00:00:00Z
---

# Diffusion LLMs

**Course:** Transformers & Large Language Models
**Video:** [YouTube](https://youtube.com/watch?v=rkByitBwAQo)

The captions are automatic. Some words are misheard. So these notes flag unclear names and formulas instead of guessing them.

## TL;DR
Afshine and Shervine ask if a model must make text one token at a time. Autoregression is slow for long answers. It also sees only the past, and it cannot fix a past token. Diffusion starts with noise and cleans the whole answer in a fixed number of steps. Afshine first tries noise on token embeddings. That space has many points with no token, though. So the lecture moves to discrete diffusion, where noise means a mask token. A forward process masks clean tokens, and the model learns the reverse process. The exact likelihood is not tractable. So Afshine derives a lower bound. It breaks into KL terms that the class can compute. In practice, training samples a noise level, masks tokens, and predicts the clean tokens. Shervine then shows the costs. Tokens made in parallel can disagree. A large prompt with a short answer can also favor autoregression. Caching, blocks, and distillation help with speed. But training may still need about 10 times more compute. The lecture closes with diffusion drafts for autoregressive checking, plus coding and infilling as good uses.

## Key Takeaways
- **Diffusion changes what sets the step count.** Autoregression uses about one step per output token. Diffusion uses a fixed number of denoising steps, so long answers look attractive.
- **The model sees the whole noisy answer.** That is why the usual choice is an encoder-only transformer with bidirectional attention. BERT is the close relative, but BERT only learned features. Here, generation is the goal.
- **Continuous text diffusion has a mapping problem.** Gaussian noise on embeddings may land far from any token. The L2 loss also trains embeddings, even though the user cares about tokens.
- **Discrete diffusion puts noise in token space.** The lecture uses the D3PM style and an absorbing state. A clean token becomes a mask with probability β_t at a step. Once masked, it stays masked.
- **The training loss comes from a lower bound.** Jensen's inequality gives the bound, and the bound becomes KL terms. One key term is (1 − α_{t−1})/(1 − α_t), where α_t is the chance that a token stays unmasked.
- **Practice is simpler than the derivation.** Sample t between 0 and 1. Then mask each token with probability t, predict the clean tokens, and backpropagate. At inference, start fully masked and reveal tokens over steps.
- **Speed is not free.** Parallel tokens can mismatch, and each pass runs over the whole sequence. Prompt caching, block diffusion, and step distillation cut the cost.
- **Training favors autoregression today.** Teacher forcing gives a target for every token in one pass. Diffusion reveals only part of the sequence, so similar loss can need about 10 times more compute.

## Detailed Notes

### Why Look Past Autoregression [00:08–08:52]
This is the first year the course gives diffusion LLMs their own lecture. Afshine warns that the math is heavier than usual. Probability theory helps most. She also warns that notation changes from paper to paper. The captions mishear that word, but the context is clear.

The course so far used two building blocks. The architecture is a transformer. The task is text to text, with one token made at a time. Cross-entropy then rewards the right token given the past tokens. Afshine calls that setup the **autoregressive paradigm** [03:45].

Generation starts with a beginning-of-sequence token. The model makes a token, feeds it back in, and repeats. A stop token ends the sequence. So the number of iterations grows with the number of output tokens. Reasoning makes this worse, because the model must first make a long chain of thought.

Afshine lists three limits:
1. **It is slow for long answers.** The step count depends on the answer length.
2. **It sees only the past.** A decoder with causal attention cannot use code that comes after the gap it must fill.
3. **It cannot fix past tokens.** Later tokens can work around an error, but the bad token stays.

### The Diffusion Idea, From Images to Text [08:56–20:53]
Computer vision does not make pixels one by one. It starts with noise and applies the model to the whole signal. The model predicts noise to remove, step by step, until the image is clean. Afshine quotes Michelangelo on the sculpture already inside the marble [12:04].

Text can work the same way. A speech writer often plans sections first and fills in detail later. Afshine calls this coarse-to-fine generation. The captions garble that phrase a bit. Still, the idea is clear: start rough, then refine the whole answer.

The architecture follows from the idea. The model needs a full view of the noisy input. So the usual choice is an **encoder-only transformer**, not a decoder. BERT showed that shape in lecture two. But BERT did not generate text.

The basic loop is short. Feed noisy text to the model. Get slightly cleaner text back. Then repeat until the answer is clean. Autoregression needs O(output tokens) iterations [19:56]. Diffusion needs O(diffusion steps) instead. A student asks if short answers still favor autoregression. Shervine answers that later.

### Continuous Diffusion: Noise on Embeddings [20:59–34:55]
The field has not settled on one formulation. So the lecture covers the two main ones. Continuous diffusion comes first, because images have continuous values. Tokens do not. They are discrete items in a vocabulary.

Afshine names related views before she picks one. **DDPM** style diffusion predicts the noise to remove. Score matching estimates the score, which is the gradient of the log probability. Flow matching treats the job as transport from one distribution to another. The captions say "flow mapping" once, but the earlier mention and context support flow matching [13:20].

For images, a **forward process** q damages clean data in steps. Each step adds Gaussian noise with some variance. The model then learns a reverse process p_θ. Its loss is simple. An L2 loss compares the noise that was added with the noise the model predicts [25:44].

Text needs a continuous stand-in first. One idea is to use token embeddings. Each token has a vector of floating-point numbers. So a sequence becomes a matrix. Its size comes from the embedding dimension and the sequence length. The forward process then adds Gaussian noise until the matrix is fully noisy. The reverse process tries to get clean text back.

Three problems follow:
- **Most points are not tokens.** Token vectors have thousands of dimensions. Much of that space matches no token at all. A nearest embedding can map a vector back, but the match may be poor.
- **The loss trains the wrong thing.** L2 loss cares about embeddings. The user cares about the tokens you get at the end.
- **Gaussian noise may not mean much for text.** It clearly damages an image. For tokens, the matching behavior is less clear.

People have tried fixes. **Clamping** keeps tokens matched to embeddings during denoising [32:40]. Other work embeds the whole sequence, not each token alone. That may help, because words that look fine alone may not fit together. Interest in this area has gone up and down. So the lecture asks a direct question. Can the damage process live in discrete token space?

### Discrete Diffusion and the Absorbing State [34:55–48:57]
Discrete diffusion corrupts tokens themselves. A categorical distribution gives each discrete choice a probability. Afshine gives 0.4, 0.4, and 0.2 as a small example [36:43]. A transition matrix Q then says how likely token i is to become token j at time t. The matrix is vocabulary size by vocabulary size. Its entries are probabilities between 0 and 1.

Noise still needs a concrete form. A random token is one choice. The lecture uses a **mask token**, as BERT did. Afshine names this formulation **D3PM** [41:25]. The captions garble the full expansion. So these notes keep only the short name.

The rules are simple:
- A clean token becomes a mask with probability **β_t** at step t. It stays clean with probability 1 − β_t.
- A masked token stays masked for all later steps. That is the **absorbing state** [43:17].
- **α_t** is the chance that a token stays unmasked from step 0 to step t. With independent steps, α_t = ∏_{k=1}^t (1 − β_k) [43:49].
- So a clean token x_0^i is still itself at step t with probability α_t. It is masked with probability 1 − α_t.

Her example is a teddy bear sentence. Each step may mask more tokens. Tokens that are already masked do not come back. At large T, the sequence is fully masked. T is fixed at the start. Some papers use 0 to 1 instead of 0 to T, so the bounds matter more than the letters.

### The Reverse Process and Why the Likelihood Fails [48:57–01:01:29]
The goal is to learn p_θ, the reverse process. Here θ holds the model parameters. Training still starts from maximum likelihood. The model should give high probability to clean training data x_0.

Autoregression makes that goal easy to write. The chain rule splits p_θ(x_0) into one token given the tokens before it. Cross-entropy came from that split in an earlier lecture. Diffusion cannot use it, because the model does not predict tokens in order.

So Afshine splits over noise levels instead. She writes p_θ(x_0) as a sum over all noisy versions x_1 to x_T. Each full path is a trajectory. The chain rule then gives a step from a noisier sequence to a cleaner one. A **Markov assumption** keeps only the next state [58:03]. Older states drop out.

The formula is valid, but no one can compute it. There are far too many trajectories to sum. Afshine calls the quantity not tractable. The captions use words like "controllable" here. A four-step recipe should turn it into a loss the class can compute.

### Deriving a Trainable Loss [01:01:29–01:22:53]
**Step 1: find a lower bound.** If you cannot compute a quantity, you can raise a bound below it. The hope is that the real quantity moves the same way. Afshine brings in q, the forward process the class already knows. She multiplies and divides by q(x_1..x_T | x_0). That turns the sum into an expectation over trajectories sampled from q. Sampling from q is easy, because the masking rules are known.

Raising p_θ(x_0) is the same as raising its log. The log is concave, so **Jensen's inequality** applies [01:07:41]. It gives a lower bound on log p_θ(x_0). The bound still looks hard at this point. The next steps show that it is not.

**Step 2: the bound breaks into KL terms.** KL divergence measures the distance between two distributions. For p and q, it is Σ p_i log(p_i/q_i) [01:09:40]. It is never negative, and it is zero only when the distributions match. Afshine skips the algebra. The result compares the known forward process q with the learned reverse process p_θ. The captions hear "ELBO" as "elbow" here, so these notes use the standard short name for that lower bound.

**Step 3: compute each term.** Take one token i. You know its noisy form x_t^i and its clean form x_0^i. Can you get the distribution of x_{t−1}^i?

- If x_t^i is unmasked, the answer is easy. Then x_{t−1}^i was unmasked too. A masked token could never have come back.
- If x_t^i is masked, it may have been masked earlier. Or this step may have masked it. Afshine derives Q(x_{t−1}^i = mask | x_t^i = mask, x_0^i) = **(1 − α_{t−1})/(1 − α_t)** [01:18:01]. She writes that value as 1 − r_t. The clean case then has probability r_t.

Only two cases exist, masked or clean. That is why the term stays simple. The reverse side works in a matching way. If x_t is unmasked, the model keeps it. If x_t is masked, the model estimates the clean token. Then the exact formula above turns that estimate into a reverse step. Afshine writes the model token probability as **π_θ** [01:19:55].

So both sides of each KL term are computable. The class can now compute the whole bound. With more time, the loss would reduce to a weighted log π_θ term. That term rewards the clean token given the noisy sequence and the noise level. Rescaling t to 0 to 1 makes it cleaner still. A linear schedule sets α_t = 1 − t, so the mask probability is exactly t [01:21:55]. The captions garble the exact weight on the log term, though. So these notes do not state it.

### Training and Inference in Practice [01:22:53–01:26:26]
The training loop has three parts:
1. Sample a noise level t between 0 and 1.
2. Mask each token with probability t. Then ask the model what the masked tokens were.
3. Put the predictions in the derived loss and backpropagate. Then repeat.

Inference starts from full noise. Every answer token is a mask. The model predicts clean tokens for all of them. But the reverse process keeps some positions masked, with probability 1 − r_t. The rest get fixed to their sampled tokens. The model then runs again on the cleaner sequence. At the last step, it reveals the whole sequence.

### BERT, Parallel Mismatches, and Remasking [01:26:26–01:33:25]
Shervine takes over and starts with BERT. The shape does look familiar. An encoder reads masked tokens and predicts what they were. Three differences matter, though:

- BERT used masking as a pretext task. The point was encoder weights that help other tasks. Here, generation is the main goal.
- BERT took one step. Diffusion takes T steps, because it cares about the final text.
- BERT fixed the mask rate at **15%** [01:28:05]. Diffusion moves from fully masked to fully revealed.

Parallel decoding brings its own failure mode. Say the teddy bear sentence allows two good forms. One has a plural subject, and one has a singular subject with a matching verb. The model samples positions in parallel, though. No position knows what another position just chose. So the result can mix the two forms and break agreement. The captions garble the exact bad sentence. The mismatch itself is clear.

One fix is to **remask** some fixed tokens and predict them again. The new prediction can see its neighbors, so it can repair a mismatch. Random remasking has a catch, though. You do not know which token is wrong at inference time. You may remask a good token and make things worse.

Token probability looks like a smarter signal. But a mismatched token can still look likely on its own. Its old context did not include the token it now clashes with. So some papers train a classifier instead [01:33:15]. It scores a token given the current context.

### Speed: The Worst Case and Three Fixes [01:33:25–01:42:38]
Shervine now answers the early question. Take a large prompt and a small answer. Which model is faster? The prompt does not get masked, by the way. The answer attends to it with bidirectional attention.

Autoregression has two phases. **Prefill** computes prompt keys and values in parallel. Decode then makes one token at a time. Each decode pass is cheap, because the keys and values are cached. The model only handles one new token.

Diffusion has one phase instead. It turns the prompt plus masks into an answer in T steps. T may be dozens or hundreds [01:36:52]. Each pass covers the whole sequence with bidirectional attention. One pass costs about as much as a prefill pass. So autoregression can win this case, even though diffusion works in parallel.

Three fixes attack different factors:

- **Cache the prompt (dLLM-Cache).** The prompt stays fixed, so why recompute it? Bidirectional attention does change its representations a little. Studies found that the change is small, though. So you can refresh the prompt cache rarely, at a rate the paper calls K_p [01:39:08]. Accuracy sometimes rises when you do not update it. Newly revealed tokens may add noise to the prompt representation.
- **Use block diffusion.** Split the answer into blocks. Inside a block, attention stays bidirectional. Finished blocks stay fixed and cached. Later blocks then attend to them in a causal way. This buys back some autoregressive speed.
- **Distill the steps.** A teacher takes two steps, and a student learns to do it in one. The loss compares the student's distribution with the teacher's richer one. You can halve the step count again and again. You stop when quality is still good. Shervine puts one cited paper at about **10 steps** [01:42:32].

### Training Cost, Hybrids, and Good Uses [01:42:38–01:47:57]
Training is where autoregression looks best. Teacher forcing feeds in every true token at once. So every output has a true label in a single pass. Diffusion reveals only a subset of tokens per pass. Those tokens also attend to representations that are not resolved yet. So the learning signal is much weaker for the compute you spend.

The diffusion loss is also a bound, not the true likelihood. Shervine says there is a way to compute the gap by putting in ground truth at the right steps. He leaves the detail for offline reading. The order of magnitude is clear, though. Similar loss needs about **10 times more compute** [01:45:08]. The captions garble the unit, so these notes say compute, not a specific unit.

A hybrid may get the best of both. Lecture five covered **speculative decoding**. A fast draft model proposes tokens, and a stronger model checks them. The draft model was still sequential, though. A diffusion model can draft in parallel instead. An autoregressive model then verifies the draft. Shervine says the speedup shows up in practice.

The charts he shows also have a trade. Diffusion can give much higher speed per user. But that speed comes at a cost to batching across users. The captions say "patches" here, and the chart is not in the transcript. So treat the exact trade with care.

Coding looks like a natural fit. The model can fill a gap with context on both sides. Shervine calls this infilling, and the captions mangle the term a bit. Fast feedback loops matter in coding too. Still, training cost rules the budget. If compute is fixed, there is no reason to pick the diffusion route today. So the research field now tries to move autoregressive advantages into diffusion.

## Notable Quotes
- "It's like there's nothing you can do if you make a mistake." — Afshine [07:57]
- "You don't predict pixels one by one." — Afshine [10:05]
- "the sculpture is already finished inside the block of marble before I begin my work." — Michelangelo, quoted by Afshine [12:06]
- "But here generation is our main goal." — Shervine [01:27:34]
- "if you have a certain computational budget, you have no incentive to go the DLLM route." — Shervine [01:47:43]

## Concepts Introduced
- [[Diffusion Language Model]]: cleans a whole noisy answer in a fixed number of steps
- [[Autoregressive Language Modeling]]: one token at a time, given the past tokens
- [[Diffusion Models]]: image diffusion that predicts the noise to remove
- [[Continuous Text Diffusion]]: Gaussian noise on token embeddings, with a mapping problem
- [[Discrete Diffusion]]: the damage process lives in token space instead
- [[Absorbing-State Masking]]: a masked token stays masked, with α_t for survival
- [[ELBO]]: the lower bound that makes the likelihood trainable
- [[KL Divergence]]: distance between distributions, Σ p_i log(p_i/q_i)
- [[BERT]]: the encoder relative, built for features and fixed at 15% masking
- [[Parallel Token Mismatch]]: positions sampled together can break agreement
- [[Token Remasking]]: mask fixed tokens again so neighbors can repair them
- [[dLLM-Cache]]: keep prompt representations and refresh them rarely
- [[Block Diffusion]]: bidirectional inside a block, causal across finished blocks
- [[Diffusion Step Distillation]]: a student learns two teacher steps in one
- [[KV Cache]]: cached keys and values that make decode passes cheap
- [[Teacher Forcing]]: every true token in one pass, so every output has a label
- [[Speculative Decoding]]: a fast draft that a stronger model checks
- [[Text Infilling]]: fill a gap with context on both sides

## Connections to Other Lectures
- **Lecture 01 (transformers):** the architecture stays a transformer. Only the generation paradigm changes, so the scaling story still applies.
- **Lecture 02 (LLMs):** BERT and the encoder shape return here. Masking stops being a pretext task and becomes the noise process.
- **Lecture 04 (RL with LLMs):** Afshine reuses its advice for technical lectures. Start with intuition, then check the probability basics.
- **Lecture 05 (LLM systems):** prefill, the KV cache, and speculative decoding all come back. They decide the speed comparison and the hybrid design.
- **Earlier training lectures:** cross-entropy came from the chain rule over tokens. This lecture uses the chain rule over noise levels instead. KL divergence also returns, now inside the lower bound.
- **Reasoning models:** long chains of thought are the pain point. A step count that ignores answer length would help most there.

## Open Questions
- Which formulation will the field settle on? Notation still changes from paper to paper, and continuous work keeps rising and falling.
- Can training close the roughly 10 times compute gap? Or does teacher forcing keep autoregression ahead on any fixed budget?
- How should a model choose which tokens to remask? Token probability fails here, because a wrong token can look likely alone.
- Where does the speed cross over? Long answers favor diffusion, but a large prompt with a short answer favors autoregression.
- Will hybrids win instead? A diffusion draft with autoregressive checking may keep both strengths.
