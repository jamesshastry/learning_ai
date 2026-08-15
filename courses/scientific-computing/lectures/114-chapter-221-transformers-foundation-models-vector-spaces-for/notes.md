---
type: Lecture Notes
title: "Chapter 22.1 - Transformers & Foundation Models: Vector Spaces for Word Embeddings"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "114"
video: https://youtube.com/watch?v=7lG-1VY99bs
tags: [word-embeddings, vector-spaces, tokenization, language-models, recurrent-neural-networks, next-word-prediction, encoder-decoder, transformers]
timestamp: 2026-08-14T00:00:00Z
---

# Chapter 22.1 - Transformers & Foundation Models: Vector Spaces for Word Embeddings

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=7lG-1VY99bs)

## TL;DR
This is the opening lecture of the transformers and foundation models chapter, and it deliberately stops short of transformers themselves: before you can build an attention mechanism you need language expressed as numbers. The lecture develops the idea of embedding words (and, in the modern setting, tokens) into a high-dimensional vector space where semantically similar items — great/awesome/amazing, or cat/dog/camel — sit near each other, while noting that meaning is context-dependent ("machine learning is great" versus "great, I just failed an exam"), so embeddings must be learned with surrounding context [02:12]. It then frames language generation as a conditional-probability problem — predict `p(w_{j+1} | w_j, w_{j-1}, …, w_{j-n+1})` — and shows how a neural model `F_θ` trained on a large corpus of writing supplies that distribution [05:28]. The concrete architecture presented is the recurrent neural net: an encoder maps input words into a latent state `h_t` updated from `x_t` and `h_{t-1}` through weight matrices, biases, and an activation function, and a decoder maps `h_t` back out to the next word, which can be fed back in to roll out whole sentences [11:58]. The lecture closes by naming the RNN's fatal limitation — a finite look-back window that forgets what was said two paragraphs ago — which is exactly the gap the transformer's effectively infinite context is introduced to fill [14:43].

