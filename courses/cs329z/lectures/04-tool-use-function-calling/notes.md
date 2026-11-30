---
type: Lecture Notes
title: "Tool Use & Function Calling"
course: CS 329Z Engineering AI Agents
university: Stanford
lecture_id: "04"
video: https://youtube.com/watch?v=s0S38lz6O7M
slide_url: https://web.stanford.edu/class/cs329z/slides/lecture04.pdf
tags: [tool-use, function-calling, mcp, toolformer, gorilla, toolllm, bfcl, tau-bench, rag-failure-modes, agents]
timestamp: 2026-10-05T00:00:00Z
---

# Tool Use & Function Calling

**Course:** CS 329Z Engineering AI Agents
**Video:** [YouTube](https://youtube.com/watch?v=s0S38lz6O7M)
**Slides:** [PDF](https://web.stanford.edu/class/cs329z/slides/lecture04.pdf)

## TL;DR
Diyi Yang opens by closing out RAG: even this simple design principle suffers from lost-in-the-middle position bias, readers that saturate after 10-20 documents, and hallucinated citations. She then argues that LLMs need tools for what they cannot compute (long multiplication, multi-step deduction), never saw (long-tail and post-cutoff facts, private data) or cannot reach (APIs, the physical world, live state). Two lines of work on teaching models to call tools follow. Toolformer and ToolkenGPT put tool calls inside the token stream. ToolLLM and Gorilla scale to thousands of APIs with synthetic data, and Gorilla adds retrieval-aware training and AST matching to measure hallucination. The lecture then shifts from changing the model to changing how tools are described: REST, JSON-schema function calling, and the Model Context Protocol (tools/list, tools/call, inbound and outbound auth). It ends with evaluation: BFCL, ToolBench, tau-bench and the pass^k reliability metric.

## Key Takeaways
- **RAG has retrieval-side, reader-side and loop-side failure modes.** These are permission leaks, stale indexes and recall ceilings; position bias, distraction and conflicting evidence; compounding errors, no stopping rule and prompt injection. Treat RAG as a design principle to ablate and validity-check, not a solved component.
- **Retrieved evidence is not the same as used evidence.** GPT-3.5-Turbo scores about 56% closed-book and about 88.5% with only the oracle document. With the answer buried mid-context it falls back toward closed-book. Reader accuracy saturates after 10-20 documents even though retriever recall keeps climbing toward 90% at about 50.
- **Tools cover what LLMs cannot compute, never saw, or cannot reach.** A tool is "a function interface to a computer program that runs externally to the LM". The model only writes the function name and arguments, and an outside program does the work. Retrieval itself is a kind of tool use.
- **Early tool learning put the decision inside next-token prediction.** Toolformer samples candidate API calls, executes them, and keeps only calls that lower the loss on later tokens. ToolkenGPT gives each tool its own token embedding. Both worked with few tools (5 and 234), and ToolkenGPT collapsed on multi-hop tool chains.
- **Scale came from synthetic data, and hallucination needs its own metric.** ToolLLM distills ChatGPT solution traces over 16k+ RapidAPI APIs into LLaMA. Gorilla trains on about 1.6k model-hub APIs with retrieval-aware training (correct and incorrect retrievals) and scores hallucination by AST sub-tree matching against a real API database.
- **The industry answer is to change the interface, not the model.** REST is human-facing, function calling is model-facing (JSON schema in, name plus arguments out), and MCP is ecosystem-facing (one protocol, runtime discovery via tools/list, execution via tools/call). A schema at runtime replaces fine-tuning per API.
- **Evaluate tool use at three levels, with reliability metrics.** BFCL covers single calls (AST, executable and state-based checks, relevance detection), ToolBench covers multi-step chains, and tau-bench covers tool-agent-user conversations. pass^k (all k trials succeed) behaves very differently from pass@k (at least one succeeds), and users experience pass^k.

## Detailed Notes

### Wrap-Up of RAG: Failure Modes and Lost in the Middle [01:17–07:36]
- Instructor frames RAG as a design principle: retrieve while answering and use the retrieved content for the task. The slide groups the failures into three families:
  - **Retrieval-side:** recall ceiling (missing evidence caps the agent), stale index (embeddings not updated), permission leak (agent uses content it shouldn't access).
  - **Reader-side:** lost in the middle (position bias), distraction by similar but irrelevant content, evidence conflict (e.g. "is drinking milk good for my health" returns both benefit and drawback articles).
  - **Loop-side:** compounding error (early mistakes poison later steps), no stopping rule, prompt injection (retrieved text steers the agent; covered later in the quarter).
- **Lost in the middle setup (Liu et al., 2023).** The prompt says "write a high-quality answer using only the provided search results", followed by Documents 1..N. The position of the single correct document is varied (2, 13, 43...).
  - Accuracy follows a **U-shape**. It is high when the gold document is first or last and drops in the middle, which is position bias.
  - Closed-book GPT-3.5-Turbo is about 56%. With the oracle document alone it is about 88.5%. With the gold document mid-context it degrades to roughly the no-search level, even though the answer is in the context.
- **More documents is not better.** Plotting the number of retrieved documents, retriever recall (yellow line) rises slowly to about 90% at about 50 documents. Reader accuracy saturates after 10-20 documents at around 50-60%, and some readers decline. The gap between the two is evidence the model cannot use. The takeaway is to pick carefully and rerank.

### Citation Hallucination and Needle in a Haystack [07:36–17:40]
- RAG was valued partly because citations give evidence and counter hallucination. But citations are generated by the LLM, so they can be hallucinated too. The lawyer who submitted fabricated court cases is the cautionary example.
- From the same Liu et al. paper: for Bing, Perplexity and YouChat, users rate perceived utility about 4.5 out of 5, yet citation precision is only about 75 (one in four references wrong) and citation recall is also low. Fluent and useful-looking output hides unreliable grounding.
- Research-community context: a team found at least 100 new hallucinated citations in NeurIPS proceedings. Hallucinated references also show up in student projects. At ICLR this year, where Yang was program chair, there was a conference-level desk reject for hallucinated references. Students are told to verify their own citations.
- **Needle in a Haystack.** One fact is planted at varying depth in contexts up to 200K tokens (Claude 2.1) and the model is asked about it. Red (wrong) spreads as context grows, concentrated at the top and middle with the bottom fine. GPT-4 at 128K is mostly green, but degrades beyond roughly 73K, with a 10-15% failure band for mid-document facts. A model can accept 200K tokens and still not reliably use them.
- **Q&A.** Why does it happen? Instructor offers two hypotheses: long-range dependency is hard for attention, and models show a recency-style position bias, "we put attention on what happened yesterday but forget last week" (it will return with memory in lecture 07). Is there an alternative to RAG? Retrieval is itself a tool use and still recommended for external data. Run ablations and validity checks for position bias, security and injection.

### Why Tools? [17:43–23:38]
- Early-GPT-4-era failures: it didn't know the current president or the day of the week, yet could solve very hard math. "Multiply 999 by 867" was answered wrongly. Multiplication accuracy was cited at 59%, and even o1 shows red cells once digit counts reach about 4.
- Dziri et al. (2023) show the same pattern for multiplication, puzzles and dynamic programming. Zero-shot accuracy falls as problem size (number of steps) grows. The model is capable but cannot handle many steps, which motivates delegation.
- Slide taxonomy of what tools buy:
  - **Can't compute:** arithmetic at scale, multi-step deduction, exact verifiable operations. Use a calculator, code interpreter, symbolic solver, verifier or deterministic execution.
  - **Never saw in training:** long-tail facts, post-cutoff events, private data. Use web search, live APIs and news feeds, RAG over internal corpora.
  - **Can't reach:** non-language interfaces (APIs, databases), the physical world, live state (time, prices, sensors). Use function calling, MCP, browsers, robots, clocks.
- Instructor notes that tool use is a major differentiator in the old debate over what counts as an agentic system.

### What Are Tools? [23:38–30:49]
- Working definition from Wang et al. (2024, "What are tools anyway?"): an LM-used tool is a function interface to a computer program that runs externally to the LM, where the LM generates the function call and arguments. The two key words are **external** (the model only writes arguments) and **function interface** (a text string with a name, signature and parameters), which suits a text-trained LLM.
- Scope is wide: knowledge access and computation (search, calculator), real-world interaction (weather, location, calendar, email), non-text modalities (image generation delegated to an image tool), and previously built systems such as machine translation models or dictionaries.
- Canonical example: "What is 17,423 x 892?" yields a text span like `calculate(17423 x 892)`, the tool returns 15,541,316, and the model continues. The weather example does the same with `check_weather`.
- **Q&A.** On typing and versioning versus classic interface-definition languages, the answer is that the call is a generated string, so models can hallucinate it and external type checks fail. Instructor flags this as a major failure mode to revisit. On whether models can create tools on the fly, yes, research shows it, but it inherits hallucination and memorization of someone else's tool.

### Toolformer: Models Teach Themselves to Use Tools [30:52–44:00]
- Toolformer (Schick et al., 2023) trains an LM to decide which API to call, when, with what arguments, and how to use the result. Self-supervised, with a handful of demonstrations per API. It uses only **five tools**: QA system, calculator, search engine, translation system, calendar. The base model is GPT-J (6B).
- Examples: "400 out of 1,400 participants passed" becomes a calculator call returning 0.29, and "New England Journal of Medicine is a registered trademark of" becomes a QA call returning Massachusetts Medical Society.
- **Pipeline, turning tool use into a learning problem:**
  1. *Sample calls.* For an input, select positions i where the model's probability of starting an API call exceeds a threshold tau_s. Then prompt the LM to sample candidate calls at each position (QA, calculator, ...), e.g. "Pittsburgh is known as [QA('What other name is Pittsburgh known by?')] the Steel City."
  2. *Execute.* Run each call externally, e.g. the QA answer "The Steel City".
  3. *Filter by usefulness.* Compute a weighted cross-entropy loss on the tokens after the call, with weights that decay with distance so nearby tokens count most. Compare L+ (call and result in the prefix) against the better of two baselines (no call at all, or call without its result). Keep the call only if the gap exceeds tau_f.
- Worked example: no call has loss 2.5, a call without the answer 2.1, and a call with the answer 0.8. The usefulness is therefore about 1.3 (2.1 minus 0.8) and the QA call is kept. Other examples (calendar for "the library will be open on Friday, March 10") show high scores where the call helps and low scores where it doesn't.
- Finetuning GPT-J on the augmented corpus lets it emit calls itself. Toolformer (6B) beats GPT-J and often GPT-3 (175B) on fact completion, QA, math, temporal and multilingual tasks, with math and temporal gains the clearest. A GPT-2-size comparison shows the same benefit.
- **Q&A.** On cached answers and robustness, execution happens on external systems. A down server or malformed call just yields no result, and that is a cost of the approach. This learning-based approach "may not be the best", and later systems evolve. On how modern agents work, Toolformer triggers tools mid-token-stream. Modern agents choose a tool per turn, try another if it fails, and form trees of tool use.

### ToolkenGPT: Tools as Tokens [44:04–50:30]
- ToolkenGPT (Hao et al., 2024) represents each tool as a token ("toolken") with a learned embedding. The LM predicts the next token from the vocabulary of words plus toolkens.
- **Flow:** a toolken is predicted, so generation pauses and the context moves to a tool-mode prompt. Demonstrations that write each call as the tool name in square brackets followed by its arguments in parentheses let in-context learning fill the arguments. The tool executes and its return value re-enters reasoning mode. A GCD call in a math problem is the running example.
- **Training:** only the toolken embeddings are learned. The loss applies only at toolken positions, with result tokens masked as N/A, over ground-truth or synthetic tool-call data.
- It handles 234 tools in the slide comparison. **Multi-hop** chains are the weak spot: one-hop success is around 0.5-0.7 but multi-hop is around 0.03-0.09. Instructor attributes this to a huge search space of tool sequences and training data dominated by single calls.

### Scaling to Many Tools: ToolLLM/ToolBench and Gorilla [50:31–01:02:03]
- **ToolLLM / ToolBench (Qin et al., 2023).** Crawl real APIs (6,000+ from RapidAPI, 16k+ APIs in the slides). Have ChatGPT play a user whose request triggers given tools, then have ChatGPT solve it with the tools, retrying on failure, producing solution trees and traces. SFT on LLaMA with these traces gives ToolLLaMA, with a neural API retriever that recommends APIs per instruction at inference.
  - Instructor distinguishes this from classic Hinton-style knowledge distillation: it is SFT on a stronger model's traces. The traces are the task-solving process, not the hidden internal reasoning.
- **Failure case driving Gorilla.** Even strong models hallucinate: a speech-to-text request loads a nonexistent Torch Hub model with invented parameters (ASR, source=local), or calls a similar translation module, the wrong library.
- **Gorilla (Patil et al., Berkeley, 2023).** About 1,645 API calls from Hugging Face Model Hub, PyTorch Hub and TensorFlow Hub in JSON form (domain, framework, functionality, api_name, api_call, arguments, requirements, example code, description). GPT-4 generates synthetic instructions.
  - **Retrieval-aware training:** train with both correct and incorrect retrieved docs, so the model learns to use or ignore retrieval context. Training only on correct docs teaches it to copy. Inference is zero-shot or retrieval-augmented, and the user sees only the execution result (the "in the middle" is many tokens).
  - **AST sub-tree matching:** string matching is too strict (version 1.1 versus 10.1), so parse the generated call into an abstract syntax tree and check whether it is a sub-tree of a tree from the real API database. A match means a valid call. No match means a hallucinated API. A match to the wrong node is an error, not a hallucination.
  - Results: on the accuracy versus hallucination plot Gorilla has higher accuracy and much lower hallucination than the baselines.
- **Summary slide.** Toolformer: tool call as text, GPT-J 6B, self-supervised, loss filter, 5 tools. ToolkenGPT: one new token, embeddings trained, ICL for arguments, 234 tools. ToolLLM: ReAct-style traces from ChatGPT, LLaMA 7B, 16k APIs. Gorilla: API call code, GPT-4 self-instruct, LLaMA 7B, 1.6k APIs.

### Standard Interfaces: REST, Function Calling [01:02:35–01:09:18]
- Problem with all of the above: a new API means retraining (or new embeddings). The mindset shift is to **change how tools are described so any model can use them at runtime**. Instructor also mentions the debate on redesigning the internet to be agent-friendly, since many APIs were human-facing.
- **Three generations:**
  - *REST (human-facing).* Endpoints plus docs, auth per service, no machine-readable contract. The vocabulary is GET, POST, PUT, DELETE, e.g. `GET /v1/weather?city=SF` returning 200 and `{"temp_f": 74, "conditions": "sunny"}`. Limitation: the model must know the URL, parameter names and response shape.
  - *Function calling (model-facing).* Introduced around summer 2023 (credited to OpenAI) and followed by others. Each tool is a JSON schema (name, description, parameters, required). The model emits a name plus arguments, and the harness validates and dispatches. JSON output was also an early prompt-engineering trick. Limitation: schemas live in the codebase, so a new tool means rewriting the schema.
  - *MCP (ecosystem-facing).* Covered next.
- Plain-language summary: REST is English docs for humans, function calling is JSON schema models can read, MCP is a protocol every model and app can reuse.

### Model Context Protocol [01:09:18–01:15:08]
- MCP is one protocol between any AI application (Claude Desktop, IDE, Claude Code) and any tool or data source (file systems, Slack, Git, databases). Servers expose **tools, resources and prompts**, with discovery at runtime, so one server written once works across hosts.
- **Architecture:** the *host* is the app the user touches. A *server* is a tool provider (local files, a database, a remote service). A *client* is the per-server connection object the host creates, handling handshake, tool lists, forwarding calls and returning results. The slide shows four clients, meaning four open connections, with two clients pointing at server C. The host learns nothing about file or database formats, only MCP.
- **tools/list:** a JSON-RPC request ("what tools do you have?") returns tools, each with name, title, description and JSON inputSchema (e.g. `weather_current` with `location` and an enum `units`), plus a `ttlMs` of 300000. The model picks by description. This replaces the earlier approach of training a model to find the lowest loss.
- **tools/call:** the request gives the tool name and arguments conforming to its inputSchema. The result is a content array (e.g. text "68F, partly cloudy") handed back to the LLM.
- Nobody hand-writes this JSON. A high-level specification is enough.
- **Worked example, course LMS.** With FastMCP, `FastMCP.from_openapi` turns a REST API (GET /assignments, GET /submissions, POST /grade) into MCP tools (list_assignments, get_submissions, post_grade). Because any student's agent could connect but only staff should post grades, the server gates access. **Inbound auth** (agent to server, via an AGENT_TOKEN verifier) and **outbound auth** (server to LMS, via LMS_TOKEN) are separate, so the agent never sees the LMS token and the LMS never sees the agent token.

### Evaluating Tool Use: BFCL, ToolBench, tau-bench, pass^k [01:15:21–01:19:04]
- **BFCL (Berkeley Function-Calling Leaderboard, Patil et al., 2025; slide shows a Nov 2025 snapshot).**
  - Evaluation modes: AST-based offline matching (quantifies hallucination), execution of the function for real-world checking, and state-based evaluation for multi-step and multi-turn calls.
  - Data comes from real-world use cases across taxonomies and languages (Python, C++, Java, SQL...). It includes **relevance detection**: when no provided function applies, e.g. "What is 2*3?" with only add(a, b), the model should decline instead of forcing a call. Other categories are multiple-function selection and parallel calls such as add(2,3) and add(4,5).
- **ToolBench** (16k real APIs, from the ToolLLM work) is used to test whether a system uses tools correctly on multi-step queries.
- **tau-bench (Yao et al., 2024).** Adds a simulated customer: the agent and user interact (cancel or change a flight) and the agent must pick the right tool calls to make the action happen (a tool-agent-user setting). The first version had retail and airline domains. It has since evolved (tau-squared-bench, tau-knowledge, tau-voice).
- **pass^k versus pass@k.** pass@k asks for at least one success in k tries (fine for retrieval). pass^k requires all k sampled trials to succeed, given c of n succeeded, rewarding consistency. Users won't retry eight times, and one failure makes them angry. The two metrics trend very differently, so pick metrics carefully.
- **Failure-mode slide:**
  - *Single call:* wrong tool or a tool when none was needed, made-up fields or wrong types or units, hallucinated tool.
  - *Multi-step:* skipped prerequisite or wrong order, retrying the same failing call instead of backing off.
  - *Conversation:* acting against policy, assuming instead of asking the user, non-determinism (pass once, fail on retry).

## Notable Quotes
- "Even if we can get the right content, the generation may still indicate issues." [10:00]
- "Despite that the model can handle a 200K token context, it cannot reliably use it." [13:18]
- "Toolformer... we literally turn that into a learning problem." [35:12]
- "I'm not going to get my model to know what kind of things to use as an intrinsic capability. I'm going to make sure those tools are specified in some kind of universal format." [01:03:15]
- "The user is not going to try your system eight times and then as long as one time works, they are happy." [01:18:05]

## Concepts Introduced
- [[Tool Use]] — an LM generates function calls and arguments that an external program executes
- [[Function Calling]] — tools described as JSON schemas, model emits name plus arguments, harness validates and dispatches
- [[Model Context Protocol]] — one protocol with runtime discovery (tools/list, tools/call) between hosts and tool servers
- [[REST API]] — human-facing HTTP endpoints that the model must know in detail
- [[Toolformer]] — self-supervised insertion of API calls kept only if they reduce next-token loss
- [[ToolkenGPT]] — each tool is a learned token embedding that triggers argument generation
- [[ToolLLM]] — ChatGPT-generated traces over 16k+ APIs distilled into LLaMA, with an API retriever
- [[Gorilla]] — Berkeley LLM trained on about 1.6k model-hub APIs with retrieval-aware training
- [[Retrieval-Aware Training]] — fine-tuning with correct and incorrect retrieved docs to be robust to bad retrieval
- [[AST Sub-Tree Matching]] — checking a generated call as a sub-tree of a real API definition to measure hallucination
- [[Berkeley Function Calling Leaderboard]] — benchmark with AST, executable, state-based evaluation and relevance detection
- [[tau-bench]] — tool-agent-user benchmark with simulated customers and pass^k reliability
- [[Pass^k Reliability]] — probability that all k sampled trials succeed
- [[Lost in the Middle]] — U-shaped accuracy where mid-context evidence is under-used
- [[Tool Hallucination]] — invented tools, arguments or parameters in a generated call

## Connections to Other Lectures
- **Lecture 03 (RAG):** the opening wraps up RAG; retrieval is itself a tool. Needle in a Haystack and position bias reappear here.
- **Lecture 05 (Frameworks & Orchestration):** harnesses that validate and dispatch tool calls, and MCP clients inside frameworks.
- **Lecture 06 (Agent Design Patterns):** per-turn tool selection, retry and tool trees extend the Toolformer-era token-level view.
- **Lecture 07 (Agent Memory):** the recency and position bias reappears in memory.
- **Lecture 13 and 15 (Evaluation):** pass^k and tau-bench tie into reliability measurement and benchmark design.
- **Lecture 17 (Safety):** prompt injection through retrieved content and MCP access control (inbound/outbound auth).
- **cme295 lecture 06 (AI Agents):** covers the same tool-calling loop, tool design and MCP from another angle.

## Open Questions
- How should interfaces handle semantic versioning and type checking when the call is a generated string?
- Can models author and safely reuse their own tools on the fly without hallucinating or memorizing others' tools?
- How can multi-hop tool sequences be trained when most data has single calls and the search space explodes?
- How does an agent choose among thousands of MCP tools without bloating context or picking near-duplicate tools?
- Which reliability metrics (pass^k versus pass@k) fit which deployments, and how should failures like unasked clarification be scored?
