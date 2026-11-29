---
type: Lecture Notes
title: "AI Agents"
course: CME295 Transformers & Large Language Models
university: Stanford
lecture_id: "06"
video: https://youtube.com/watch?v=nU2a2lm6vDE
tags: [ai-agents, rag, retrieval, reranking, tool-calling, mcp, prompt-caching, react, context-compaction, coding-agents]
timestamp: 2026-11-29T00:00:00Z
---

# AI Agents

**Course:** Transformers & Large Language Models
**Video:** [YouTube](https://youtube.com/watch?v=nU2a2lm6vDE)

## TL;DR
The lecture explains how a plain LLM becomes an agent. It starts from two limitations: knowledge stops at the training cutoff, and the model can only answer, not act. Afshine covers the first with Retrieval-Augmented Generation: chunking and embedding a knowledge base, cheap bi-encoder plus BM25 hybrid candidate retrieval to maximize recall, cross-encoder reranking for precision, and evaluation with NDCG@k, reciprocal rank, precision@k and recall@k. He also notes that coding agents mostly use exact-match grep instead. Shervine covers the second with tool calling (the three-step predict → execute → verbalize loop), tool design, tool selection/routing, MCP, and prompt-caching-aware prompt layout. He then builds up to the harness: the ReAct observe–plan–act loop, A2A, context compaction strategies, short- and long-term memory, and coding-agent specifics (auto-approval, AGENTS.md, skills, Pi, computer use, subagents, agent swarms).

## Key Takeaways
- **Don't stuff everything into the context. Retrieve what's relevant.** Even a ~1M-token window has three costs. It's finite, quality drops with longer inputs (needle-in-a-haystack shows facts near the top of long documents get lost), and every input token is billed. RAG adds only the chunks relevant to the query.
- **Retrieval is two stages: recall first, then precision.** Stage 1 uses precomputed chunk embeddings (bi-encoder + approximate nearest neighbor) mixed with BM25 keyword scores to pull about 100 candidates out of millions. Stage 2 runs a more expensive cross-encoder over each (query, chunk) pair, so query and chunk tokens can attend to each other, and keeps the top-k.
- **Semantic similarity and keyword match fail in different ways, so hybrid ranking wins.** "Where is Cuddly?" pulls in "Huggy likes to work downstairs" by meaning, and BM25 pulls in "he was in a cuddly mood" by keyword. Combining the two rankings usually beats either one alone.
- **For code, exact match beats semantic search.** Coding agents largely skip classic RAG. They guess variations of identifiers and run grep, which is fast, precise, and feeds the reasoning step well.
- **A tool call is predict → execute → read back.** The LLM sees only the tool's name, docstring, and typed inputs and outputs, never the implementation. Structured, interpretable I/O (typed arguments, enums, result classes) is what makes a tool usable. Tool-specific SFT has mostly been replaced by general coding ability plus good descriptions, and those descriptions can be tuned automatically against labeled (query, expected) pairs.
- **More tools is not better.** Overlapping tools cause conflicts, which are sometimes harmless and sometimes change what the query means. Tool definitions also bloat the context and feed context rot. A lightweight router picks a subset of tools based on conversation history, memory, user profile, and user activation settings.
- **Put the fixed part of the prompt first.** System instructions and tool definitions should go before the user context (time, location) and the user prompt, so the prefix KV cache gets reused. Cached input costs about 10x less, and providers now sell 5-minute or 1-hour cache lifetimes.
- **A harness is everything except the model.** That covers tools, action ordering, compaction, memory, and prompting. Model and harness go together like an engine and a car. ReAct (observe → plan → act → observe, looped) is the core of coding agents, plus an execution environment, auto-approval by a lighter safety model, AGENTS.md rules, and skills.

## Detailed Notes

### Motivation: From Autocomplete to Coding Agents; Two LLM Limitations [00:05–05:13]
- Coding tools went from prompting ChatGPT (end of 2022), to IDE autocomplete built on next-token prediction (2024), to delegating whole tasks, to today's agents that write code, write and run tests, and deploy end to end. The lecture covers what changed in between.
- **Limitation 1: frozen knowledge.** Pretraining gives a model language, code, *and* facts, but only up to the **knowledge cutoff** shown on model cards (the example model's cutoff is April 30, 2026). The model can't know about your private code base or this week's midterm election results.
- **Limitation 2: no actions.** A model that only responds can't, for example, "order a 17-inch teddy bear."

### Why Not Put Everything in the Prompt? [05:13–09:13]
- **Context size:** about 1M tokens for the example model. That's a lot, but nowhere near everything that has happened since training ended.
- **Quality falls with length.** In the needle-in-a-haystack test, input length goes on the x-axis and the needle's position (depth) on the y-axis. Retrieval is near perfect on short inputs. On long inputs, facts placed near the *top* of the document are often missed.
- **Cost:** billing is per input token. Retrieved tokens count too, and so do hidden reasoning tokens, which is a second hidden cost. So retrieval should be lean.
- Conclusion: include only what's relevant to the task. That's **RAG**: **R**etrieve relevant documents by comparing the query with the knowledge base, **A**ugment the prompt with them (usually marked off with special tags), and **G**enerate the answer.

### Building the Knowledge Base: Chunking and Embedding [12:01–15:32]
- Exact word matching isn't enough, because natural language can say the same thing in different words.
- Pipeline: collect documents → split into **chunks** → embed each chunk as a vector.
- Hyperparameters and rules of thumb:
  - **Embedding size:** usually in the thousands. Go bigger for nuanced or hard documents.
  - **Chunk size:** usually hundreds of tokens, small enough to keep the prompt lean.
  - **Overlap:** usually about 10%. Information cut at a naive boundary has a better chance of landing whole in some chunk, and a chunk that starts mid-sentence still carries what came before.

### Stage 1: Candidate Retrieval (Maximize Recall) [15:32–28:16]
- Two stages: (1) **candidate retrieval** is cheap, scans thousands to millions of chunks, and aims for **high recall** (about 100 candidates). (2) **Reranking** is more expensive and catches nuance before keeping the top-k.
- **Bi-encoder:** an encoder-only model (as in lecture 2) embeds the query and each chunk *separately*. Score = similarity(query embedding, chunk embedding). It's cheap because chunk embeddings are precomputed and stored (that's where **vector databases** come in). At inference you embed only the query and run **approximate nearest neighbor** search. The knowledge base can grow, but new chunks must be embedded with the *same* model so scores stay comparable.
- **Semantic vs. keyword example.** Query: "Where is Cuddly?" (Cuddly is a teddy bear). Docs: (1) "Huggy likes to work downstairs," (2) "Where is Paris located?", (3) "He was in a cuddly mood," (4) "Cuddly spends most days surrounded by books."
  - Semantic similarity might return (1) because cuddle and hug mean similar things, and (2) because both are "where is" questions. Neither has the answer.
  - **BM25** scores exact word overlap between query and document, so it returns (3) and (4). But keyword-only retrieval misses paraphrases.
  - **Hybrid:** fuse the semantic ranking and the BM25 ranking into one hybrid rank. In most cases it beats either alone.
- **Query/document mismatch fixes:**
  - Queries are questions and documents are statements, so using the same encoder for both can be lopsided. **Hypothetical document embeddings** have an LLM write a *fake answer document* from the query, then search with that document's embedding.
  - **Query rewriting:** split a multi-question query into sub-questions and retrieve for each.
- **Contextualized chunks:** even with overlap, a chunk may not make sense alone. Prompt an LLM with the *whole document* followed by the chunk and ask it to add context, then embed the enriched chunk. Put the whole document first in that prompt so it's a fixed prefix that hits the **prompt cache**. Example pricing: $10 per 1M input tokens vs. 10x less for cached input.

### Stage 2: Reranking with a Cross-Encoder [28:16–35:00]
- With about 100 candidates instead of millions, a costlier model is affordable.
- **Cross-encoder:** feed query and chunk *together as one sequence* (with special separator tokens) into a single encoder. Bidirectional self-attention then lets query tokens and chunk tokens interact, instead of squeezing each into one vector.
- Example: "teddy bear with the red scarf and blue socks" and "blue scarf and red socks" can get nearly the same bi-encoder embedding. Only joint attention reliably tells them apart.
- Architecture: an encoder-only Transformer, BERT-style. Take the encoded **[CLS]** embedding, project it to a relevance score in [0, 1], and train as binary classification on (query, relevant chunk) and (query, irrelevant chunk) pairs.
- Score each candidate (A, B, C, D, …) separately against the query and sort to get the final ranking.
- Reranking can't use the vector DB, because the joint score can't be precomputed.
- Prompt assembly: usually all top-k chunks go in, most relevant first. Some setups also drop chunks below a score threshold. It depends on the implementation.

### Evaluating Retrieval [35:00–41:00]
- Setup: a labeled dataset of which chunks are relevant to each query. Compare the system's top-k against the true relevant set.
- **NDCG@k (Normalized Discounted Cumulative Gain):** DCG@k = sum over i = 1..k of rel_i / log2(i + 1). The log argument is always ≥ 2, so the value stays positive. Relevant items at better ranks (smaller i) count for more. DCG isn't bounded, so divide by the DCG of the ideal ranking (IDCG@k) to get NDCG@k in [0, 1]. Closer to 1 is better.
- **Reciprocal rank:** 1 / (rank of the first relevant chunk). Higher is better.
- **Recall@k:** the fraction of *all* relevant docs that show up in the top-k.
- **Precision@k:** the fraction of the top-k that are actually relevant.
- **Coding caveat:** for code you usually want exact functions or identifiers, not semantically similar code. Coding agents therefore use **grep** (Global Regular Expression Print) to find every place a term occurs. Semantic and keyword retrieval mostly matter for natural-language problems.

### Tool Calling: The Three-Step Loop and Tool Design [44:34–57:11]
- Shervine takes over. "Find a teddy bear near me" needs **real-time data** (a static RAG index goes stale) and a **user-specific action** (a GPS check on the device).
- **Three stages:** (1) the LLM predicts which tool(s) to call and with what arguments, e.g. `my_position()` then `find_teddy_bear(location)`. (2) The system actually runs the call against a backend (no LLM involved) and waits. (3) The result goes back to the LLM, which turns it into a natural-language answer.
- Latency: GPS is near instant, and web or backend searches are usually faster than generating the answer. Tool execution is rarely the main source of latency.
- **Implementation:** providers commonly express tools as Python functions. The LLM sees only the **name, docstring, typed inputs, and output schema**. The function body is an implementation detail and is never shown. So:
  - Write good documentation, because it *is* the prompt.
  - Make inputs interpretable, e.g. a clearly named `location` argument with a type.
  - Make outputs interpretable and structured (enums, a result class with name, distance, mood…) so the LLM can read them back into language.
- **Tool categories:** web search (the UI's "searching the web…" covers the latency), quick-lookup shortcuts (weather, stocks), code base search, **calculators** (next-token prediction is unreliable at arithmetic and a deterministic backend is exact; 2 × 3 works either way, but the calculator is deterministic and efficient), **code execution** (plots drawn in chat), and **actions** (writing and sending an email for you).

### How Models Learn Tools; Automatic Prompt Optimization [57:11–01:03:19]
- **A year or two ago:** tool use was baked in with SFT on two example types. (a) Query + API list → tool-call sequence with arguments. (b) Backend result → natural-language reply.
- **Today:** general training teaches computation and Python broadly, and specific tools are handled by **prompting** through docstrings and descriptions. As tool use becomes a native coding skill, a well-designed tool with interpretable I/O needs less special prompting.
- **Writing descriptions automatically:** asking an LLM to "write descriptions for this API" works, and MCP doesn't solve this question on its own. The stronger method is a labeled set of (query, expected output) pairs. Labels are the hard part: experts are expensive, and synthetic labels are often misaligned. Generate the *actual* outputs with the current prompt, then have a second LLM compare actual against expected and **iterate on the prompt** until the outputs converge.

### Tool Conflicts, Tool Selection, and Context Rot [01:03:19–01:12:42]
- Providers want to offer many tools, and that causes **conflicts**.
  - **Benign conflict:** "Show me my teddy bear's morning routine" could go to `get_drive` or `get_doc`. Either returns the same document.
  - **Harmful conflict:** "Can you find me my teddy bear?" could mean a file search for a teddy bear picture or a physical location search. The interpretation changes.
- Pushback: isn't that just an underspecified query? Partly, but users can't control which tools are active. The people who define tools and the people who serve them are often different. Answers that miss user intent are a sign of too many tools. Setting temperature to 0 for determinism hurts quality and may just make an underspecified answer wrong every time.
- **Tool selection (routing):** a *lightweight, low-latency* LLM narrows the full set of tools to a subset that goes into the context. Signals: **conversation history** (talking about physical teddy bears suggests `find_teddy_bear`), **memory** (how the user phrased similar past queries), **user profile** (finance staff get finance tools, engineers get engineering tools), and **user activation settings** (respect deactivated tools, or prompt the user to turn one on). The router has its own prompt rules, e.g. "if tool X is selected, exclude Y."
- **Context rot:** even without conflicts, tool-calling performance drops as context grows. Providers keep tool definitions small so the first query isn't already bloated.

### MCP and Prompt Caching for Tool Prompts [01:12:42–01:22:53]
- Without a standard, every tool needs its own integration for every LLM provider. The **Model Context Protocol (MCP)** standardizes this: write the tool once and connect it to any provider that supports MCP.
  - **MCP server:** holds the tool implementations and business logic.
  - **MCP client:** the application the user talks to. It calls the server. Users never see the server directly.
  - Three standardized buckets: **tools** (argument and output templates), **prompts** (shortcuts into specific workflows that use the tools), and **resources** (data the application layer supplies to the tools). Example, a poetry-loving teddy bear: tools `find_poetry_book` and `recommend_books`, prompts "find a specific title" and "recommend based on teddy bear's taste," and the bear's personal book collection as a resource.
- **Cost of long instructions:** the fix is prompt caching. Across providers, cached input is about O(10x) cheaper. New pricing columns: **5-minute vs. 1-hour cache writes**. You pay up front to write the cache, and any reuse within the TTL is cheap. A workflow that reuses the same prefix every minute fits the 5-minute tier well.
- **Exercise, prompt ordering:** given [user prompt | tool definitions | user context], what's wrong? User context (date, time such as "5:55", rough IP-based location, injected by the provider and invisible to the user) changes on every query, the user prompt changes, and tool definitions are fixed (or fixed across queries that select the same tools). The **fixed part must come first** to get cache hits. Caching stores KV for the prefix. If tool descriptions change, the cache has to be re-warmed, which is cheap: descriptions might change once a day while requests arrive by the hundreds per minute.

### Harness and the ReAct Loop; Agent-to-Agent [01:22:53–01:29:03]
- **Harness**, the "trendy keyword of 2026," means everything around the model: tools, action ordering, compaction strategy, memory, and prompting. Model and harness are complementary, like an engine and the rest of a car. A weak model in a strong harness fails, and so does the reverse.
- **ReAct (Reason + Act, 2023):** input → **observe** the current state → **plan** actions → **act** (run tools) → observe the new state. Loop until the agent is satisfied, then output.
- **Thermostat example:** the teddy bear is cold. Observe: this is about temperature. Plan: find the current temperature. Act: `get_temperature`. Observe: it's below the bear's comfort range. Plan and act: `increase_temperature`. Verify the new air temperature, then finish.
- Observe, plan, and act are largely learned in training (SFT), so they're native. The recap after each tool call is *required* reasoning that exists even in non-reasoning models, unlike the extra reasoning layer of reasoning models.
- **A2A (agent-to-agent protocol, released last year):** the equivalent of MCP for agents. Each agent publishes its skills and functions so other agents can call it.

### Context Compaction and Memory [01:29:03–01:33:33]
- When the context window fills up, something has to give. **Compaction strategies**, which can be combined:
  1. **Deletion:** drop tool outputs that were needed only for the next turn.
  2. **Sliding window:** relevance decays with time, so keep only recent turns.
  3. **Structured summarization** (the most popular): summarize everything so far into predefined buckets and continue from the summary. Example: the coding agent **Pi** uses buckets such as current progress and remaining work.
- After compaction, raw reasoning traces mostly don't survive. What remains is a high-level picture of what the user wants.
- **Short-term memory** is just the context window. **Long-term memory** persists across conversations, e.g. "remember this" during a gift brainstorm. Two ways to build it: (a) **RAG over past conversations**, or (b) a **memory tool** that watches for save cues and writes structured entries to a store that's always loaded into the context.

### Coding Agents, Skills, Computer Use, Multi-Agent Systems [01:33:33–01:40:37]
- A coding agent is a ReAct loop (tool calls → observe) plus an **execution environment**: it acts on your system.
- **Safety and approval:** a year ago, users approved every action by hand. Now a lighter model judges whether each proposed action is safe (**auto-approval**).
- **grep over RAG:** coding agents largely ignore traditional RAG. Regex search on guessed name variants predicts what the user wants very well, runs fast, and feeds the reasoning step.
- **AGENTS.md:** a standard file of rules the agent loads at every session. It's user-controlled context that persists your preferences, unlike provider-injected user context.
- **Skills:** a folder holding a recipe for a repeated workflow, with a prompt plus any scripts or tool calls it needs. The efficient way to write one: do the workflow end to end once, then ask the coding agent to turn it into a skill.
- **Ecosystem:** many coding agents exist. **Pi** stands out for a minimal harness with little prompting around reasoning and acting, so you see the model in its rawest form. It's also used to compare models on a single harness (next lecture).
- **Computer use:** the agent takes screenshots and predicts the next action. It's currently very inefficient and frustrating, with possible progress "in two lectures."
- **Subagents:** spun up for delegable, low-reasoning tasks. They're costly because each needs its own context and a full agent loop, so minimal harnesses like Pi support them minimally or not at all.
- **Agent swarms:** many agents collaborating toward one goal over shared communication channels. They're behind some recent mathematical advances, but they also expose risks of giving agents a lot of power (the "Hugging Face hack"). Recommended reading comes from a model evaluation and threat research group.

## Notable Quotes
- "Even though your model can afford a large context window, it tends to have a degraded performance for larger input sizes." — Afshine [08:11]
- "When it comes to coding, it may make more sense to have exact matches, and this is how people typically do it." — Afshine [42:30]
- "Tools are super powerful. So if you have fully internalized these three steps, nothing will scare you anymore. You'll be invincible." — Shervine [50:16]
- "You need to put the fixed part at the top in order to leverage prompt caching." — Shervine [01:21:28]
- "You cannot have a weak model with a strong harness and hope for the best, nor the opposite." — Shervine [01:24:07]

## Concepts Introduced
- [[RAG]]: retrieve relevant chunks, augment the prompt, generate the answer
- [[Needle in a Haystack Test]]: probe of recall vs. input length and fact position
- [[Bi-Encoder]]: separate query/chunk embeddings, precomputable, used for candidate retrieval
- [[BM25]]: exact keyword-overlap relevance score
- [[Hybrid Retrieval]]: fusing semantic and BM25 rankings
- [[Hypothetical Document Embeddings]]: retrieve with an LLM-written fake answer document
- [[Cross-Encoder Reranking]]: joint query+chunk encoding with [CLS] relevance head
- [[Normalized Discounted Cumulative Gain]]: rank-discounted retrieval metric normalized to [0, 1]
- [[Function Calling]]: LLM predicts tool + arguments, system executes, LLM verbalizes
- [[Tool Selection]]: lightweight router picks a tool subset per query
- [[Model Context Protocol]]: client/server standard for tools, prompts, resources
- [[Prompt Caching]]: reuse of a fixed prompt prefix's KV at ~10x lower price
- [[Agentic Harness]]: everything around the model (tools, compaction, memory, prompting)
- [[ReAct]]: observe → plan → act loop
- [[Context Compaction]]: deletion, sliding window, structured summarization when context fills
- [[Agent Skill]]: reusable workflow recipe folder for coding agents

## Connections to Other Lectures
- **Lecture 01 (Transformers):** embeddings and bidirectional self-attention underlie both bi-encoders and cross-encoders.
- **Lecture 02 (LLMs):** encoder-only models and BERT's [CLS] token are reused directly for retrieval embeddings and rerankers. Context length and temperature come up again in the tool-conflict and determinism discussion.
- **Lecture 03 (LLM Training):** pretraining sets the knowledge cutoff that motivates RAG. SFT used to bake in tool use, and ReAct-style observe, plan, and act are now learned in training.
- **Lecture 05 (LLM Systems):** prompt caching is prefix KV caching exposed as a pricing tier, which drives chunk-contextualization prompt layout and tool-prompt ordering.
- **Lecture 07 (LLM Evaluation):** agent evaluation and comparing models on a minimal harness (Pi) come next. Retrieval metrics (NDCG, RR, P@k, R@k) are an early taste of evaluation.
- **Lecture 08 / 09:** the possible way forward for computer use was deferred "two lectures" ahead (i.e., Lecture 08, Diffusion LLMs, or the closing trends in 09).
- **Other courses:** CMU AI Agents (`cmu-agents-f26`) covers tool use (L2), long context (L3), memory and skills (L4), multi-agent planning (L5), coding agents (L6), and computer use (L7) in more depth. The `llm-agents-f24`, `llm-agents-sp25`, and `cs294-agentic-f25` series cover ReAct and agent frameworks. CS336 covers KV cache and inference systems.

## Open Questions
- How should semantic and BM25 rankings be fused (reciprocal rank fusion vs. learned weights), and how does the best mix change by domain?
- At what code base size or query type does grep-based retrieval stop beating embedding-based retrieval for coding agents?
- Can tool routing be trained end to end with the main model, or does a separate lightweight router always win on cost and latency?
- Which compaction buckets keep long-horizon agent performance best, and how much do lost reasoning traces hurt later turns?
- How should auto-approval safety models be evaluated, and what failure modes do agent swarms add beyond single agents?