## Key Takeaways
- Words must be turned into vectors before any machine learning can operate on language; the embedding space is really just a learned coordinate system for a vocabulary [03:26].
- Semantically similar words cluster: great/awesome/amazing occupy one region, cat/dog/camel another, bad/awful/terrible a third — and the space is high-dimensional, not the three dimensions used for illustration [04:10].
- Context can invert meaning. "Machine learning is great" and "great, I just failed an exam" use the same token with opposite sentiment, so models must be trained with surrounding words in mind [02:12].
- Early embedding methods named include word2vec, GloVe, and BERT; modern practice embeds **tokens** rather than whole words, chopping sentences into sub-word pieces [04:41].
- Next-word generation is posed as a conditional probability `p(w_{j+1} | w_j, …, w_{j-n+1})`; because several words may have comparable probability, sampling makes each rollout slightly different [06:14].
- Modifiers move a word's position in embedding space — "awesome car" places awesome somewhere different than awesome alone [04:17].
- The universal architecture is encode → latent space → decode, with the decoded word fed back as input to produce a rollout of sentences, paragraphs, or pages [07:57].
- An RNN's recurrence is `h_t = σ(W x_t + W' h_{t-1} + b)` with a separate weighted decoding step to the output, and the same `F_θ` is shared across every step of the sequence [12:38].
- RNNs, LSTMs, and GRUs all have a finite receding look-back (perhaps 40–100 words), so information stated two paragraphs earlier is unreachable — the motivation for attention [14:28].

## Detailed Notes

### Framing the Chapter [00:07-00:47]
The chapter opens the treatment of transformers, foundation models, and attention mechanisms, described as the machinery driving the capabilities of large language models [00:12]. Three questions organize the material: how these models are built, how they are trained, and what they might accomplish in science and engineering [00:29]. This first lecture is confined to the prerequisite: putting words and language into a vector embedding, "the mathematical framework that we need to manipulate to train models" [00:44].

### Words as Vectors and the Problem of Context [00:50-03:11]
The developmental goal has been to turn language into vectors so that sequences — sentences — can be analyzed and forecast, letting a machine start a sentence and fill in what comes next [01:07]. The motivating pair is "machine learning is great" and "machine learning is awesome": alternative phrasings of the same thing, so in a good embedding space the two constructions should land close together [01:43]. But a single word's meaning can shift completely. "Great, I just failed an exam" uses the same word to mean the opposite [02:12], which forces the conclusion that language models must be trained with context — which other words surround this one — in mind [02:32]. Without that, the model cannot generate sequences that use words correctly [02:52].

### Embedding Methods and the Geometry of the Space [03:11-04:41]
Several early methods for embedding language in vector spaces are named — word2vec, GloVe, BERT — all producing what amounts to a coordinate system for words [03:26]. A qualitative picture is drawn: each word is a vector out from the origin, with "great" being, say, the jth word of the vocabulary [03:42]. Nearby lie awesome and amazing; elsewhere camel, cat, and dog cluster as four-legged animals [03:58]; elsewhere again bad, awful, and terrible sit as the semantic opposite of the first group [04:02]. The illustration is three-dimensional only for drawing purposes — the actual embedding space is very high-dimensional [04:10]. Modifiers relocate words within it: "an awesome car" pushes awesome to a different place than awesome standing alone [04:17]. The modern refinement is tokenization: sentences are chopped into tokens, and it is tokens rather than whole words that are embedded and operated on [04:41].

### Next-Word Prediction as Conditional Probability [05:06-06:23]
Writing `w_j` for the jth word, the modeling target is the conditional probability of the next word given the preceding sequence: `p(w_{j+1} | w_j, w_{j-1}, …)`, conditioned on the last n words heard [05:28]. Many words may carry roughly equal probability — great and awesome after "machine learning is" being the running example — so selection is stochastic: a random number generator picks among the high-probability candidates [06:07]. A consequence is that running the same sequence model twice can yield slightly different sentences, because generation is probability-driven [06:14].

### The Model F_θ and the Encode–Decode Skeleton [06:23-08:19]
A neural network supplies the probability. The model is written `F_θ`, with θ the trainable parameters; the input is the set of words up to the current one and the target output is the next word [06:46]. The same skeleton covers classic language models, LSTMs, GRUs, and recurrent nets, and it also lays out the structure used by transformers, because "all the magic's going to happen in the encoding and decoding space" [07:25]. The pipeline is: input → encode into a latent-space representation → decode back to language [07:29]. Once decoded, the chosen next word is fed back into the decoder to pick the word after that, and the loop generates a rollout — entire sentences, paragraphs, or pages built by repeatedly taking the highest-probability continuation [07:57].

### Recurrent Neural Nets and a Worked Rollout [08:19-10:55]
Rather than starting with transformers, the lecture starts with the more classic recurrent neural net: an `F_θ` that takes in a fixed-size sequence of n words [08:35]. The defining difference from what comes later is that the older approach — RNNs, LSTMs, GRUs — fixes a finite look-back n in advance, while transformers have effectively an infinite look-back, able to range over the entire body of human knowledge for their probability distributions using a very different, attention-based architecture [09:08]. With n = 3, the input "hello, how, are" yields the highest-probability continuation "you" [09:48]. The reason is purely statistical: the model was trained on a corpus of written documents, in which "hello, how are cat" is a near-never event and "hello, how are you" is very common [10:02]. Rolling out further, "hello, how are you" invites "I am fine, how about you", a high-probability continuation — even though "I am terrible" is grammatical, people rarely write it [10:39].

### The RNN Equations and Training [10:55-13:55]
The generic object is a sequence model: given a sequence of vectors (words embedded in a vector space), train θ to make a high-probability prediction of the next element [11:11]. In the RNN diagram the inputs are words as vectors, the model builds a latent representation `H` that learns how to move forward in latent space, and crucially the latent model `F_θ` is the *same* across all steps — one shared set of weights produces outputs y₁, y₂, y₃ [11:48]. Formally, predict `h_t` from the current input `x_t` and the previous latent state `h_{t-1}`, combined through weight matrices and a bias and passed through an activation function [12:38]. A separate decoding step weights the latent variable, adds a bias, and maps out to the next word in the sequence [13:14]. Training means learning the weights of all these encoding and decoding matrices, plus biases, given a large corpus of writing — books and written documents, as much data as can be ingested — to refine the weights for next-word prediction [13:40].

### The Finite Memory Limitation and What Comes Next [13:55-15:45]
RNNs have a finite look-back, and the design intent is a receding memory: not looking back to infinity, but perhaps 40, 50, or 100 words, on the presumption that the recent window carries the relevant context [14:08]. The failure case is concrete: if a dog was described two paragraphs ago, that description lies beyond the look-back and the model has effectively forgotten it [14:36]. This is precisely where the transformer enters, its much longer memory retaining that information [14:43]. The closing observation is a reminder about what the machinery actually is — the computer only adds, subtracts, multiplies, and divides, so underneath the apparent intelligence "is just matrix multiplications" [15:24], and the next step is to generalize the recurrent sequence model into the transformer and attention-mechanism architecture [15:34].
