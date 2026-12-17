---
type: Lecture Notes
title: "Trending Topics"
course: "CME295 Transformers & Large Language Models"
university: Stanford
lecture_id: "09"
video: https://youtube.com/watch?v=gx4J9WvG1cY
tags: [course-review, vision-transformers, clip, image-generation, decision-models, looped-transformers, coding-agents, agent-harness]
timestamp: 2026-12-14T00:00:00Z
---

# Trending Topics

**Course:** Transformers & Large Language Models
**Video:** [YouTube](https://youtube.com/watch?v=gx4J9WvG1cY)

## TL;DR
This is the last lecture, and Afshine and Shervine split it into three parts. Afshine first pulls the whole course together, from tokens and transformers to training, systems, agents, evaluation, and diffusion LLMs. She then covers new research directions, and she shows how patch tokens, ViT, and CLIP let a model read an image. Image output needs more, so she only names its parts. Decision models get the longest treatment, but Jev is closed, so her account of its insides is a guess. Looped transformers, weight space programming, and context rot follow. Shervine closes the class with his own views on coding agents, so he warns about review, weak tests, and memory, docs, and skills that go stale, and he argues for small changes, simple harnesses, and evals that hold your expertise.

## Key Takeaways
- **An image can enter an LLM as tokens.** The model only understands numbers, so patches become vectors. ViT cuts an image into patches, maps each patch to a vector, and runs a transformer encoder over the patches. Patch vectors then enter as normal input tokens, the most common way, or through cross-attention.
- **CLIP lines images up with free-form text.** ViT alone gives a fixed class, while CLIP trains image and text encoders on image-caption pairs with contrastive learning.
- **Image output needs a different generation plan.** Pixels have no natural one-dimensional order, so one-token-at-a-time generation fits images badly. You must pick diffusion, score matching, or flow matching, and you also need an encoder-like diffusion transformer and a VAE that moves pixels into a smaller latent space.
- **Decision models exist because LLMs hide their confidence.** Structured output gives you a class, but it does not give you a trustable probability, and asking many times costs too much while closed providers do not expose logits. Jev is cheaper and faster with similar results on these tasks, but nobody outside knows its architecture.
- **Calibration makes a probability mean something.** If a model says 0.8 yes for many cases, about 80% of those cases should really be yes. BERT did not give that, so a general decision model also has to fix BERT's fixed output space and its need for fine-tuning.
- **Looping a layer helps reasoning more than knowledge.** A looped transformer reuses a layer several times, mostly in the middle, and the slide shows four loops beating four separate layers on reasoning. Knowledge tasks do worse, because fewer parameters are free to store knowledge.
- **You can outsource thinking, but not understanding.** Shervine argues that review bots do not solve review, because author and reviewer can both ask an agent and neither knows what got merged. Tests written beside the code can also be worthless, since they were built to pass.
- **Keep the harness simple, and put your expertise in evals.** Memory can pollute context, self-updating docs can turn stale in patches, and skills can carry old model habits forward. Pi gets good results with a 200-word prompt and four tools, so revisit each fancy feature and turn some off.

## Detailed Notes

### Review: Tokens to Scaled LLMs, Lectures 1-2 [00:06–13:17]
Afshine opens with the plan for the day. The first part pieces the course together, the second covers research directions, and the third closes the class.
- **Lecture 1 (transformers):** Models understand numbers, not text, so tokenization cuts text into units first. Subword methods are most common now. A proxy task such as next-token prediction then teaches meaningful token representations. Early word-vector methods ignored word order, and RNNs tended to forget long-range links. Self-attention fixed that by building each token's representation from all the other tokens, through queries, keys, and values. The transformer, released in 2017, put that operation at its core and did very well on translation.
- **Lecture 2 (LLMs):** Translation needs an encoder and a decoder, but general text generation does not, because a causal decoder can build the representations itself. Scaling laws showed predictable gains from more parameters, tokens, and compute. The Chinchilla paper found the sweet spot for a fixed compute budget, and teams still rerun that study at small scale because the sweet spot moves with the setup. Mixture of experts raises capacity without raising inference cost by the same amount, since only part of the model runs per input. RoPE replaced absolute position embeddings by rotating queries and keys, which is where position matters. Sliding window attention, top-p and top-k sampling, and temperature followed.

### Review: Training, RL, and Systems, Lectures 3-5 [13:19–26:39]
- **Lecture 3 (LLM training):** Training has four stages. Pre-training teaches the model to autocomplete text and code, uses cross-entropy loss, and usually costs the most, while mid-training adds higher-quality data and long-context training adds longer sequences. Supervised fine-tuning turns an autocomplete model into a useful one with a small, high-quality set. Preference tuning adds positive and negative signals, and a reasoning stage teaches chain of thought.
- **Lecture 4 (RL with LLMs):** A reward model scores each output, so training can push the policy toward good outputs and away from bad ones. Preference tuning trains that reward model on human preference data, but reasoning can often use a verifiable reward instead. PPO needs a value model for its baseline, and that model is expensive to train jointly. GRPO drops the value model and compares each output's reward with the group's rewards. GRPO mostly serves reasoning, and PPO appears more on preference tuning.
- **Lecture 5 (LLM systems):** GPUs are great at matrix multiplication, but their memory and speed are limited. FlashAttention tiles and fuses attention to cut HBM reads and writes, and it stays exact. Data, tensor, pipeline, context, and expert parallelism split training across GPUs, and you can use them together. KV caching, grouped-query attention, and speculative decoding speed inference.

### Review: Agents, Evaluation, and Diffusion, Lectures 6-8 [26:39–37:30]
- **Lecture 6 (AI agents):** An LLM does not know your specific case, so RAG fetches relevant documents and puts them in the prompt. Tool calling lets the model act, and ReAct repeats observe, plan, and act until a longer task is done. Real coding agents add permission components and saved preferences.
- **Lecture 7 (evaluation):** LLM-as-a-judge grades natural language against a criterion and returns a binary pass or fail plus a rationale. Math and coding can use rule-based checks instead, and pass@k asks for the chance that at least one of k attempts succeeds. Aggregators such as Artificial Analysis combine capability, time, and cost into one number, but benchmaxxing can make a model look great and work poorly.
- **Lecture 8 (diffusion LLMs):** Autoregressive models need one model pass per output token, and long reasoning outputs make that slow. Diffusion models look at the whole sequence at once and denoise it from coarse to fine in a number of steps that you fix. The lecture derived the masked diffusion loss.

### Reading an Image: Patches, ViT, and CLIP [37:33–45:56]
The new input is an image of the teddy bear reading. The model does not understand images either, so the question is how to represent one.

Self-attention already solves most of it. Queries, keys, and values are just vectors, so nothing says they must come from text tokens. If each vector stands for a patch, an encoder can build each patch's representation from all the others, in both directions at once.

**ViT (vision transformer, 2020)** did exactly that:
1. Cut the image into patches, and learn a linear transformation that turns each patch into a vector.
2. Add a position embedding to each patch, plus a BERT-like class token for the whole image.
3. Run the encoder, so patches interact and gain meaning. A bottom patch can end up meaning "head of a teddy bear" because other patches support that reading.
4. Project the class token's output to say what the image shows.

ViT only gives a fixed category, while real text is free-form. **CLIP (contrastive language image pretraining)** aligns the image and text spaces instead. It trains an image encoder and a text encoder on images and captions, and contrastive learning gives each image its highest similarity with its own caption. Afshine does not cover the CLIP loss.

### Mixing Image and Text in One Model [45:56–48:32]
Afshine gives two ways to pass patch representations to the language model. The first is most common.
1. **Patch vectors as normal input tokens.** Treat the image as a sequence of tokens and pass it straight in, beside the text tokens. The model then uses image tokens and text tokens in the same stream.
2. **Cross-attention.** Keep the image separate, and let each text token ask which image patches matter for its own representation. The cross-attention layer carries that interaction.

The class can now do text to text and text plus image to text.

### Making an Image: Why Image Output Is Harder [48:32–54:02]
Text plus image to image, such as "make my teddy bear dance," is the missing case. Afshine says it cannot fit in five minutes, so she only motivates its three parts.

**1. The generation plan.** Images have no natural order, since they are two-dimensional, or three with channels. Autoregression fits them badly, so you pick one of three plans:
- **Diffusion:** predict the noise to remove from a noisy image, step by step, until the image is clean.
- **Score matching:** treat the images you want as a data distribution. Estimate a quantity called the score, then use it to move closer and closer to that distribution.
- **Flow matching:** start from noise drawn from a distribution you know, and move toward the image distribution you do not know. The problem becomes a transport problem, and you estimate a vector field that carries you from one distribution to the other.

All three are full of math, and they turn out to be equivalent in some form.

**2. The architecture.** A decoder-only model suits text because it predicts one token at a time. Image generation works on everything at once, so you need something encoder-like instead. In the image case that model is the diffusion transformer, with some changes from the plain encoder.

**3. The dimension.** Images hold a lot of pixels, so direct work in pixel space costs too much for limited hardware. A VAE moves you into a latent space of much lower dimension. Afshine points students to the vision class she and Shervine also teach.

### Decision Tasks: Why LLMs Cannot Show Confidence [54:02–01:00:10]
Code, translation, and poems are true generation, because text is the goal. Binary classification only wants a choice between classes. The gap shows when you ask how confident the model is.

| Approach | What you get | Why it falls short |
|---|---|---|
| Structured output | A JSON answer you can always parse, through constrained decoding | A class, but no confidence at all |
| Ask for a confidence too | A number in the text | LLMs tend to be overconfident, so you cannot fully trust it |
| Ask many times, such as 10 | A count of yes against no | You pay for the model many times |
| Read the logits | A constrained softmax over the Yes and No tokens | Most closed providers, if not all, do not expose logits |

Traditional machine learning gave a float plus a threshold, but LLMs do not have that built in. Providers hide logits partly so you cannot train on raw outputs, so that route needs a model you control.

### Jev and Decision Models: What Is Known and What Is a Guess [01:00:10–01:06:07]
Jev came out in mid-September, a few days before lecture 1. It says how certain it is without generating text one token at a time, and it is much cheaper and faster with similar performance. As of December 4, 2026, though, Jev is closed source. What follows is Afshine's guess about how such a model could work, not a report of Jev's design.

BERT is her starting point. BERT keeps only the encoder and projects the CLS token into an output space, such as sentiment, but it has three limits:
1. **A fixed output space.** You define the classes for the tasks you care about, while a decision model should stay general purpose.
2. **Fine-tuning per use case.** BERT needs pre-training and then fine-tuning, while you want one model that handles many cases as they come.
3. **Uncalibrated probabilities.** BERT's numbers do not reliably match how often it is right.

**Model calibration** is that third idea. If the model says 0.8 yes for many cases, about 80% should really be yes.

Her plausible fixes are flexible choice representations, since choices need not be binary, or decoder-only LLMs plus logits. Training on many tasks could remove fine-tuning, and temperature could rescale probabilities to calibrate them.

Afshine names OpenAI's Decision API, a Gemini Decisions API, and an Artificial Analysis decision index. Even the name may not stick, because the model judges one sub-part while business logic in code makes the full decision. It may become a judgment model instead.

### Looped Transformers and Other Research Directions [01:06:07–01:09:33]
None of these topics gets a full treatment, and the list is not exhaustive.
- **Looped transformers** (also called loop transformers) reuse one layer several times. Mixture of experts raised capacity without raising inference cost, while looping assumes instead that you gain from repeating a layer. Afshine calls that assumption an inductive bias. Looping helps reasoning, and the slide shows looping a layer four times beating four separate layers. Knowledge tasks do worse, because fewer parameters are left to encode knowledge. Looping mostly happens in middle layers, where abstract representations form. Mixture of recursions is one variant, and it asks whether some tokens deserve more loops than others.
- **Coding agents for interpretability.** Models were so big that people were afraid to look inside them. Coding agents now make that inspection easier.
- **Weight space programming.** Instead of defining a loss and training by gradient descent, an LLM or coding agent inspects the weights directly. It then runs experiments to learn which weights should change, and it reads and edits weights itself. Afshine calls the topic very trendy.
- **Context rot.** Performance still degrades as inputs get longer, and a lot of work tries to fix it. Afshine cites recursive language models as one attempt, but she only puts a link on the slide and does not explain the method.

### Closing Views: Coding Agents and the Review Problem [01:09:33–01:19:39]
Shervine takes the last 30 minutes with his own hot takes. The claims here are his views, not course results.

In 2023, chatbots put out code snippets that you copy-pasted. IDE autocomplete and sidebar companions followed. Today you mostly direct agents on end-to-end tasks.

Review did not keep up, and that is his main complaint. Agents now produce far bigger changes than the well-scoped diffs people used to review, so reading them line by line often stops being realistic. Industry sells review agents, but Shervine calls review really idea review, where you judge the intent. A senior reviewer also brings taste and mentorship. Lines of code may matter less over time, and text about the change may become the review medium.

Four years ago, author and reviewer both worked to understand a diff. Today both may ask an agent, so neither knows what is going on. A review bot also always finds something to say, because it lacks a threshold for what matters. The pull request grows, nobody knows what gets merged, and scale leaves systems nobody understands.

A bug recently took products with billions of users down for an entire day. Shervine does not name the company. Agents did not find it in any set time, because you cannot chase every reported bug under pressure. Expert judgment stays unsolved.

### Tests Agents Misunderstand, and Small Changes [01:19:42–01:26:55]
A test should signal that something is wrong, so you normally alternate code and tests. If an agent writes both in parallel, the tests pass by construction and may be worth zero. He mentions very large amounts of test code that people erase with no coverage change, though his exact figure is unclear in the transcript. Coverage only counts paths tests hit.

His example is an agent that writes model instructions, then tests substrings of those same instructions. The strings are of course present. If the check fails, you just change the string.

Two uses of tests do make sense, in his view:
1. **Test-driven development,** which he names but does not stop to define.
2. **Bug isolation,** where a bug in the code base gets a failing test that you then turn into a passing one.

Google's Testing on the Toilet is his guidance: weekly restroom tips, a 2020 book, and a public website in 2022. Its rule "test behavior, not methods" names the failure. Only you know the behavior you wanted, so an agent may not know what to test.

Small changes are the related fix, and small means scope, not size. Renaming one variable everywhere makes a huge diff and still does one thing, so reviewer and author can grasp the goal. Small scope also lets you revert the atomic piece that broke. Much real code is not small in this sense.

### Memory, Docs, Skills, and Minimal Harnesses [01:26:56–01:31:27]
- **Memory.** A memory tool can register a preference so the agent does not ask again, and that is handy for a consumer. It can also save things you never wanted saved, which pollutes context. Shervine keeps all his memory off.
- **Self-updating documentation.** The agent updates traces it can detect, not the whole set. Some parts turn stale, the docs stop making sense together, and changes take longer.
- **Skills.** An agent usually writes the recipe, as lecture 6 said. That model may bake its own failure modes in, so skills carry oddities from previous models.

Revisit every fancy feature, and sometimes turn things off. Pi shows why minimalism is gaining traction: a 200-word prompt, four tools, and good performance anyway.

### Training the Model to Fit the Harness [01:31:27–01:33:00]
Harness optimization and prompt hill-climbing tune the system around a given model. Harnesses such as Codex or Pi are often fixed, though, so a new trend retrains the model to fit the harness. Shervine points to a Hugging Face article on it. Joint model and harness training has not been picked up yet.

### Where Your Value Sits: AI Plus X, Evals, and Ambition [01:33:00–01:39:22]
Agents have resolved some long-standing math problems, so you may ask what your contribution is. You may feel replaced, supercharged, or a bit of both. Reframe your work so the tools empower it.

"AI plus x" says me with the AI, not me against it. Experts, not outsiders, used the tools to distill their taste into what they believed was right.

Evals are where that expertise goes. Users dictate inputs, and prompts get adjusted more automatically, so your judgment sits at the output level. Build input-output pairs the system can hill-climb on, and treat problems as evals problems.

The x% time horizon was rising exponentially, so be ridiculously ambitious and hold the end goal, not every step. He cites a startup the transcript calls Mirendil, spelling unclear, where one person did pre-training work that used to take teams.

### Measuring Productivity, Staying Current, and the Close [01:39:22–01:45:02]
Companies spend tens or hundreds of millions each year on AI tools. Goodhart's law makes the return hard to measure, because people output lines of code if you count them. Revenue lags, so you cannot tie it cleanly to one AI change.

Study task-level efficiency on Pareto curves of quality against cost instead. Price per token misleads, because systems differ in how many tokens a task takes.

NLP venues struggle with AI-generated papers, and he also names Hugging Face resources, industry blogs, and educators. The exact Hugging Face name is unclear in the transcript. Models now arrive with a median of 10 days between them, against 10 weeks before. Follow Twitter, Bluesky, or Mastodon, because releases, agent resets, and odd experiments surface there first. One experiment changed a whole LLM's personality by tweaking one neuron.

The cheat sheet is updated and comes in different languages. They thank students and the questions on Ed, and they teach the vision counterpart in spring.

## Notable Quotes
- "The model does not understand images. It understands numbers." — Afshine [38:13]
- "You can outsource your thinking, but you cannot outsource your understanding." — a quote Shervine likes, quoted by Shervine [01:13:14]
- "So none of them really knows what's going on." — Shervine, on author and reviewer who both ask an agent [01:17:02]
- "I would encourage you to think about all the problems that you see in the world as evals problem." — Shervine [01:37:01]
- "So one mindset trend that I really like is to be ridiculously ambitious." — Shervine [01:38:02]

## Concepts Introduced
- [[vision_transformer]]: ViT, a transformer encoder over image patch vectors with a class token
- [[CLIP]]: contrastive training that aligns image and caption spaces
- [[Cross-Attention]]: text tokens reaching separate image patches, as the less common way to mix them
- [[Score Matching]]: estimating a score that moves samples toward the data distribution
- [[Flow Matching]]: learning a vector field that transports noise to the image distribution
- [[Diffusion Transformer]]: the encoder-like architecture for image generation
- [[VAE]]: the model that moves pixels into a lower-dimensional latent space
- [[Decision Model]]: a model that returns probabilities for choices instead of generated text
- [[Model Calibration]]: probabilities that match how often the model is actually right
- [[Looped Transformer]]: reusing a middle layer several times, which helps reasoning
- [[Weight Space Programming]]: agents inspecting and editing weights instead of gradient descent
- [[Context Rot]]: performance that degrades as inputs get longer
- [[Human Code Review Bottleneck]]: agent diffs that outgrow line-by-line human review
- [[Test-Driven Development]]: one of two test uses Shervine defends
- [[Minimal Agent Harness]]: Pi and its 200-word prompt with four tools
- [[Agentic Harness]]: the fixed prompts and tools that models now get retrained to fit
- [[Eval-Driven Development]]: putting your expertise into input-output pairs to hill-climb on

## Connections to Other Lectures
- **Lecture 01 (transformers):** self-attention over vectors is what lets patches stand in for tokens, and the encoder returns as the core of ViT.
- **Lecture 02 (LLMs):** BERT and its CLS token give Afshine her starting point for guessing how decision models could work. Mixture of experts is the contrast for looping, and context rot comes back as an open problem.
- **Lecture 03 (LLM training):** pre-training stages frame the review, and Shervine's closing example is about how much pre-training work one person can now do.
- **Lecture 04 (RL with LLMs):** reward models, PPO, and GRPO appear in the review of preference tuning and reasoning.
- **Lecture 05 (LLM systems):** limited GPU memory and speed return in the image section, where pixel space costs too much and a latent space keeps work manageable.
- **Lecture 06 (AI agents):** RAG, tool calling, ReAct, memory, and skills all return, and Shervine revisits memory and skills as features that can go stale.
- **Lecture 07 (evaluation):** decision models pick up the question of how a model should report confidence. Pass@k, benchmaxxing, the x% time horizon, Pareto curves, and Goodhart's law all get reused in the closing argument.
- **Lecture 08 (diffusion LLMs):** denoising a whole sequence at once is the bridge to image generation, where diffusion sits beside score matching and flow matching.

## Open Questions
- What is actually inside Jev, and how close is Afshine's BERT-based guess to a decision model that needs no fine-tuning?
- Will the name stay "decision model," or will "judgment model" win once people see that code still makes the full decision?
- Does looping keep helping reasoning as models grow, and can mixture of recursions give extra loops only to the tokens that need them?
- Can weight space programming change a model reliably, or does it stay a trendy experiment that gradient descent still beats?
- What should review become when diffs outgrow readers: idea review in text, or some threshold for what matters that review bots do not yet have?
- Will teams jointly train model and harness, and how would a company then measure whether its AI spend paid off at the task level?
