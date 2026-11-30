---
type: Lecture Notes
title: "Course Overview and AI Foundations"
course: CS221 Artificial Intelligence
university: Stanford
lecture_id: "01"
video: https://youtube.com/watch?v=yaLEGZuIIgE
slide_url: https://stanford-cs221.github.io/autumn2025-lectures/?trace=welcome
tags: [ai-foundations, course-overview, history-of-ai, symbolic-ai, neural-networks, foundation-models, tensors, einops, numpy]
timestamp: 2025-09-22T00:00:00Z
---

# Course Overview and AI Foundations

**Course:** CS221 Artificial Intelligence: Principles and Techniques (Autumn 2025)
**Video:** [YouTube](https://youtube.com/watch?v=yaLEGZuIIgE)
**Lecture material:** [Executable lecture (welcome, history, tensors)](https://stanford-cs221.github.io/autumn2025-lectures/?trace=welcome)

## TL;DR
Percy Liang opens the 13th offering of CS221 with three parts. First, a working definition of AI: an agent that perceives, reasons, acts and learns, under limits on computation and information, with goals set by developers and by society. Second, a history of AI as three intertwined traditions (symbolic, neural, statistical) that ends in today's industrialized foundation-model era. Third, a hands-on primer on tensors (NumPy and `einops`), which the course uses as its universal representation. The lecture is itself an "executable lecture", a Python program whose execution renders the slides.

## Key Takeaways
- **Intelligence = perceive, reason, act, learn.** Perception turns raw sensor input into a representation, reasoning draws inferences, acting changes the world (and is how you show intelligence), and learning improves the agent from experience. Each ingredient maps to techniques later in the course.
- **Everything happens under resource constraints.** The two constraints are computation (time, memory, communication) and information (limited data, experience, inputs). Hence the course's focus on compute- and data-efficient algorithms.
- **Goals matter at two levels.** Developers must align an agent's implicit or explicit objectives with what they want. Society must also decide what impact AI should have (privacy, copyright, jobs, inequality, geopolitics). The "who is we?" question makes this sociotechnical.
- **AI history is a melting pot of three traditions.** Symbolic AI supplied the vision, neural AI the model architectures, statistical AI the rigor (optimization, generalization). Each tradition fought the others, yet they connect deeply (Go is symbolic but won by deep learning).
- **Many "AI" foundations are older than AI.** Linear regression (1801), linear classification (1936), SGD (1950s), uniform cost search (1950s) and MDPs came from other fields, and AI leaned on them.
- **Tensors are the atoms of modern ML.** Data, parameters, gradients and activations are all tensors. Value iteration and Bayesian-network inference can also be written as tensor operations, which is why the course is "tensor native".
- **Write tensor code in few, named operations.** Vectorized matmul beats Python loops, and `einops` (`einsum`, `reduce`, `rearrange`) makes dimension bookkeeping legible.

## Detailed Notes

### What Is AI? Ingredients of Intelligence [00:00–07:45]
- Instructor Percy Liang introduces himself (14th year at Stanford, 13th time teaching). The course has changed substantially because AI has changed, while the foundations have not.
- AI = *artificial* (runs on a computer or robot) + *intelligence* (debated for millennia, usually defined by reference to humans). The lecture instead seeks a definition from general principles: an agent can be a computer or a human.
- Four ingredients, motivated with an autonomous vehicle:
  - **Perceive**: sensor data (visual, LIDAR) into a representation. Examples: visual scene understanding, speech recognition, natural language understanding.
  - **Reason**: use knowledge and percepts to draw inferences. Techniques previewed: uniform cost search (shortest path in a deterministic world), value iteration (decisions under uncertainty, via Markov decision processes), minimax (optimal play against a worst-case adversary), and probabilistic inference in Bayesian networks.
  - **Act**: generate text or images, synthesize speech, move a robot. "Without act then you don't know whether you have intelligence or not."
  - **Learn**: improve from experience; repeating the same mistake is "not intelligent". Previewed: gradient descent, Q-learning (reinforcement learning), expectation maximization (Bayesian networks).
- **Resource constraints** apply to all four. Computation: a car cannot "take an hour to think", and memory and communication count too. Information: limited experience and inputs ("you can't see around corners"). The aim is to "still be able to do something sensible" with limited information, which demands clever algorithms.

### Goals: Developers and Society [07:46–12:20]
- An agent explicitly or implicitly encodes values, goals, objectives or utility functions.
- **Alignment** = making the agent's values correspond to what the developer actually wants. Example: OpenAI wants ChatGPT to be informative, avoid hallucinations and refuse harmful queries. Whether the procedure succeeds is a separate question, and misalignment happens when the AI does something unintended despite good intentions.
- Societal level: privacy, copyright and intellectual property for generative AI, jobs, inequality, geopolitics. These are previewed for the end of the course.
- This is a deep **sociotechnical** problem: who is "we" (an individual, the US, everyone)? People's values trade off against each other, as in politics, and deployments have unintended consequences.
- Summary: four ingredients, resource constraints (compute and data), developer goals, and societal goals ("benefiting society as opposed to maybe one particular developer only"). The course starts "at the bottom" so students can see when AI works and when it does not.

### Course Philosophy and Changes This Year [12:20–17:25]
- Philosophy: **timeless foundations** (gradient descent and SGD date from at least the 1950s and are still used) plus modern examples, and **learning by doing**, because AI is "very empirical and engineering-oriented". Homeworks involve building and coding.
- Changes: (1) **tensor native**, mostly NumPy and PyTorch. Value iteration and Bayesian network inference are also expressible as tensors, so tensors are "a much more universal tool than just deep learning". (2) Constraint satisfaction problems were cut. (3) A deeper dive into the societal impact of AI (copyright, supply chains, policy), because AI now has an outsized effect on daily life.
- **Executable lectures**: the lecture is a program, and running it delivers the content. Benefits: hierarchical structure mirrors function calls, code is more precise than English or even math (well-defined semantics), and building AI means writing code anyway. Later lectures step through code to walk through examples crisply. Today's program has three files: welcome, history, tensors.

### The Turing Test [17:25–20:00]
- 1950: Alan Turing's paper asks "Can machines think?", really "how could you even tell?". When computers were barely a thing, this was nearly philosophy.
- The **imitation game** (Turing test): a machine and a human each try to convince a human judge that they are the human.
- Significance: it grounds a philosophical question in **objective measurement**. That idea, via benchmarks, has driven AI progress. Turing deliberately left the solution open (he suggested something like machine learning, while many contemporaries favored logic), giving a "North Star".
- After 1950 the history is told as three stories: symbolic, neural, statistical.

### Symbolic AI and the Two AI Winters [20:00–26:23]
- 1956: John McCarthy (then at MIT, later founder of the Stanford AI Lab) organized the Dartmouth workshop. The goal was a significant advance in two months. It did not solve much but coined "artificial intelligence".
- 1950s optimism: Arthur Samuel's checkers program used rudimentary machine learning and played at strong amateur level. Newell and Simon's program proved theorems from Russell and Whitehead's *Principia Mathematica*, once with a more elegant new proof. A paper listing the program as third author was rejected (the reviewers did not notice its author).
- Folklore (probably apocryphal) machine translation story: "The spirit is willing but the flesh is weak" to Russian and back becomes "the vodka is good but the meat is rotten". In 1966 a report recommended cutting funding for machine translation, causing the **first AI winter**.
- What went wrong: **limited computation** (problems were framed as search whose space grew exponentially, outpacing hardware) and **limited information** (translation needs huge amounts of knowledge about words, objects, concepts; "a lot of intelligence just has to do with knowledge"). Silver lining: Lisp, garbage collection and time-sharing.
- 1970s-80s **expert systems**: domain experts write rules (systems to diagnose blood infections, convert customer orders). Wins: knowledge closed both the information and computation gaps (less search), and this was the first AI with real industry impact. Shortcomings: deterministic rules handled uncertainty badly and became too complex to maintain ("spaghetti code"). Hype plus under-delivery plus recessions led to the **second AI winter** at the end of the 1980s.

### Neural AI [26:23–29:52]
- 1940s: McCulloch and Pitts (a logician and a neuroscientist) gave a theory of artificial neural networks with no learning algorithm, exploring what logical computations a mathematical neuron could do.
- 1949: Hebb's "cells that fire together wire together", the first learning rule (ad hoc). Then the perceptron (more principled), ADALINE for linear regression.
- 1969: Minsky and Papert's *Perceptrons* showed linear models are limited, and is credited with killing neural net research. Minsky had worked on neural nets in his PhD but moved to the symbolic school. The 1970s were "kind of dead".
- 1980s revival: convolutional networks, and **backpropagation** popularized by Rumelhart, Hinton and Williams in 1986 (invented and reinvented many times). Modest successes (USPS handwritten digits), but nets were hard to train and unpopular in the 2000s.
- Deep learning: Hinton's 2006 paper on training deep networks, then speech (2009), computer vision (AlexNet), language (machine translation, sequence-to-sequence), new optimizers, attention, AlphaGo (deep learning plus RL solving what was thought "a decade away"), and the **Transformer** (2017) as groundwork for later lectures.

### Statistical AI and the Foundation-Model Era [29:52–35:55]
- Many core ideas are "not really about AI at all": linear regression (Gauss, 1801; solved by hand), linear classification (1936), SGD (1950s), uniform cost search (algorithms community, 1950s), Markov decision processes (control theory).
- 1980s-2000s statistical machine learning: Bayesian networks, SVMs, variational inference, conditional random fields, topic models. Neural nets were a small fraction because they lacked nice mathematical properties and were hard to train. Today, optimization thinking survives but architectures are deep-learning style.
- Last ~5 years, **foundation models**: pretrained language models (ELMo, BERT, T5). Train on a large body of raw text to predict the next word, giving representations useful for many tasks. The idea is at least 20 years old, but executing it in the modern deep learning framework gave surprising results. Then scaling up (OpenAI, Google, Meta, DeepSeek and others) gave the generative AI boom.
- **Reasoning**: hard questions require thinking, so models produce "thoughts" (tokens) before the response, leading to gold-medal IMO and IOI performance.
- **Industrialization**: GPT-4 supposedly has 1.8T parameters and cost $100M to train, xAI built a cluster of 200K H100s, and hundreds of billions of dollars of investment are flowing in. Openness fell: the GPT-4 technical report gives no training details, citing competitive landscape and safety. Open research problems on intelligence remain.

### Melting Pot: Fighting Traditions, Deeper Connections [35:55–37:52]
- Fierce debates: Minsky and Papert promoted symbolic AI and tried to kill neural nets, and 2000s statistical ML thought neural nets were dead.
- Deeper links: the founding neural-net paper is about implementing logical operations. Go is purely symbolic yet deep learning is key to playing it. Deep learning began with perception and now targets reasoning, a goal of symbolic AI.
- Division of labor: symbolic AI gave the vision, neural AI the architectures, statistical AI the rigor (the modern language of optimization and generalization, train vs. test). The class will show elements of all three.

### Tensors: Creation, Shapes, Views [37:52–46:05]
- **Tensors** are the "atoms of modern machine learning": data, parameters, gradients, activations. They also appear broadly in science and engineering. Examples use NumPy.
- A tensor is a multi-dimensional array: scalar (rank 0, shape `()`), vector (rank 1, shape `(3,)`), matrix (rank 2, `(2,3)`), and higher ranks. Indexing: `x[1][0][2]` picks one entry of a `(2,2,3)` tensor.
- Constructors: `zeros`, `ones`, `randn` (Gaussian), `eye`, `diag`; read and write with `np.save` and `np.load`. A typical workflow is load data, randomly initialize, train, save parameters.
- Typical ML shapes: data point `(D)`; dataset `(N, D)`; language data `(N, L, D)` (sequence length $L$); images `(N, H, W, C)`; weight matrix `(D_in, D_out)`. A model's parameters are a collection of tensors, for example DeepSeek-V3 (about 670B parameters per the lecture) on Hugging Face has matrices such as 7,168 by 16,384.
- Slicing and transposing return **views**, not copies. Mutating `x` after `x = y.T` also changes `y` because they share storage, so avoid mutation unless needed.

### Element-wise Ops, Matmul, Broadcasting, Efficiency [46:05–54:17]
- Element-wise ops return a same-shape tensor: powers, square roots, addition, scaling. `triu` and `tril` take the upper or lower triangle, which is useful for masking, for example the **causal mask** in Transformers. `zeros_like` and `ones_like` copy a shape.
- **Matrix multiplication** is the bread and butter of deep learning. A $4\times 6$ times $6\times 3$ gives $4\times 3$, each entry an inner product of a row and a column: $y_{ij}=\sum_k x_{ik}w_{kj}$.
- A `(2,4,6)` tensor times a `(6,3)` matrix gives `(2,4,3)`: $w$ is **broadcast** to every slice along the first (batch) dimension. NumPy has no notion of "batch"; it just treats the leading dimension this way. A rank-$n$ tensor can be multiplied by a scalar, vector or matrix by broadcasting.
- **Efficiency**: a triple-loop Python matmul is far slower than `x @ w`. NumPy is optimized C on CPU, runs on GPUs for further speedup, and tensor-form code can be sharded across GPUs by automatic tools, unlike sequential code. Trade-off: tensor "gymnastics" can hurt readability, but scaling needs speed.

### Einops: Named Dimensions [54:17–1:05:30]
- Motivation: `x @ y.transpose(-2, -1)` on `(batch, seq, hidden)` tensors is easy to get wrong ("what is -2, -1?"). Advice: annotate what each dimension means in comments.
- `einops` names dimensions, inspired by (but not identical to) Einstein summation. It is "a generalized matrix multiplication with good bookkeeping".
- `einsum(x, y, "seq1 hidden, hidden seq2 -> seq1 seq2")`: axes absent from the output are **summed out**. Batched version: `"batch seq1 hidden, batch seq2 hidden -> batch seq1 seq2"`, or `...` for any number of leading dimensions. Analogy: it is like type hints, a bit cumbersome but much more readable.
- `reduce(x, "... hidden -> ...", "sum")`: reduce one tensor with sum, mean, min or max. Unmentioned dimensions are processed away.
- `rearrange` splits or merges dimensions, with parentheses marking a flattened axis. Used in Transformers with attention heads:

```python
x = rearrange(x, "... (heads hidden1) -> ... heads hidden1", heads=2)
x = einsum(x, w, "... hidden1, hidden1 hidden2 -> ... hidden2")
x = rearrange(x, "... heads hidden2 -> ... (heads hidden2)")
```

- Summary: use tensors for everything, express computation with few tensor ops (a puzzle), use einops for legibility, and practice, because it is like learning a new language.

## Notable Quotes
- "Without act then you don't know whether you have intelligence or not." [05:45]
- "The name of the game is to deal with a limited amount of information and still be able to do something sensible." [07:28]
- "Tensors are what I think of as atoms of modern machine learning." [38:12]
- "AI is just this kind of melting pot. From the beginning, symbolic AI really had the vision... Neural AI provided really the model architectures... and then statistical AI provides the rigor." [37:13]
- "Hype and under-delivery on results, which is a good way to get your funding cut off." [26:06]

## Concepts Introduced
- [[Agent]] — an entity (computer or human) that perceives, reasons, acts and learns under resource constraints
- [[Four Ingredients of Intelligence]] — perceive, reason, act, learn
- [[Resource Constraints]] — limits on computation and on information that shape AI algorithm design
- [[Alignment]] — making an agent's values match what its developer wants
- [[Sociotechnical Problem]] — societal impacts of AI that mix technical and value questions ("who is we?")
- [[Turing Test]] — the imitation game that grounds machine intelligence in objective measurement
- [[AI Winter]] — a period of collapsed funding after hype and under-delivery (1966 and late 1980s)
- [[Expert Systems]] — hand-written domain-expert rule bases of the 1970s-80s
- [[Symbolic, Neural and Statistical AI]] — the three intellectual traditions of AI history
- [[Foundation Model]] — a large pretrained model (next-word prediction on raw text) reused for many tasks
- [[Tensor]] — multi-dimensional array used for data, parameters, gradients and activations
- [[Broadcasting]] — implicitly applying a lower-rank tensor to every slice of a higher-rank one
- [[Einops]] — library for tensor operations with named dimensions (`einsum`, `reduce`, `rearrange`)
- [[Matrix Multiplication]] — the core tensor operation of deep learning; vectorized for speed

## Connections to Other Lectures
- **Lectures 02-04 (Learning I-III):** gradient descent, backpropagation, linear regression and deep learning are the "learn" ingredient and the tensor primitives used here. cme295 and cs336 build on the Transformer, attention heads (`rearrange`) and causal masks previewed here.
- **Lectures 05-06 (Search):** uniform cost search and A* address the exponential search blowup behind the first AI winter.
- **Lectures 07-09 (MDPs, RL, Policy Gradient):** value iteration, Q-learning and the "act and learn" loop. cs224r extends this to deep RL.
- **Lectures 10-11 (Games):** minimax for adversarial reasoning; AlphaGo ties to game playing.
- **Lectures 12-14 (Bayesian Networks):** probabilistic reasoning under uncertainty (the fix for brittle expert-system rules) and expectation maximization.
- **Lectures 15-16 (Logic):** the symbolic tradition revisited.
- **Lectures 17-20:** language models (17), AI and society, supply chains and the closing fireside chat expand the goals and sociotechnical themes (18-20).

## Open Questions
- If intelligence is defined from general principles rather than humans, how should agents be measured beyond Turing-style benchmarks?
- How can alignment be verified, given that goals can be implicit and misalignment shows up only as unintended behavior?
- Who is "we" when choosing societal goals for AI, and how are trade-offs between people's values resolved?
- With frontier training details unpublished, how can the research community study and reproduce foundation models?
- Will reasoning models revive the symbolic tradition's goals, and what do the three traditions each still lack?
