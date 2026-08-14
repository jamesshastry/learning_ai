---
type: Talk Notes
title: "The Future of Personalized Universal Agents"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "37"
speaker: Ed Chi
speaker_org: Google DeepMind
track: plenary
session_type: talk
video: https://youtube.com/watch?v=BUG4FbF__nA
tags: [information-retrieval, recommender-systems, chain-of-thought, transformers, reasoning, agents, post-training, personalization]
timestamp: 2026-08-13T00:00:00Z
---

# The Future of Personalized Universal Agents

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Ed Chi (Google DeepMind)
**Video:** [YouTube](https://youtube.com/watch?v=BUG4FbF__nA)

## TL;DR
Ed Chi frames three decades of AI progress as three sets of three ideas, told through his own career as a self-described "slow learner" who published 200+ papers but is proud of about ten. The first two decades (roughly the 1990s to 2015) rested on indexing, vector space models, and deep neural networks — all of which, he argues, ultimately reduce to sorting and ranking, including next-token prediction. The 2015–2025 decade rested on sequential transduction (the Transformer), next-idea prediction via chain of thought, and post-training; he argues chain of thought works because it mirrors how we teach children with explanations rather than punishment, and that the field currently over-weights bottom-up RL relative to top-down instruction. Looking to 2025–2035, he shows a multimodal assistant reasoning about a friend's book taste to argue that personal assistants have moved beyond sorting and ranking, and that the agent agenda — multimodality, tool use, multi-step reasoning, self-improvement — was already visible a year earlier; his own work at Google now centers on reasoning and planning.

## Key Takeaways
- Chi organizes AI history into three eras of three ideas: 1990s–2015 gave indexing, vector space models, and deep neural networks; 2015–2025 gave sequential transduction, next-idea prediction via chain of thought, and post-training.
- He argues nearly everything in search, recommendation, and even LLMs reduces to **sorting**: "next token prediction is nothing but sorting to the next most likely word."
- Personal confession of the talk: in 1992 his PhD advisor John Riedl proposed applying vector space models to user-item matrices instead of document-term matrices — the birth of recommender systems — and Chi told him it was a dumb idea.
- Hardware framing: the 1992 Cray Y-MP supercomputer he used had 2.6 GFLOPS; his phone has 1,690 GFLOPS (~1,000x), and a single V8 TPU chip is 4.7x the Cray Y-MP again.
- "Sequential transduction" from the Transformer abstract is demystified as energy-wave conversion — microphone, speaker, and the human ear are all transducers; the Transformer married transduction to neural networks grounded in a cognitive account of communication.
- Chain of thought came from a question he and Danny Zhou asked at Google Brain: can we teach machines the way we teach children? Rather than only penalizing wrong answers, give the model an *explanation* — top-down processing.
- He argues the industry currently has "way too much bottom-up processing, particularly using RL," and should lean more on top-down explanation-driven teaching.
- Distillation between models is possible only because of chain-of-thought reasoning traces; the move from next-token prediction to **next-idea prediction** is what launched the reasoning field.
- Naming regret: he wishes the field had called them **large reasoning models** rather than large language models, since reasoning is what actually matters.
- A demo video of a multimodal assistant inferring a friend's book taste and recommending *Half of a Yellow Sun* is offered as proof that personal assistance is "not just sorting and ranking anymore."

## Detailed Notes

### 00:02 — Impostor syndrome and the search for ideas that matter
Chi opens with a joke about an audience member who made money in the stock market from last year's talk, then makes a confession: he is a slow learner with persistent impostor syndrome. As a scientist, what he cared about was never the next paper but the next big idea — and of 200+ published papers, he is proud of roughly ten. The talk is structured as a retrospective on which ideas actually mattered, drawn from his background in information retrieval.

### 01:20 — Three ideas from the first two decades: indexing, vector space models, deep learning
He nominates the library as humanity's first great invention, built on **indexing** — the 1990s idea realized at scale via MapReduce-built search engines. The second idea is **vector space models**, exemplified by word2vec winning a ten-year test-of-time award, using neural networks to compute relationships between words and thereby capture semantics. The third, from roughly 2010–2015, is deep neural networks, which Google exploited heavily and which forms the bridge to the present era.

### 02:14 — The mistake: telling John Riedl recommender systems were a dumb idea
In 1992 his PhD advisor John Riedl asked what would happen if vector space models were applied to user-item matrices rather than document-term matrices. That question was the birth of recommender systems, and Chi told him it was a dumb idea. His broader point: with sufficient compute, the thing we got dramatically better at was **sorting**. Search, recommendation, and next-token prediction are all ranking problems — "everything has been about sorting."

### 03:19 — Compute: from a 2.6 GFLOPS Cray to a phone with 1,690 GFLOPS
The 1992 supercomputer he worked on delivered 2.6 gigaflops. His current phone delivers 1,690 gigaflops — nearly a thousand times more — and every application in everyone's pocket runs on that. "We're all walking around with like a thousand supercomputers in our pocket." The entire internet ecosystem, he notes, is still fundamentally built on sorting, ranking, search, and recommendation.

### 04:20 — Unpacking "sequential transduction" from the Transformer abstract
Chi polls the room on the Transformer architecture figure — everyone has seen it, far fewer have read the paper. He quotes the abstract's opening line about "dominant sequence transduction models... based upon complex recurrent neural networks that include an encoder and decoder," admits he had no idea what it meant on first reading, and notes at least half the audience still doesn't. He then explains: **transduction** is the transformation of one energy wave into another. His microphone converts sound to electrical wave; the hall's speakers convert it back; the ear's vibrating membrane connected to neurons transduces sound into information in the brain. Communication itself is transduction.

### 06:02 — Transduction plus neural networks, and convergence
The first big idea of the 2015–2025 decade was marrying sequential transduction to neural networks — grounded not in abstraction but in a cognitive understanding of how the brain communicates. The resulting universal computational model achieves **convergence**: it ingests multimodal data and handles many languages simultaneously in one model.

### 06:49 — Chain of thought: teaching machines the way we teach children
The second big idea grew from a question Chi and Danny Zhou asked at Google Brain: can we teach machines the way we teach our children? The dominant training approach was wrong in one respect — when a child gets something wrong, you don't just hit them, yet that was effectively how models were trained. Their alternative was to give the model an explanation of why it was wrong and a recipe to follow: **chain of thought**, i.e. top-down processing. Chi argues the industry now has far too much bottom-up processing, particularly RL, and should shift toward explanation-driven top-down teaching.

### 08:00 — Next-idea prediction, distillation, and "large reasoning models"
Distilling one model into another is possible only because of chain-of-thought reasoning traces. The shift from next-token prediction (enabled by sequential transduction) to **next-idea prediction** (enabled by chain of thought) is what started the reasoning field. In retrospect, Chi says, we should have called these systems large reasoning models rather than large language models, since reasoning ability is what we actually care about. The third idea of the decade is post-training, which he defers to other summit speakers.

### 08:58 — 2025–2035: TPUs, a multimodal assistant demo, and the agent agenda
Turning to the next decade, Chi notes a single V8 TPU chip now delivers 4.7x the computation of the Cray Y-MP from the start of the talk. He plays a video of a multimodal assistant that, shown a friend's bookshelf, characterizes her taste as history, biography, and political/social commentary, then recommends *Half of a Yellow Sun* for its exploration of complex social and political issues in a historical setting. "That is not just sorting and ranking anymore, is it?" He points out he showed the agents slide at this same venue a year ago before agents became the universal topic — the ideas were already there. Self-improvement (referencing Richard's earlier talk), multimodality, tool use, and multi-step complex reasoning are the live threads; his own work at Google now focuses on reasoning and planning, "because that is where the future is."

