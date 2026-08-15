---
type: Lecture Notes
title: "Chapter 22.2 - Transformers & Attention Mechanism"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "115"
video: https://youtube.com/watch?v=TrOQ2x6nomY
tags: [transformers, attention-mechanism, large-language-models, tokenization, multi-head-attention, encoder-decoder, softmax, positional-encoding]
timestamp: 2026-08-14T00:00:00Z
---

# Chapter 22.2 - Transformers & Attention Mechanism

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=TrOQ2x6nomY)

## TL;DR
This lecture walks through the transformer architecture and the attention mechanism that sits at its core — the pair of innovations behind modern large language models and the agents that provoke talk of AGI [00:30]. Kutz starts from the familiar encoder–decoder picture, replaces word-vector embeddings with tokenization plus positional encoding, then opens up the attention head itself: three learned matrices Q (queries), K (keys), and V (values) [05:37], whose combination `softmax(QKᵀ / scale) V` measures which words "attend to" which. The central practical advantage over recurrent neural networks is an effectively infinite look-back window [02:42], letting associations formed on page one persist to page one hundred. Many such heads are trained jointly as an ensemble, concatenated and reweighted (multi-headed attention), and the whole stack is trained by a gradient-descent-like optimization over hundreds of billions of parameters on essentially the entire corpus of written human knowledge — a scale only the largest tech companies can afford [16:49].

## Key Takeaways
- Transformers keep the encoder–decoder skeleton of the previous lecture, but the encoding is a **tokenization** procedure: words are broken into sub-word tokens which are then embedded numerically, not embedded whole as word vectors [01:29].
- A **positional encoder** is applied alongside the input embedding so the model registers where each token sits in the sequence, before anything enters the attention head [03:31].
- The decisive advantage over recurrent nets is an effectively **infinite look-back period** — finite but so large it behaves as infinite — versus the RNN's short, capability-limiting window [02:42, 03:07].
- The attention head is built from three learned matrices: **Q (queries)** = the word being asked about and its associations, **K (keys)** = the modifiers of that word (adjectives, adverbs, co-occurring terms), **V (values)** = contextual usage [05:37, 10:29].
- "dog" has high Q-association with cat, Rottweiler, golden doodle and low association with scuba diving [06:33]; big, fluffy, red, tail, running are high-value keys for dog while headphones, baking, skiing are low-value [07:19, 07:52].
- Words of high value to a keyword are said to **attend to** that word — "fluffy attends to dog" — and that relation *is* the attention mechanism [09:29].
- The mechanism is `softmax` of the scaled inner product of queries and keys, then multiplied through the value matrix [11:28, 12:03]; the inner product is a projection of one word onto the other, large for fluffy·dog and near-zero for dog·scuba-diving [11:48].
- **Multi-headed attention** trains many QKV triples simultaneously from different random seeds, then concatenates and weights their outputs plus a linear layer, so heads that predict well are listened to more strongly [12:23, 13:24].
- Output is sampled from a probability distribution, so every roll-out differs slightly, though high-value words dominate [08:24, 08:40]; predictions feed back into the decoder to continue the roll-out [04:39].
- Scale is the barrier: GPT-3-era models reach 175 billion parameters, cost on the order of hundreds of millions of dollars in electricity, and need thousands of GPUs over many months [16:01, 17:08].

## Detailed Notes

### Why Transformers Matter [00:08-01:15]
Kutz frames transformers and the attention mechanism as the innovation that "really taken the world by storm" among AI advances [00:15]. Training over the corpus of human knowledge with this architecture has produced agents good enough that people seriously discuss their capability for intelligence or AGI [00:30], and that at least from a technical or writing point of view they can outperform humans in interaction [00:41]. The lecture's stated goal is to walk through the basic architecture of a transformer and show how attention enables the learning paradigm behind writing and reasoning [00:54].

### Encoder–Decoder Recap and Tokenization [01:15-02:20]
The architecture inherits the same skeleton as the previous lecture: input, an encoding space you build, then a trained decoder mapping the latent representation to an output [01:20]. The crucial change is what gets encoded. The encoding is a tokenization procedure — the point is *not* to embed whole words as vectors but to break words into smaller chunks or tokens, which are then embedded [01:29]. The embedding is still a numerical value, just at finer granularity. The decoder produces the next word in the sequence, and that output can be fed back in to keep a roll-out going [01:59]: give it the start of a sentence, tell it to write ten pages, and it rolls out ten pages purely through probability distributions over how words associate with each other [02:13].

### The Infinite Look-Back Period [02:18-03:16]
What distinguishes the transformer from standard language models built on recurrent neural nets is the density of context cues built into it [02:24]. Kutz's "big key": the transformer with attention has an essentially **infinite look-back period** [02:39]. It can range over the history of an entire book and preserve information or associations introduced on page one while processing page one hundred [02:47]. He is careful to qualify — it is finite, but so large that "essentially we call it infinite" [03:00]. Recurrent nets, by contrast, have a finite look-back period that significantly limits their capabilities [03:11].

