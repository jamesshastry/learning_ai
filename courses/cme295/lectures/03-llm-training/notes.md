---
type: Lecture Notes
title: "LLM Training"
course: CME295 Transformers & Large Language Models
university: Stanford
lecture_id: "03"
video: https://youtube.com/watch?v=S3bCDcJhz4s
tags: [pretraining, midtraining, supervised-fine-tuning, lora, rlhf, dpo, reasoning, on-policy-distillation, glm-5]
timestamp: 2026-11-29T00:00:00Z
---

# LLM Training

**Course:** Transformers & Large Language Models
**Video:** [YouTube](https://youtube.com/watch?v=S3bCDcJhz4s)

## TL;DR
This lecture walks through the full LLM training pipeline. It starts with **pretraining** (next-token prediction with teacher forcing and a cross-entropy loss over trillions of tokens), followed by **midtraining** on higher-quality, task-aligned data and **long-context training** with rescaled RoPE frequencies (e.g. YaRN). Next comes **SFT** on instruction/response pairs, where the loss covers only the response tokens, optionally made cheap with **LoRA**. **Preference tuning** follows, either RLHF (a Bradley-Terry reward model, then KL-regularized RL) or DPO (a supervised, off-policy reformulation). After that comes **reasoning training** with verifiable rewards via GRPO, and finally **on-policy distillation**, which pairs on-policy samples with a dense token-level teacher signal. Shervine then maps every stage onto the published GLM-5 recipe.

## Key Takeaways
- **Pretraining is just maximum likelihood.** The cross-entropy loss is the negative average log-probability of each token given its prefix: L(θ) = −(1/T) Σ_t log p_θ(x_t | x_<t). Masked self-attention lets all T predictions run in parallel (teacher forcing). Bits per byte rescales this loss so models with different tokenizers can be compared.
- **A pretrained model autocompletes; it does not answer.** Asked "Can I put my teddy bear in the washer?", it continues with facts about teddy-bear materials. SFT on roughly 10^3–10^6 instruction/response pairs turns it into an assistant. The loss covers only the response tokens, never the prompt.
- **LoRA writes the weights as W = W0 + BA, with low-rank B and A.** Performance is roughly equal to full fine-tuning at a tiny fraction of the trainable parameters, and you store only one small (B, A) delta per task. Current advice is to apply it to the feed-forward matrices too, not only the attention matrices.
- **RLHF has two stages: a reward model, then RL.** The reward model is trained on pairwise preferences with the Bradley-Terry loss −log σ(r(x, y_w) − r(x, y_l)). It is then frozen, and the policy (initialized from SFT) maximizes reward minus a penalty for drifting from the reference model. That penalty limits **reward hacking**, which happens because the reward model is imperfect.
- **DPO turns preference tuning into supervised learning but is off-policy.** It substitutes r = β·log(π_θ/π_ref) into the Bradley-Terry loss. This raises the probability of winning answers and lowers that of losing answers relative to the reference, with no reward model and no RL. The cost is that it learns from fixed outputs rather than the model's own samples.
- **Reasoning models come from RL with verifiable rewards (RLVR).** Math answers are checked against ground truth and code is run against tests. GRPO samples a group of responses and computes group-relative advantages. Accuracy and reasoning-chain length both rise over RL steps, and reasoning tokens are billed as output tokens.
- **On-policy distillation combines the strengths of both regimes.** SFT/DPO give a dense signal on off-policy data; RL gives an on-policy signal that is sparse. In on-policy distillation the student generates, and a teacher scores every token. GLM-5 uses a cross-stage version of this against its own earlier checkpoints so later stages don't erase earlier capabilities.

## Detailed Notes

### Recap and the Pretraining Objective [00:05–17:10]
- Recap of Lecture 2: decoder-only text-to-text models; scaling laws; the Chinchilla finding of about 20 training tokens per parameter (many scaled-up models were undertrained); MoE in the FFN; RoPE; sliding-window attention; GQA; normalization.
- **Transfer learning motivation**: about 15 years ago you trained one model per use case (spam, sentiment, translation). Now you pretrain once to learn language, then specialize. LLMs are general enough to handle many tasks without retraining.
- **Pretraining data**: web text in many languages, code, math, and science, trained with **next-token prediction**. A BOS token starts each sequence. Given only BOS, the model learns which tokens are likely to begin a sequence.
- **Teacher forcing**: the ground-truth previous token is always fed as input, whatever the model predicted. So the whole sequence is processed in one parallel pass, like one big matmul, which is possible because **masked self-attention** lets each position see only itself and earlier tokens. A student pointed out the train/inference mismatch (at inference the model consumes its own outputs). The instructor promised later methods (on-policy training) to address it.
- **Cross-entropy derived from first principles**: maximize p_θ(x_1..x_n) = Π_t p_θ(x_t | x_<t). Take the log, because a product of probabilities goes to 0 and is numerically unstable. Negate it (ML minimizes) and divide by T so the scale doesn't depend on sequence length. Result: L(θ) = −(1/T) Σ_t log p_θ(x_t | x_<t).
- **Bits per byte (BPB)**: the raw cross-entropy depends on the tokenizer. BPB = L · (T / B) · (1 / ln 2), where B is the number of bytes in the input. This makes the loss tokenizer-free and expressed in bits.
- Encoder-only models can't be trained token-by-token this way; that is deferred to Lecture 8 (diffusion LLMs).

### Pretraining Data at Scale [17:14–22:06]
- Sources: web, code repositories, and increasingly math and science. Corpora run to trillions of tokens. **GLM-5 was trained on about 30T tokens.**
- **Data-constrained regime**: when unique tokens are limited, repeating data **up to about 4 epochs** still improves performance. This creates a trade-off between unique tokens, their quality, and how often you repeat them.
- **DataComp-LM**: fixes the architecture so that the effect of data quality can be measured separately from architecture gains.
- **Choosing the data mixture** (e.g. 20% code, 50% web): train many small models on different mixtures and extrapolate the best mixture to the large scale.
- The OLMo 3 data pipeline diagram illustrates how involved data preparation is. Training infrastructure is deferred to Lecture 5.

### Midtraining and Long-Context Training [22:06–30:35]
- **Midtraining**: still next-token prediction, but on **higher-quality data aligned with the target use case**, e.g. more code and math if you care about reasoning. It differs from SFT because it is still a raw corpus, not prompt→response pairs.
- **Long-context training**: pretraining uses sequences of a few thousand tokens for efficiency, but real inputs reach tens or hundreds of thousands of tokens. GLM-5 pretrains at about 4K tokens, then extends to 128K and up to 200K.
- RoPE has no learned parameters, so in theory it works at any length. But the model has never seen the rotations for long position differences and "may get confused."
- **RoPE extensions such as YaRN** interpolate and rescale the RoPE frequencies so long position differences land inside the frequency range seen in short-context training. The target length is planned in advance. The model is trained with the tweaked frequencies, and those same frequencies are used at inference.
- **Curriculum learning** gradually lengthens the sequences.
- **Why long context is hard**: (1) attention costs O(n²), so going from 4K to hundreds of thousands of tokens explodes compute; (2) data where a prediction genuinely depends on information far in the past is scarce and has to be deliberately constructed.
- **Knowledge cutoff**: what the model knows is frozen at the date its training data ends. The example given was GPT-6 Astra with a cutoff of April 30, 2026. Retrieval-style workarounds come in later lectures.

### Supervised Fine-Tuning (SFT) [30:39–39:24]
- The pretrained model autocompletes ("Teddy bears are often made of materials like polyester and cotton..."), which is not useful. SFT changes its **behavior** toward an assistant.
- Data: (instruction, response) pairs, e.g. "Write a short story about a teddy bear who likes to read poetry" → poem. The objective is still next-token prediction, but the **loss is computed only on response tokens**: L = −(1/T) Σ_t log p_θ(y_t | x, y_<t). The prompt is given, not predicted, and penalizing it is "not aligned with what you want to do."
- Scale: hundreds to thousands of examples for a narrow use case; about millions for a broad assistant. That is orders of magnitude less than pretraining.
- After SFT, the washer prompt gets "No, it might get damaged, try hand-washing instead."
- **Challenges**: (1) data quality has to be very high because the model copies exactly what it is shown; (2) an over-represented slice of the data biases the model's responses; (3) the prompt distribution, generalization, and evaluation all need care; (4) compute, since full fine-tuning updates billions of parameters.

### Parameter-Efficient Fine-Tuning: LoRA [39:24–46:33]
- Motivation: the model is "almost there," so you probably don't need every degree of freedom to steer its behavior.
- **LoRA (Low-Rank Adaptation)**: W = W0 + BA. W0 is the frozen pretrained weight; B and A are trainable low-rank matrices. This drastically cuts the number of trainable parameters, with roughly similar performance depending on data size and task.
- **Storage benefit**: keep one W0 plus a small (B, A) per task (spam, sentiment, translation) instead of a full copy of the model per task.
- The original paper applied LoRA to the self-attention matrices. The latest recommendation is to **also apply it to the FFN matrices**, where most of the parameters and compute are, for significant gains. Suggested reading: a Thinking Machines article on LoRA.
- Q&A: general-purpose assistants use one big model rather than routing to per-task adapters. LoRA is for very custom use cases. One example is replacing a long behavior-steering system prompt, which costs money on every call, with a one-time fine-tune that is then reused. Models from different labs differ mostly because of architecture and data mixture, and "the data matters a lot."

### Preference Tuning: Reward Modeling and RLHF [46:35–01:05:37]
- Motivation: SFT only says *what to do*, never *what not to do*, and it trains on data the model didn't produce. Example: "Suggest a new activity I could do with my teddy bear" → "I'd suggest you actually do not spend time with the teddy bear." A misbehavior like this can also expose unintended data in the SFT set.
- **Preference data formats**: pointwise (absolute scores; hard for humans), **pairwise** (A is better than B; easiest, and the most common), listwise (a ranking of several responses). Pairwise data is also less sensitive to the prompt distribution than SFT.
- **RLHF = Reinforcement Learning from Human Feedback**: human preferences train a reward model, and the reward model then aligns the LLM. The math is deferred to Lecture 4.
- **Bradley-Terry formulation**: P(y_i ≻ y_j) = σ(r_i − r_j), where σ(x) = 1/(1 + e^(−x)).
- **Reward model loss** (same maximum-likelihood argument as cross-entropy): maximize P(y_w ≻ y_l), take the log, and negate. L_RM = −E_(x, y_w, y_l)[log σ(r_θ(x, y_w) − r_θ(x, y_l))].
- **Reward model architectures**: (a) the LLM backbone with a classification/projection head on the last token's embedding, which reuses the existing backbone; or (b) an encoder-only model with a projection head.
- **RL stage**: the policy LLM generates a response, the **frozen** reward model scores it, and that score updates the LLM's weights. The objective is to maximize reward while penalizing divergence from the **reference (SFT) model**. The policy is initialized at the SFT model, and this stage uses orders of magnitude more prompts than reward-model training.
- **Reward hacking**: the policy exploits flaws in the imperfect reward model, moving toward outputs the reward model likes that aren't actually good. The reference-model penalty is the guardrail.

### Direct Preference Optimization and On- vs Off-Policy [01:05:38–01:12:08]
- RL is complicated: it needs a reward model and careful hyperparameter tuning. **DPO** reformulates preference tuning as supervised learning.
- Take the reward-model loss and substitute r(x, y) = β · log(π_θ(y|x) / π_ref(y|x)): L_DPO = −E[log σ(β log(π_θ(y_w|x)/π_ref(y_w|x)) − β log(π_θ(y_l|x)/π_ref(y_l|x)))].
- Intuition: making r_w − r_l large pushes π_θ(y_w|x) above π_ref and π_θ(y_l|x) below π_ref. π is RL notation for the policy (the LLM), and the reference is the SFT model you start from.
- **RLHF vs DPO**: RLHF needs two stages, trains extra models, and is compute-heavy, but it is **on-policy** (trains on the model's own outputs). DPO is simple and supervised but **off-policy** (fixed outputs that are not necessarily generated by the model), so the teacher-forcing mismatch remains.
- After preference tuning, the washer answer becomes friendlier: "It's better not to. Your teddy could get hurt! A gentle hand wash is safer." Preference tuning can change tone, for example.

### Reasoning Models and RL with Verifiable Rewards [01:12:08–01:23:30]
- Reasoning is defined simply as the ability to solve a problem. Compare a knowledge question ("What is the course code for Stanford's Transformers & LLMs class?") with a reasoning question ("Your bear was born in 2020; how old is it now?").
- Chain of Thought (Lecture 2) elicits reasoning through few-shot prompting, but we want the model to reason *by itself* without being prompted to.
- Timeline: OpenAI was first (September 2024) to report gains on math and coding from this approach, and the other frontier labs soon followed. **DeepSeek-R1** (January 2025) was the first open-weight model to explain *how*.
- UI evolution: in 2025, models were labelled "Thinking" and showed (summarized) chains. Today almost all models reason, and the only visible hint is a thinking-effort setting.
- **Hidden reasoning chains**: a paper showed full chains could be recovered from some providers' APIs. Chains are protected because (1) they can leak user and chat information, and (2) others could train on them.
- **Billing**: reasoning tokens count as output tokens even when hidden. Models are trained to judge how much effort a prompt deserves, and users can also set the effort level.
- **Verifiable rewards**: run code against test cases and compare math answers with ground truth. The reward combines answer correctness with a check that a reasoning chain is present. No reward model is needed.
- **GRPO (Group Relative Policy Optimization)**: for each prompt, sample several responses, score them, and compute each one's **advantage** (how much better it is than the group). Do more of what beats the group and less of what doesn't, again with a reference-model penalty. Details in Lecture 4.
- Over RL steps, accuracy rises and the **average reasoning-chain length grows**.

### On-Policy Distillation [01:23:30–01:27:46]
- **The 2×2 problem**: (a) SFT/DPO give a **dense token-level** signal but are **off-policy**; (b) RLHF/GRPO are **on-policy** but give a **sparse** sequence-level reward (the whole output is right or wrong).
- **On-policy distillation**: the student generates a response, and a **teacher** gives its prediction at *every* token of the student's sequence. Deviations between the student's and teacher's distributions are penalized. The result is both on-policy and dense.
- **On-policy self-distillation**: when no separate teacher exists, the same model acts as teacher but is **given the answer**, so it knows how to steer.
- Being adopted by most frontier open-weight models, sometimes with several **specialized teachers** (e.g. a math expert and an engineering expert) supervising one student.

### Case Study: The GLM-5 Training Recipe [01:27:50–01:44:24]
- The Artificial Analysis Intelligence Index aggregates benchmarks into one score. Open models trail the closed frontier slightly but publish their recipes. GLM-5 has a strong technical report.
- **Pretraining**: Common Crawl is increasingly polluted with AI-generated content. Heuristic filters keep **about 1%** of it. Authoritative sources such as Wikipedia supply general knowledge. Code (GitHub and the like) is included from the start, because agents are "mostly coding problems" in different forms. Under-represented languages (e.g. mobile-specific code) are curated in. Papers, math, and science provide reasoning-like data. Context is about 4K tokens, in two stages: a coarse stage dominated by web data, then a stage mixing in code and reasoning with less web data.
- **Packing**: in pretraining, documents are chunked and concatenated to fill the context. Batches don't necessarily start with BOS.
- **Model collapse**: finite sampling misses long-tail parts of the true distribution. The model is also an imperfect approximator. On top of that, vendor and expert preferences over-weight certain phrasings (e.g. "load-bearing," "byte-identical"). Training on model-generated web data compounds all three, so curation is critical. Data usually runs about 1 epoch, but classifier-rated high-quality data may be repeated more.
- **Midtraining** (purely for context extension in GLM-5): long-form, domain-matched data such as PRs with issues and code diffs, and whole books. Synthetic data inserts a fact mid-context and refers back to it later, to fight **context rot**. It runs in stages (code first, then other long-form data) and uses **best-fit packing**, which fits whole documents without cutting them and pads any leftover space.
- **SFT**: much higher-quality data and far fewer tokens. It emphasizes general helpfulness plus a lot of reasoning and coding. Reasoning is interleaved before tool calls, inside **think tokens**: a hidden scratchpad the user is billed for but doesn't see. The loss covers only the response.
- **RL, in three parts**: (1) *Reasoning RL*: competition math and similar data with verifiable answers. (2) *Agentic RL*: the LLM runs in a harness and can run tests, e.g. turning a failing test into a passing one in bug fixes. (3) *General RL*: open-ended dimensions such as foundational correctness (instruction following), emotional intelligence (expert curators' view of what is helpful), and task-specific quality.
- **On-policy cross-stage distillation**: the last RL stage distills against **earlier checkpoints** (post-SFT and post-first-RL) as teachers, to make sure no capabilities were lost.
- Caveats: technical reports leave out some "secret sauce." Some providers allege that others distill their outputs, which may be part of the mix but is never documented.
- **Pi coding agent**: a minimal harness performs well because RL-trained reasoning reduces the need to pack context into the harness, so expect less harness engineering over time. Reasoning training also underlies recent results such as OpenAI's released solutions to open math problems.

## Notable Quotes
- "Just instead of memorizing this formula, just think of it from first principles. It's just you trying to find parameters theta that maximize the probability of your model seeing the training data." — Instructor [14:15]
- "So far, we've only told our model what to do. We have not told it what to not do." — Afshine [47:43]
- "Reward hacking is the fact or the phenomenon of your model trying to please the reward model by going into the direction that the reward model likes without this being necessarily a good thing." — Afshine [01:04:39]
- "The idea behind this method is to combine the best of both worlds." — Afshine, on on-policy distillation [01:25:20]
- "If I talk to you about things that are load-bearing, byte-identical, that might ring a bell about your experience with LLMs." — Shervine, on model collapse [01:35:12]

## Concepts Introduced
- [[Pre-training]]: next-token prediction over trillions of tokens to learn language, code, and knowledge
- [[Teacher Forcing]]: feeding ground-truth previous tokens so all positions train in parallel
- [[Bits Per Byte]]: tokenizer-free rescaling of cross-entropy loss
- [[Mid-training]]: next-token prediction on higher-quality, use-case-aligned data
- [[Long-Context Training]]: extending the context window from about 4K to 128K–200K tokens
- [[RoPE Extension]]: frequency interpolation (e.g. YaRN) so long positions look familiar
- [[Model Collapse]]: distribution narrowing from training on model-generated data
- [[Supervised Fine-Tuning]]: instruction/response training with the loss on response tokens only
- [[LoRA Fine-Tuning]]: W0 + BA low-rank adaptation for cheap per-task tuning
- [[Reinforcement Learning from Human Feedback]]: reward model, then KL-regularized RL
- [[Bradley-Terry / Elo Rating]]: P(y_i ≻ y_j) = σ(r_i − r_j), the basis of the reward and DPO losses
- [[Reward Model]]: a frozen scorer of (prompt, response) trained on pairwise preferences
- [[Reward Hacking]]: the policy exploiting reward-model flaws
- [[DPO]]: supervised, off-policy preference tuning using log-ratios against a reference
- [[On-Policy vs Off-Policy]]: training on the model's own samples vs fixed data
- [[Reinforcement Learning with Verifiable Rewards]]: RL on checkable math and code answers
- [[Group Relative Policy Optimization]]: group-relative advantages without a reward model
- [[On-Policy Distillation]]: a teacher gives dense token-level supervision on student samples

## Connections to Other Lectures
- **Lecture 1**: masked self-attention and the decoder make parallel teacher-forced training possible; this lecture's cross-entropy builds on Lecture 1's loss.
- **Lecture 2**: the Chinchilla/scaling-law recap; RoPE (extended here via YaRN); Chain of Thought prompting as the precursor to trained reasoning; context rot.
- **Lecture 4**: the full math of policy gradients, PPO-based RLHF, GRPO/RLVR, and on-policy distillation.
- **Lecture 5**: the distributed-training infrastructure for 30T-token pretraining.
- **Lecture 6**: agentic RL harnesses, tool calling, harness engineering (the Pi agent), and retrieval to get around the knowledge cutoff.
- **Lecture 8**: training non-autoregressive (diffusion) LLMs, as an alternative to next-token prediction.
- **CS336** (`courses/cs336`): pretraining data filtering and mixing, scaling laws, and alignment (SFT/RLHF/DPO) are covered at implementation depth there.

## Open Questions
- How should the KL/reference penalty strength be set to balance reward gains against reward hacking?
- Does on-policy self-distillation (the teacher sees the answer) carry biases the student cannot actually reproduce without the answer?
- With web data increasingly AI-generated, can filtering at about 1% retention keep up with model collapse, or will synthetic and curated data dominate?
- If data repetition helps up to about 4 epochs, how does that limit shift for high-quality reasoning data versus raw web text?
- Will stronger reasoning RL really make harness engineering obsolete, or move it into the training environments?