## Notable Quotes
- "Even though I published more than 200 papers, there's only probably 10 that I feel like I'm even proud of."
- "If you think about the fact that next token prediction is nothing but sorting to the next most likely word you're going to say or to communicate, everything has been about sorting."
- "When you teach your kids, I hope every time they get it wrong, you don't just hit them. But that was the way that we were teaching our machines."
- "In retrospect, I wish we had not called it large language models, rather we should have been calling them large reasoning models because what we really care about is their ability to reason."

## Concepts Introduced
- [[Sequential Transduction]] — Transforming one signal/energy wave into another; the Transformer's framing of sequence modeling, grounded in how microphones, speakers, and the human ear work.
- [[Chain of Thought]] — Teaching a model by giving it explanations and problem-solving recipes rather than only penalizing wrong answers; the basis of reasoning traces.
- [[Next-Idea Prediction]] — The shift beyond next-token prediction to predicting the next reasoning step, which Chi credits with starting the reasoning field.
- [[Top-Down Processing]] — Explanation-driven instruction of models, contrasted with bottom-up RL-heavy training that Chi says the industry over-uses.
- [[Vector Space Models]] — Representing documents, words, or user-item interactions as vectors so semantic relationships can be computed; the seed of both word2vec and recommender systems.
- [[Large Reasoning Models]] — Chi's preferred name for LLMs, emphasizing that reasoning ability, not language, is the property that matters.
- [[Personalized Universal Agents]] — Multimodal assistants that infer taste and intent and act, going beyond the sorting-and-ranking paradigm of search and recommendation.
