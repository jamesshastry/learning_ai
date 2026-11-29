---
type: Lecture Notes
title: "Transformers"
course: CME295 Transformers & Large Language Models
university: Stanford
lecture_id: "01"
video: https://youtube.com/watch?v=114i2Kz-LZA
tags: [transformer, tokenization, bpe, word2vec, rnn, lstm, self-attention, encoder-decoder, positional-encoding]
timestamp: 2026-11-29T00:00:00Z
---

# Transformers

**Course:** Transformers & Large Language Models
**Video:** [YouTube](https://youtube.com/watch?v=114i2Kz-LZA)

## TL;DR
Afshine and Shervine Amidi open CME295 by retracing how NLP got from one-model-per-task RNNs in the 2010s to the 2017 Transformer. Afshine covers tokenization (word, character, and subword, with BPE winning), special tokens, and the move from one-hot vectors to learned embeddings via Word2vec. He then shows why RNNs and LSTMs fell short (long-range dependencies, vanishing gradients, sequential training) and how attention fixes this with direct connections between tokens. He derives self-attention as `softmax(QK^T / sqrt(d_k)) V` on the blackboard, then walks through the encoder-decoder Transformer from "Attention Is All You Need" along with its training tricks. Shervine finishes with an end-to-end English-to-French translation example that tracks every matrix dimension.

## Key Takeaways
- **Subword tokenization (BPE) is the default:** word-level tokenization blows up vocabulary size and has out-of-vocabulary risk. Character-level makes sequences too long. BPE learns merges of frequent pairs from data, which gives roots like "bear"/"bears" a shared token and keeps sequences short. Modern LLM vocabularies are on the order of hundreds of thousands of tokens (~200K).
- **Embeddings should encode similarity:** one-hot vectors are all orthogonal, so they say nothing about meaning. Word2vec learns dense vectors through a proxy task (CBOW or skip-gram) and gets analogies like Paris:France :: Berlin:Germany. Its vectors ignore context ("bank") and word order, though.
- **RNNs failed on long range and on speed:** a single hidden state that keeps being overwritten struggles to remember distant tokens, a symptom of the vanishing-gradient problem. Processing tokens one at a time also makes training very slow. LSTMs add a cell state, but the core problem remains.
- **Attention = direct connections to past tokens:** instead of squeezing history into one hidden state, the model learns which earlier tokens matter. Self-attention expresses every token's representation as a weighted average of the value vectors of all tokens. The weights come from query-key similarity.
- **The single most important formula:** `Attention(Q,K,V) = softmax(QK^T / sqrt(d_k)) V`. QK^T gives the n×n matrix of q_i·k_j similarities, the softmax normalizes each row to sum to 1, and multiplying by V gives `sum_i sim(q, k_i) v_i` for every query. The instructor hinted it showed up on the midterm.
- **Transformer = attention + FFN, the rest is tricks:** the attention layers and the feedforward network (which holds most of the parameters) do the real work. Residual connections, layer norm, dropout, label smoothing, and multi-head attention help the model learn better. Most dimensions stay at d_model from layer to layer.
- **The decoder has three distinct attention roles:** masked (causal) self-attention over generated tokens, cross-attention (queries from the decoder, keys/values from the final encoder output), and generation that runs autoregressively from BOS until EOS.

## Detailed Notes

### Course Framing and Brief History [00:06–16:51]
- Taught by twin brothers Afshine (MIT) and Shervine (Stanford ICME). Both went from Uber to Google to Netflix and have worked on LLMs since the early 2020s. This is the third time it has run as a Stanford class.
- Logistics: 2 units, no homework, midterm (lectures 1–4, Oct 23) and final (lectures 5–9), each 50%. The textbook is *Super Study Guide: Transformers & LLMs*, plus a cheat sheet in ~15 languages. Slides are posted a day early.
- This year's content is new compared with last year's recordings: on-policy distillation, AI and coding agents, and non-autoregressive paradigms (diffusion LLMs).
- **2010s:** one model per use case (sentiment, translation, NER), dominated by RNNs, with "OK" performance.
- **2017 turning point:** "Attention Is All You Need" introduced the Transformer. Its key property is *scalability*: adding data, compute, and parameters gives much larger gains than earlier architectures did. Scaling model size and training tokens led to modern LLMs.
- **Nov 2022:** ChatGPT, a product turning point that introduced people to chatbots. **2026:** coding agents used daily, the shift from conversational assistants to agentic behavior (covered in the second half of the course).

### Tokenization: Word, Character, Subword [16:55–31:10]
- Models understand numbers, not text, so text is split into indivisible units called **tokens**, and each token is mapped to a vector. The allowed tokens form the **vocabulary**. The choice of vocabulary determines the **sequence length** (number of tokens), and vocabulary size and sequence length trade off against each other.
- Example: "A cute Teddy bear is reading." → 6 tokens, with "Teddy bear" as one token.
- **Word-level** (split on spaces): simple and interpretable. Cons: (1) morphological variants (singular/plural, gender) inflate the vocabulary; (2) nothing ties "bear" and "bears" together, so knowledge can't be shared and similar representations aren't guaranteed; (3) **out-of-vocabulary** risk for words unseen in the tokenizer's training corpus.
- **Character-level**: no OOV, small vocabulary, robust to casing and misspellings. Cons: much longer sequences, and model complexity grows with sequence length, so it's slower. Per-character embeddings are also less interpretable.
- **Subword-level**: a middle ground learned from a corpus, e.g. "reading" → "read" + "ing". It uses word roots, so "bear" is shared between "bear" and "bears". Cons: needs an extra training step, and the result depends heavily on the training data, which must match the end goal. For multilingual use, train the tokenizer on all target languages.
- **Byte Pair Encoding (BPE)** is the most popular subword method. Start from an initial vocabulary (e.g. single letters), find the most frequent adjacent pair in the training data (e.g. "a"+"n" from "an idea", "an amazing course"), add the merged token, and repeat until reaching the target vocabulary size. Frequent words become single tokens, which shortens sequences and improves efficiency.
- Q&A: BPE is unrelated to n-grams. Modern LLM vocabularies are around 200K tokens and cover many languages. A multilingual vocabulary spends its fixed budget across languages, so a single-language text can get longer sequences. Representations may still benefit from cross-lingual synergy, e.g. organization acronyms that appear in many languages.

### Special Tokens [31:44–35:22]
- **UNK**: stands in for out-of-vocabulary text. With vocabulary {Teddy, cute, bear, UNK}, a misspelled "Teddy" becomes `[UNK] bear`.
- **BOS / EOS**: beginning and end of sequence, used mostly for generation. Feeding BOS starts generation, and the model emits EOS to signal it is done.
- **PAD**: pads sequences to a fixed length, because hardware works best on uniformly shaped tensors.
- Notation varies and the list isn't exhaustive. Chat models add role tokens (user/assistant).

### From One-Hot to Word2vec Embeddings [37:27–48:21]
- **One-hot** encoding: token i → e_i ∈ R^V. All tokens are mutually orthogonal (dot product 0), so similarity isn't encoded. We want "Teddy bear" close to "soft" and "book" unrelated.
- Meaningful representations matter because downstream tasks (next-word prediction, classification) need the model to understand its input.
- **Word2vec** (~2013) learns embeddings through a **proxy task**, a task learned only for the representations it produces. **CBOW** predicts a middle word from its context; **skip-gram** predicts surrounding words from a center word.
- Worked example: V=6, hidden size d=2. One-hot("a") = [1,0,0,0,0,0] → matmul → hidden [0.2, 0.9] → matmul → softmax over V gives probabilities (e.g. 0.4 on "cute"). The target is one-hot("cute") = [0,1,0,0,0,0], trained with cross-entropy loss. Repeat for (cute→Teddy bear) and so on across the corpus.
- Shapes: input V, hidden d (chosen, d ≪ V), output V. The learned hidden layer *is* the embedding, and similar tokens end up close. Analogies include Teddy bear:soft :: Persian poetry:art and Paris:France :: Berlin:Germany.
- Limitations (from class Q&A): (1) OOV words get no vector; (2) embedding size scales with V, a tokenizer issue common to all methods; (3) **no context**: polysemy ("river bank" vs "the bank", sincere vs sarcastic "cute") gets one vector; (4) **no word order**: "the child is hugging the Teddy bear" and "the Teddy bear is hugging the child" look the same.

### RNNs, LSTMs and Their Limits [48:21–55:10]
- An **RNN** keeps a hidden state a_t that encodes the sequence seen so far. Each step takes the current token plus a_{t-1}, which captures word order.
- Uses: sequence classification (sentiment from the final state), per-token classification (noun/verb tagging), and generation.
- **Long-range dependency problem:** the meaning is compressed into one vector that keeps being modified, so distant references fail. E.g. "My Teddy bear is so cute. It is 3 feet tall": if "it" refers to something far back, the hidden state may no longer hold that information.
- **LSTM** (Long Short-Term Memory) adds a **cell state** meant to carry information longer, but it still suffers from the same issue.
- Root cause: the **vanishing-gradient problem** during backpropagation through time. RNNs are also **inherently sequential**, so every prediction needs all previous hidden states, which makes training extremely slow.
- Recap: Word2vec has no context or order. RNNs have order but poor long-range memory and slow training.

### Attention and Self-Attention [55:10–01:09:35]
- **Attention** gives the model *direct connections* to past tokens and lets it learn which ones matter, instead of relying only on the hidden state. In translation ("A cute Teddy bear is reading" → French), predicting the next French word benefits from looking straight at the corresponding English token.
- **Self-attention** ("attention on steroids") computes every token's representation as a function of *all* tokens in the sequence. Caveat raised by a student: full interaction loses word order, and positional embeddings fix this later.
- **Query/Key/Value:** the query for token t asks "which tokens help me build my representation?" It is compared with each token's key. The similarities become weights, and the output is a weighted average of the value vectors: `out_t = sum_i sim(q_t, k_i) v_i`, with sim = dot product q·k^T. Example: the query for "Teddy bear" asks what describes it, q_Teddy·k_cute is high, so its representation draws heavily on "cute".
- Q, K, V come from **learned projection matrices** applied to each token's input embedding.
- **Blackboard derivation:** stack queries Q = [q_1;…;q_n] (rows), and likewise K and V. QK^T is n×n with entry (i,j) = q_i·k_j. Multiplying by V gives row i = `sum_j (q_i·k_j) v_j`, exactly the weighted sum above for every token at once. Adding softmax (rows sum to 1) and scaling gives:
  `Attention(Q,K,V) = softmax(QK^T / sqrt(d_k)) V`
- "Hint, this formula can be important." It appeared on a past midterm.

### The Transformer Architecture [01:09:58–01:21:42]
- The name: earlier models were recurrent, while this one drops recurrence entirely and lets tokens interact only through attention.
- Built for **machine translation** (English→French/German). The **encoder** computes meaningful representations of the source text. The **decoder** uses those plus its own embeddings to generate the translation.
- **Input embedding:** a learned lookup table per token, not context-aware. A **position embedding** is *added* to it.
- Position embedding options: (a) **learned**: natural, but it can't represent positions beyond the training length (trained to 500, given 1,000 tokens = out of luck); (b) **fixed sinusoids** at different frequencies, like the hour/minute/second hands of a watch that turn at different rates but together give the exact time. Nearby positions get similar vectors and far ones dissimilar. More in Lecture 02.
- **Encoder block:** self-attention (QKV projections, then the formula) → **feedforward network** (projects to a higher dimension with a nonlinear activation). The output is a context-aware representation per token.
- **Decoder:** input BOS + position embedding → **masked self-attention** over itself and the tokens generated so far → **cross-attention** (the query comes from the decoder token, keys and values from the encoder output: "how do I express this token in terms of the source?") → FFN → linear projection to vocabulary size → softmax → choose the next token → feed it back in **autoregressively**.

### Training Tricks [01:22:12–01:27:34]
- **Residual connections:** output = f(x) + x instead of f(x). The layer *modifies* x rather than replacing it, which helps backpropagation in deep networks.
- **Layer normalization:** normalizes activations and helps convergence.
- **Masking:** decoder tokens may attend only to already-decoded tokens. It is implemented as a triangular matrix of −∞ before the softmax (softmax(−∞)=0).
- **Multi-head attention:** h parallel sets of QKV projections, analogous to multiple convolution filters in a CNN, so the model learns several ways to attend.
- **Dropout:** randomly drops units during training so the model doesn't over-rely on particular features, which improves generalization.
- **Label smoothing:** soften one-hot targets (e.g. 90% on "day" in "what a nice ___", 10% spread over the rest of the vocabulary) because language has many valid completions ("class", "evening"). This improved translation BLEU.

### End-to-End Translation Example — Shervine [01:27:38–01:44:20]
- Tokenize "A cute Teddy bear is reading" with an arbitrary split plus BOS/EOS, look up learned embeddings of size **d_model**, and add sinusoidal position vectors of the same length. The embedding is "at least half learnable".
- Dimensions: input X is n × d_model; W_Q is d_model × d_q, W_K is d_model × d_k, W_V is d_model × d_v; Q, K, V are n × d_q, n × d_k, n × d_v; **d_q = d_k** is required for QK^T. QK^T is n × n, and attention output is n × d_v.
- Each row of QK^T is one query projected onto all keys. The softmax turns it into a probability distribution, which weights the values.
- **Scaling by sqrt(d_k):** the dot product sums d_k terms, so its variance grows with d_k. Dividing by the standard deviation keeps it normalized.
- **Multi-head:** run h heads in parallel, concatenate them to n × h·d_v, and project with **W_O** back to d_model. Shape is preserved, so most operations keep the d_model dimension.
- **FFN:** one hidden layer, d_model → d_ff (larger than d_model) → d_model. The encoder stacks **N = 6** blocks in the original paper.
- **Decoder:** BOS → masked (causal) self-attention → cross-attention, where every decoder block receives the *final* encoder output as keys and values → FFN → linear + softmax over the vocabulary → pick the next token (greedy argmax here; sampling heuristics come in Lecture 02) → "un", then the French for "Teddy bear", and so on until EOS. BOS is only a decoder input; watch for EOS on the output.
- Q&A, "what's the secret sauce?": attention plus the FFN, which holds most of the parameters and capacity. Everything else is a trick to help learning, and data quality is another lever. Later lectures drop many of these components and repeat a subset.
- Q&A: the softmax inside attention projects a query over keys (mixing across tokens), while the final softmax predicts the next token. Same function, different roles.

## Notable Quotes
- "If you give your model more data, more computes, and more parameters, you're actually able to see performance gains that are far greater compared to what you used to see before." — Afshine [14:18]
- "The concept of attention is letting your model draw direct connections from a given token to some tokens in the past." — Afshine [57:00]
- "I believe there was a question on the midterm. So hint, this formula can be important." — Afshine [01:09:26]
- "This first lecture is probably one of the most difficult in terms of number of concepts we see." — Afshine [01:21:57]
- "These two, and then the rest are just tricks to better learn to improve all of it." — Shervine on attention + FFN [01:41:06]

## Concepts Introduced
- [[Tokenization]] — splitting text into indivisible tokens drawn from a vocabulary
- [[Subword Tokenization]] — middle ground between word- and character-level, learned from data
- [[Byte Pair Encoding]] — iteratively merges the most frequent token pairs up to a target vocabulary size
- [[Out-of-Vocabulary]] — tokens unseen at training time, which get no learned representation
- [[Word2vec]] — dense word embeddings learned via CBOW / skip-gram proxy tasks
- [[Recurrent Neural Network]] — sequential model with a hidden state summarizing the past
- [[LSTM]] — RNN variant with a cell state for longer memory
- [[Attention Mechanism]] — direct, learned connections from a token to earlier tokens
- [[Self-Attention]] — each token represented as a weighted combination of all tokens
- [[Scaled Dot-Product Attention]] — softmax(QK^T / sqrt(d_k)) V
- [[Multi-Headed Attention]] — h parallel QKV projections concatenated and projected by W_O
- [[Positional Encoding]] — learned or sinusoidal vectors added to token embeddings
- [[Encoder-Decoder Architecture]] — the original Transformer layout for machine translation
- [[Cross-Attention]] — decoder queries attend to encoder keys and values
- [[Masked Self-Attention]] — causal masking so decoder tokens see only the past

## Connections to Other Lectures
- **Lecture 02 (LLMs):** picks up positional embeddings (RoPE and variants, promised "next time"), next-token sampling heuristics beyond argmax, MHA → MQA/GQA, and decoder-only model families that drop many of today's components.
- **Lecture 03 (LLM Training):** pretraining scales this architecture; label smoothing and cross-entropy return in the loss discussion.
- **Lecture 05 (LLM Systems):** the n×n attention matrix and autoregressive decoding motivate KV caching and FlashAttention.
- **Lecture 08 (Diffusion LLMs):** an alternative to the token-by-token autoregressive generation shown here.
- **CS336 Lecture 03 (Architectures):** modern deviations from the 2017 design (pre-norm, RMSNorm, SwiGLU, RoPE, GQA), for comparison with the vanilla Transformer.

## Open Questions
- How much does a multilingual BPE vocabulary actually hurt sequence efficiency or representation quality for any one language? The instructor said "hard to say".
- Why are sinusoidal frequencies a good inductive bias for position, and how does extrapolation compare with learned embeddings in practice?
- Which of the 2017 "tricks" (dropout, label smoothing, post-norm) survive in modern LLMs, and why were the others dropped?
- If the FFN holds most of the parameters, what exactly is it storing compared with attention?
