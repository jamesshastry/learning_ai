---
type: Lecture Notes
title: "Building Blocks: Retrieval-Augmented Generation (RAG)"
course: CS 329Z Engineering AI Agents
university: Stanford
lecture_id: "03"
video: https://youtube.com/watch?v=psLc-46GqY0
slide_url: https://web.stanford.edu/class/cs329z/slides/lecture03.pdf
tags: [rag, retrieval, chunking, indexing, vector-search, bm25, dense-retrieval, agentic-rag, failure-modes]
timestamp: 2026-09-30T00:00:00Z
---

# Building Blocks: Retrieval-Augmented Generation (RAG)

**Course:** CS 329Z Engineering AI Agents
**Video:** [YouTube](https://youtube.com/watch?v=psLc-46GqY0)
**Slides:** [PDF](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf)

## TL;DR
Diyi Yang walks through the full RAG stack: why retrieval beats memorization, the original retriever + generator formulation (Lewis et al.), and then each component in turn. The components are indexing (chunking, contextual retrieval, late chunking, RAPTOR, GraphRAG, HNSW), retrieval (BM25, DPR, hybrid fusion, cross-encoders, ColBERT) and the metrics used to score them. She then makes retrieval an agent action (Self-RAG, CRAG, Search-R1) and closes with a taxonomy of failure modes. Course-project guidance opens the lecture, and the lecture feeds Homework 1.

## Key Takeaways
- **Update the index, not the weights.** RAG supplies evidence just in time, so facts change by editing the index. It is also checkable: the model can cite the passages it used, and the office-hours example differs from a plain LLM answer in evidence, not fluency.
- **Division of labor: retriever narrows, reader reads.** The classic retriever-reader split cuts millions of documents to K (10 to 100) passages, and a fine-grained reader works only on those. The same idea carries over to prompting modern LLMs, because retrieved text is just extra context.
- **The retrieval unit decides what can be found.** Chunks of 100-500 tokens with 10-20% overlap are the baseline. Contextual retrieval (an LLM-written 50-100 token blurb prepended to each chunk) cut Failed@20 from 5.7 to 3.7. Late chunking, RAPTOR trees and GraphRAG communities add document-level or cross-document context at higher cost.
- **Sparse and dense retrieval fail differently, so fuse them.** BM25 (1990s, no training) wins on exact terms and misses paraphrase. DPR wins on semantics and misses rare literals such as IDs and error codes. Hybrid search merges the ranked lists, for example with reciprocal rank fusion.
- **Pre-computation is the main design axis.** Bi-encoders and ColBERT can precompute document representations offline. Cross-encoders cannot, so they are used only to rerank a shortlist. Slide latencies: BM25 62 ms, ColBERT 458 ms, cross-encoder about 10,700 ms per 1k passages.
- **Agentic RAG makes retrieval a decision.** The agent decides whether to retrieve, what to query, and when the result is good enough. Self-RAG trains this into the generator, CRAG adds a lightweight evaluator, and Search-R1 learns the search policy with outcome-reward RL.
- **RAG fails in three places.** The retrieval side (recall ceiling, stale index, permission leaks), the reader side (lost in the middle, distraction, evidence conflict) and the loop side (compounding error, no stopping rule, prompt injection).

## Detailed Notes

### Course Project Guidance [00:06–05:50]
- The project goal is to design, build and evaluate an agentic system. Topics span retrieval, tool use, memory, multi-agent systems, optimization, data for agents, evaluation and safety.
- **Rigor requirement:** "a demo that works once will not score highly." Define the task, data source and success criteria early. Grade with code graders, LLM-as-judge, rubrics, human ratings, or a mix. Report many tasks, baselines and where and why the agent fails.
- Example research topics: cost/latency/safety evaluation, adapting to new tools and UIs, prompt-injection robustness, why agents misuse tools, human-agent teaming, reward hacking. Example ideas: a syllabus-to-calendar agent, a course-schedule optimizer, a paper-discovery agent, a campus-event recommender, a codebase-specialized coding agent.
- Advice: check data, framework, compute and evaluation availability up front. Get your data first. Ask a clear research question. "Results should teach us something." Start early and use office hours.

### Why Retrieval [05:59–09:40]
- Learning objective: know how the pipeline is built, where it breaks, what to index, and how to search it.
- **Office-hours example.** Asked which office hour is least crowded, an LLM alone guesses ("Wednesday afternoon, midweek is usually quietest"). Given the queue log (Tue 4pm: 14 waiting on average, Thu 9am: 3), it answers "Thursday 9am, about 3 students ahead of you." Both are fluent. Only the second is grounded and verifiable.
- Design principle: don't make the model memorize everything. Provide relevant content at the moment of need.
  - **Dynamic:** when facts change, update the index rather than the weights.
  - **Interpretable:** the model can point to its sources (citations), so humans can verify.

### From Retriever-Reader to RAG [09:44–20:10]
- **Open-domain QA (DrQA, Chen et al. 2017).** A document retriever runs over Wikipedia and fetches a handful of articles. A document reader then extracts the answer span (the slide example is Warsaw's Polish speakers in 1933, answer 833,500).
- **Formalization.** Given documents D1..DN and question Q, the retriever returns top-K passages (K around 10 to 100) and the reader maps (Q, passages) to an answer A. Originally the retriever was fixed TF-IDF. The reader was a neural reading-comprehension model trained on SQuAD, and today a zero-shot LLM can play that role.
- **RAG (Lewis et al.).** A query x goes through a query encoder q(x). Maximum Inner Product Search (MIPS) over a document index returns top-K passages (the non-parametric part). A generator p_theta then writes the answer, marginalizing over passages: p(y|x) ≈ sum over z in top-K of p(z|x) p(y|x,z).
- **Training is end-to-end:** gradients flow into the generator and the query encoder. The document index and document encoder stay frozen because the index is huge. The loss is negative marginal log-likelihood of the gold answer.
- **Two variants:** RAG-Sequence picks one passage and generates the entire answer with it. RAG-Token re-weights passages at every output token.
- **Instantiation:** DPR with two BERT encoders, p(z|x) ∝ exp(d(z)ᵀ q(x)), and BART as generator with x and z concatenated. Passage vectors are computed offline, and at query time only the question is encoded. There is no special architecture for retrieval, which is why RAG transfers to modern LLMs via a prompt.
- **Results:** large exact-match gains over earlier systems on Natural Questions, TriviaQA, WebQuestions and CuratedTrec. Human raters judged RAG more factual and more specific on Jeopardy-style question generation. Instructor's note: modern models score far higher on these sets.
- **Evolution (Gao et al. 2024):** naive RAG (index, retrieve, generate), then advanced RAG (pre-retrieval query routing/expansion, post-retrieval rerank/summarize/fuse), then modular RAG (search, routing, rewrite, rerank, memory, fusion composed into patterns such as retrieve-then-read or iterative retrieval).

### Q&A: Frontier Models, Cost, BERT [20:18–23:30]
- Speed and memory matter, and this recurs through the lecture. Pre-computable encoders are cheap, while joint encoders such as BERT cross-attention cannot be precomputed.
- RAG still applies to frontier models. Private data (e.g. a financial firm's internal database) is not in any model's weights. General web search is built into many chat products since GPT-4.
- BERT is "very historical." Modern encoders come later in the lecture.

### Embeddings and Chunking [23:33–29:20]
- **Embedding families:** static word vectors (word2vec, GloVe), contextual token embeddings (BERT, RoBERTa), passage encoders (Sentence-BERT, DPR, E5), multimodal (CLIP, shared text-image space) and graph encoders (node2vec, GNNs). Retrieval needs a fixed-size vector per unit plus a similarity metric, and cosine or inner product works well.
- **Fixed-size chunking:** 100-500 tokens. Too small means no context. Too large means one vector averages many topics. **Overlap** of 10-20% preserves boundary information.
- **Semantic chunking** splits on sentences, paragraphs or headings. **Context-enriched chunking** carries metadata or a summary per chunk. **AI-driven dynamic chunking** has an LLM detect natural break points.
- **Worked example:** a course grading blurb ("project milestone due Week 6, Thursday 11:59pm; late days may not apply") split three ways. Fixed-size cuts mid-sentence, overlap repeats boundary text, and heading-based splitting keeps the whole grading block together.

### Contextual Retrieval and Late Chunking [29:27–36:30]
- **Problem.** Query: "revenue growth for ACME Corp in Q2 2023?" The best chunk says only "the company's revenue grew by 3% over the previous quarter." The company and quarter are missing, so neither embedding nor keyword search can match it.
- **Contextual Retrieval (Anthropic).** For each chunk, prompt an LLM with the whole document plus the chunk ("give a short succinct context to situate this chunk within the overall document...") and prepend the 50-100 token answer to the chunk. Index the contextualized chunk twice: embeddings for semantic match and BM25 for exact numbers and terms, then merge. The cost is one LLM call per chunk at index time.
- **Result:** top-20 failed-retrieval rate falls from 5.7 to 3.7 (embeddings), and from 5 to 2.9 with the hybrid (embeddings + BM25) setup. The LLM must be capable but need not be frontier-class. Small models are typical, and you choose from a Pareto analysis of quality, cost and speed.
- **Late chunking (Günther et al. 2024).** Embed the whole document with a long-context encoder first, then mean-pool the token vectors inside each chunk's span. There is no LLM call and no extra tokens, because document context is carried in the vector. The gain is largest when chunks are small, since large chunks already contain most of the context.

### Hierarchical and Graph Indexing [36:32–45:04]
- **RAPTOR (Stanford, Sarthi et al.).** Single chunks can't answer questions whose evidence is spread across a document. Build a tree bottom-up: embed chunks, cluster, LLM-summarize each cluster, embed the summaries, and repeat to a root. At query time retrieve across all levels: detail questions hit leaves, thematic questions hit summary nodes. In the Cinderella example ("central theme?", "how did she find a happy ending?"), DPR returns only leaves while RAPTOR selects higher-level nodes.
- **GraphRAG (Edge et al. 2024).** At index time an LLM extracts entities and relations, builds a knowledge graph and runs community detection. At query time each community summary answers the question partially, and the partial answers are merged into a global answer. Suited to questions that synthesize many documents (e.g. how the public perceives a topic). It extends to molecules, social and citation networks. Variants are surveyed by Han et al. 2025.
- **Q&A:** harder indexes answer higher-level questions rather than exact matches, but they cost more. Large-scale production QA systems therefore still favor simple, fast chunking, which covers most queries. Community selection at query time is a design choice, for example a relevance score over community summaries and aggregation across several. **Compounding error** (a bad first retrieval cannot be recovered) is a real limit of RAG, and agentic RAG adds self-critique to mitigate it.

### Vector Search and HNSW [45:06–48:40]
- **Exact search** is brute force, O(N·d) per query, which is too slow at millions of vectors. **Approximate nearest neighbor (ANN)** trades a little recall for large speedups.
  - **IVF:** cluster the index and probe only the nearest clusters.
  - **Product quantization:** compress each vector into a short code.
  - **HNSW:** a multi-layer proximity graph. All vectors are in layer 0 and each higher layer is a thinner sample. Search starts at the top, greedily hops toward the query and drops a layer when stuck, for roughly log N hops.
- **Construction:** insert one vector at a time and pick its top layer at random, so most stay at layer 0. At each layer link M nearest neighbors plus a heuristic cross-cluster link so the greedy walk doesn't get trapped.

### BM25, DPR and Retrieval Metrics [48:45–01:02:10]
- **BM25** (1990s, still the baseline in every retriever paper) scores a document as sum over query terms of IDF(q_i) times a saturating, length-normalized term frequency. IDF = ln((N - n + 0.5)/(n + 0.5)) goes negative for terms in more than half the documents. The parameter k1 sets TF saturation: small k1 (about 0.5) is nearly binary, large k1 (about 5) rewards repeats longer. No training and hard to beat on exact terms.
- **DPR (Karpukhin et al. 2020).** Two separate BERTs encode passages (offline, stored in the index) and queries (online). Score is the dot product and results come from top-K. The quiz was which side is expensive: passage encoding is done once offline, and only the query is encoded online.
- **Training:** contrastive loss, the negative log-softmax of the positive passage against negatives. Negatives are **in-batch** passages plus **BM25 hard negatives** (match the question words but lack the answer), which push the model beyond word overlap.
- **Findings:** DPR beats BM25 on 4 of 5 datasets (top-20/top-100 accuracy). About 1,000 annotated QA pairs suffice to beat BM25, and with no extra pretraining it beats ORQA and REALM. A combined BM25+DPR system is best.
- **Metrics:** Hit@k (any relevant passage in top k), Failed@k (1 - Hit@k, used in contextual retrieval), nDCG@k (relevance discounted by log2(rank+1), normalized by the ideal ranking), MRR (mean of 1/rank of the first relevant hit) and Recall@k (fraction of all relevant passages found in top k).
- **Hybrid search and RRF.** BM25 misses paraphrase and dense retrieval misses rare literals (error codes, product IDs), so run both and fuse. Reciprocal rank fusion merges positions rather than raw scores: RRF(d) = sum over retrievers of 1/(k + rank_r(d)), with k = 60 on the slide. It needs no per-corpus tuning and works with any number of retrievers.

### Encoders: Bi-, Cross- and Late Interaction [01:02:23–01:08:20]
- **Bi-encoder:** query and passage encoded separately and compared by inner product. It is fast and can be precomputed.
- **Cross-encoder (reranking):** concatenate query and passage so full attention runs across both. Accurate on a shortlist but nothing is precomputable, so it cannot scan a corpus.
- **Late interaction (ColBERT, Khattab and Zaharia 2020):** keep one vector per token and encode query and document independently, so document vectors are offline. Interact only at scoring time with **MaxSim**: for each query token take the max similarity over document tokens, then sum. A classroom exercise compared four layouts (separate encoders, an interaction matrix, concatenation, and late interaction), with the cost ordering concatenation > matrix > late interaction > bi-encoder.
- **Comparison table (slide):** BM25 62 ms (wins on exact IDs and error codes, breaks on paraphrase). DPR tens of ms (semantic match, breaks on rare literals and needs labeled pairs). ColBERT 458 ms end-to-end (token-level evidence, but the index is per token). Cross-encoder about 10,700 ms per 1k passages (accuracy on a shortlist). Latencies come from different papers and hardware.

### Agentic RAG [01:08:22–01:14:24]
- Everything so far cannot decide whether to retrieve, what to ask, or when to stop. Make retrieval an action with three decisions: retrieve or answer directly, what query to issue, and whether the result is good enough.
- **Self-RAG (Asai et al. 2024).** One model learns to retrieve, critique and generate using special reflection tokens. It emits a retrieval token on demand, generates a segment per retrieved passage in parallel, critiques each (relevant? supported?), then ranks and keeps the best. Decisions 1 and 3 are trained into the generator, at the cost of a training pipeline with critique-labeled data.
- **CRAG (Yan et al. 2024).** Leave the generator alone and put a lightweight evaluator between retriever and generator. It scores retrieved documents, and the confidence maps to an action: correct (keep and refine), incorrect (discard, rewrite the query, search the web) or ambiguous (do both). It is plug-and-play for any RAG stack and covers decision 3.
- **Search-R1 (Jin et al. 2025).** Learn the search loop with RL instead of hand-designing it. A trajectory alternates think, search, read, think again. The "who is older" example searched three times and refined its query each time. Training is standard PPO/GRPO plus a search engine: the policy emits queries during rollout, results re-enter the context as information tokens, and the reward is outcome-only (final answer correct). It outperforms R1, SFT and plain RAG baselines. This is the workflow-versus-agent distinction in practice.

### Failure Modes [01:14:40–01:16:20]
- **Retrieval-side:** recall ceiling (missing evidence caps the agent), stale index or embeddings, and permission leaks (using content the user may not access).
- **Reader-side:** lost in the middle and position bias, distraction by similar-but-irrelevant content, and conflicting evidence from different sources.
- **Loop-side:** compounding errors (early mistakes steer later decisions), no clear stopping rule, and prompt injection, where retrieved text steers the agent. The instructor notes later lectures return to these.

## Notable Quotes
- "The difference here is not about the fluency... The difference is actually about the evidence." [07:32]
- "When the facts change, you update the index, not the weights." [08:21]
- "The retriever basically narrowed down millions of articles into a few. And then the reader does the very fine-grained processing on those few candidates." [09:27]
- "[BM25] is from 1990s, and it's still the baseline that every retriever paper reports today." [49:31]
- "What if we could actually make retrieval an action that the agent takes." [01:08:57]

## Concepts Introduced
- [[RAG]] — retrieve relevant passages, condition the generator on them, update the index instead of the weights
- [[Chunking]] — splitting documents into retrieval units (fixed-size, overlap, semantic, context-enriched, AI-driven)
- [[Contextual Retrieval]] — LLM-written context prepended to each chunk, indexed with embeddings and BM25
- [[Late Chunking]] — embed the whole document first, then pool token vectors per chunk
- [[RAPTOR]] — recursive cluster-and-summarize tree index retrieved across levels
- [[Graph RAG]] — LLM-built knowledge graph with community summaries for global questions
- [[HNSW]] — layered proximity-graph ANN index with roughly logarithmic search
- [[BM25]] — sparse lexical scoring with IDF and saturating, length-normalized TF
- [[Dense Passage Retrieval]] — two-BERT bi-encoder retriever trained contrastively with hard negatives
- [[Hybrid Retrieval]] — fuse sparse and dense rankings, e.g. by reciprocal rank fusion
- [[Reciprocal Rank Fusion]] — merge ranked lists by summing 1/(k + rank)
- [[Retrieval Evaluation Metrics]] — Hit@k, Failed@k, nDCG@k, MRR, Recall@k
- [[Cross-Encoder Reranking]] — joint query-passage scoring of a shortlist
- [[ColBERT Late Interaction]] — per-token vectors with MaxSim scoring at query time
- [[Self-RAG]] — one model trained with reflection tokens to retrieve, critique and generate
- [[CRAG]] — lightweight retrieval evaluator that triggers keep, rewrite or web-search actions
- [[Search-R1]] — RL-trained multi-turn search policy with outcome reward
- [[Agentic RAG]] — retrieval as an agent decision inside the loop

## Connections to Other Lectures
- **Lecture 02 (LLMs for Builders):** context-window limits and long-context behavior motivate retrieving instead of stuffing.
- **Lecture 04 (Tool Use & Function Calling):** search is just another tool, and agentic RAG is tool calling with a retrieval tool.
- **Lecture 06 (Agent Design Patterns):** the workflow-versus-agent distinction shows up in hand-built retrieval loops versus Search-R1.
- **Lecture 07 (Agent Memory Architectures):** memory is largely RAG over an agent's own history.
- **Lecture 09 (Optimization):** PPO/GRPO as used for Search-R1 is covered there.
- **Lectures 13 and 15 (Evaluation, LLM-as-Judge):** retrieval metrics and grading of grounded answers.
- **Lecture 17 (Agent Safety & Guardrails):** prompt injection and permission leaks via retrieved content.
- **Other courses:** cme295 lecture 06 (AI Agents) covers the two-stage retrieve-then-rerank pipeline and contextualized chunks from a different angle.

## Open Questions
- When is the cost of contextual retrieval, RAPTOR or GraphRAG worth it versus plain chunking with hybrid search and reranking?
- How should an agent stop searching, and how can the stopping rule be evaluated?
- How can compounding retrieval errors be detected and recovered without ground truth?
- How should conflicting retrieved evidence be resolved, and how should permission boundaries be enforced at retrieval time?
- Does RL-trained search (Search-R1) generalize to private corpora and retrievers it was not trained on?