### Full Transformer Architecture [03:16-05:05]
Walking the block diagram: input language enters an input embedding (the tokenization step) [03:27], and in parallel a **positional encoder** registers the position of each token in the sequence [03:33]. Positional encoding is described as very important precisely because it happens before the multi-attention head [03:43]. Inside the encoder, after multi-headed attention come normalization, a feed-forward layer, and another norm [04:06]. That encoding space then feeds a decoder, itself built from a multi-attention head unit [04:15]. On the way out, the attention heads are summed/concatenated, passed through a feed-forward neural network, normalized again, then a linear layer and a softmax produce the prediction [04:25]. That prediction can be fed straight back into the decoder — the roll-out loop [04:39]. Kutz notes the attention mechanism is motivated by neuroscience and by how we encode information long-term [04:55].

### Queries, Keys, and Values [05:07-10:27]
Inside the head, a sequence of token embeddings comes in and the job is to predict the next token [05:30]. This is done with three matrices: **Q** the queries, **K** the keys, **V** the values — "the three foundational matrices that we need to train the transformer" and the ones responsible for attention [05:52].

The **query** matrix learns the word actually being queried and its associations with other words [06:05]. If the query word is "dog," there is high probability association with cat, Rottweiler, or golden doodle, and low probability association with scuba diving [06:33, 06:47].

The **keys** matrix holds the words that modify the keyword — "sort of like adjectives and adverbs" [07:00, 07:07]. For "dog," high-value keys include big, fluffy, red, brown, black, tail, and running [07:19, 07:44], whereas headphones, baking, and skiing are low-value: you *could* mention headphones and dogs together, but it is a low-probability event [08:00]. These matrices learn to encode value for words and word associations, and the next word is picked by rolling the dice against those probabilities — highest-value words are most likely selected, and every roll-out therefore differs slightly while still making sense [08:11, 08:36, 08:45]. All of this is learned from a massive database of essentially all human written knowledge, internet text and books alike [09:00].

The key definition arrives at [09:29]: words of high value to a keyword are said to **attend to** that word. "Fluffy attends to dog" because fluffy is high value and frequently associated [09:39]. And because the look-back spans whole documents, the model can pick up that fluffy and dog are associated in an entirely different book and carry that association into the current one [10:14].

### The Value Matrix and Context [10:27-11:02]
The remaining matrix, **V**, performs a further assignment of the word *in context* [10:35]. It learns the contextual usages of words — why you are using them in this sentence, what you are actually talking about [10:43]. All three matrices are learned during training on the supplied corpus [10:57].

### The Attention Formula [11:02-12:20]
Attention is a function of the three matrices [11:28]. First take the inner product of queries and keys, `Q Kᵀ` [11:32] — queries are the words, keys the things that modify them, so fluffy·dog produces a high inner product while dog·scuba-diving produces a very low one [11:41, 11:53]. Kutz reminds the class that the inner product is the projection of one vector onto the other [11:48]. Then comes normalization (the scaling), a softmax of that product, and finally the result is pushed through the value matrix [12:00, 12:06]. In compact form: `Attention(Q,K,V) = softmax(Q Kᵀ / scale) V`.

### Multi-Headed Attention [12:14-14:10]
Rather than train one attention head — one QKV triple — many are trained [12:16]. Because they are trained jointly, the results of the different heads are concatenated at the end and weights are learned for how to combine them [12:30]. Kutz calls this "an ensemble of attention heads" [12:42]: each learns its own K, Q, V from the literature, all seeded randomly, so each learns a different way to embed and sequence-model [12:48, 12:54]. The concatenation then decides how strongly to listen to each head — a head that does a good job is weighted more heavily, and you cannot know in advance which will win because initialization is random [13:06, 13:16]. The block diagram at [13:24] runs bottom-up: Q, K, V matrices → scaled dot product → scale, mask, softmax giving matrix A → multiply against V → concatenate → linear output layer. The whole thing trains many heads simultaneously, aggregates their results, and weights them against each other for the best prediction [13:59].

### Scale, Parameters, and Who Can Train These [14:10-17:54]
Modern language models run to hundreds of billions of parameters, all sitting inside the multi-headed attentions and the encoder–decoder scheme [14:13, 14:23]. Kutz stresses that this QKV-plus-attention-head architecture is what LLMs are primarily built around, with modifications here and there — many of the best coming from **post-training** refinement tuning, the topic of a lecture two ahead [14:36, 14:53]. The training data is all human knowledge, pulled from the internet and from books, and what you are ultimately learning is the probability distributions encoded in the K, Q, V matrices — over tokenized embeddings, not over words themselves [15:00, 15:31]. A parameter-count chart runs only to GPT-3 [15:54], going from 125 million parameters "not that long ago" up to GPT-3's 175 billion [16:01] (Kutz misspeaks "million" and immediately corrects to billion at [16:38]). At that scale the electricity bill alone runs into hundreds of millions of dollars [16:17], because you must optimize — gradient descent or "some morally equivalent version of gradient descent" [16:31] — across those 175 billion parameters. The closing point is a note of frustration: the architecture is public, but truly unleashing it requires thousands of GPUs running for many months, so only the big tech companies can train at that scale [16:49, 17:08]. The result is agents where you often cannot tell whether a human or a machine produced the interaction, all built on the transformer architecture with attention embedded in it and three learned matrices — keys, values, and queries [17:21, 17:43].
