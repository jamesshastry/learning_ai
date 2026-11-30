---
type: Lecture Notes
title: "Agent Memory Architectures"
course: CS 329Z Engineering AI Agents
university: Stanford
lecture_id: "07"
video: https://youtube.com/watch?v=qh5tP6PBZ6U
slide_url: https://web.stanford.edu/class/cs329z/slides/lecture07.pdf
tags: [agent-memory, memory-architectures, coala, memgpt, voyager, reflection, memory-maintenance, memory-benchmarks, personalization, long-running-agents]
timestamp: 2026-10-14T00:00:00Z
---

# Agent Memory Architectures

**Course:** CS 329Z Engineering AI Agents
**Video:** [YouTube](https://youtube.com/watch?v=qh5tP6PBZ6U)
**Slides:** [PDF](https://web.stanford.edu/class/cs329z/slides/lecture07.pdf)

## TL;DR
Memory is what lets a long-running, multi-session agent keep procedures, facts and progress instead of re-learning them every session. Michael Ryan reviews the CoALA taxonomy (working, episodic, semantic, procedural memory, plus parametric vs. context memory) and frames every design around three questions: what is stored, when is it triggered, and how is it stored (filesystem, database, or knowledge graph). The bulk of the lecture covers four architecture patterns from the literature (learning procedures from experience, tiered memory hierarchy, reflective consolidation, and memory maintenance), then four benchmarks (LoCoMo, PersonaMem, LongMemEval-v2, MemoryArena) and three open problems: what to remember or forget, trust and privacy, and using memory correctly without over-personalizing.

## Key Takeaways
- **Memory prevents three failure modes and enables three benefits.** Without it agents lose procedure (you re-teach the task), knowledge (preferences and rules vanish between sessions) and progress (goals and instructions drift as sessions grow). With it you get personalization, learning from experience, and statefulness ("pick up where we left off on the proposal").
- **Working memory is the context window; everything else is retrieved into it.** CoALA splits long-term memory into episodic (raw trajectories and logs), semantic (facts about the user and world) and procedural (skills, how-to knowledge). Parametric memory lives in weights, context memory is retrieved. In a conflict, context usually overrides parameters.
- **Memory is mostly RAG plus management.** The substrate is a filesystem (grep/ls as memory tools), a database (vector, SQLite, BM25) or a knowledge graph (Zep). The speaker's opinion: if you can get away with a filesystem, use it, and accept the latency cost, because letting a strong model run the show with the simplest setup tends to work.
- **Procedures can be learned from experience.** Voyager's skill library of verified code, Agent Workflow Memory's induced workflows, and SKILL.md files all store the "how" of a task. Voyager reaches diamond tools in 102 prompt iterations and never gets there without the library. All are brittle when the environment changes.
- **Let the model manage tiers, or run a background maintainer.** MemGPT gives the LLM tools to edit a working context and search recall and archival stores. MemoryOS, Sleep-Time Compute, A-Mem and Mem0 move the management into background workflows or dedicated agents that consolidate, link, and add/update/delete memories.
- **Reflections beat raw logs.** Reflexion and Generative Agents show that storing reflections on trajectories, not just the trajectories, improves behavior; removing reflection was among the most damaging ablations in Generative Agents.
- **Memory systems still lag on realistic tasks.** In LoCoMo, higher recall hurt answer accuracy because of too much context. In MemoryArena, memory-agent controllers (e.g. Mem0) scored worst compared with long context and RAG, leaving a lot of headroom. Open problems include forgetting, poisoned memories, privacy leakage and over-personalization.

## Detailed Notes

### Motivation: why agents need memory [00:05–06:40]
- Two openers: Andon Labs' agent "Luna" wrote an employee handbook with late-arrival policies, but when deployed it told a 45-minute-late employee "no problem at all" repeatedly. The memory existed but was not accessed. In the second, a user asked an agent to review an inbox and suggest what to archive or delete without acting; the inbox was so long it was compacted, the agent forgot the instruction and began deleting emails.
- Learning objectives: recognize why memory matters for multi-session, user-facing agents; differentiate architectures by design pattern; identify ongoing challenges.
- Problems without memory: **loss of procedure** (e.g. re-explaining how to launch GPU jobs), **loss of knowledge** (always ask before deleting emails, check before spending money), **loss of progress** (long conversations lose the start, goals and instructions).
- Benefits, each with a paper example: **personalization** (PersonaMem: the user moves from Italian food to gluten-free Mediterranean, and a recipe recommendation must reflect the update), **learning from experience** (Agent Workflow Memory: learn "find a place by name" and reuse it for routing), **statefulness** (a cross-session retrieval paper: "update me on the flight reservation we discussed last time").

### Types of agent memory (CoALA) [06:40–21:05]
- **CoALA** (Cognitive Architectures for Language Agents, Sumers et al.) is a harness framework with analogies to human cognition, breaking the agent's internals into four memory blocks.
- **Working memory**: the context window, i.e. observations, goals, user input, internal reasoning. Answering a student: "memory" here means what gets retrieved into and added to the context; working memory is the context itself.
- **Episodic memory**: sequences of past behavior, such as web-agent trajectories, tool calls and observations, or all prior chatbot conversations. Typically raw logs (the Generative Agents "memory stream"). Justification for keeping raw logs when semantic and procedural memories are distilled from them: the conversions are lossy, so raw logs let you recover from a poor choice of what to remember; examples can also teach better than descriptions.
- **Semantic memory**: facts about the world and user, e.g. ChatGPT memory ("2-year-old daughter who loves jellyfish"), and arguably retrieval from Wikipedia.
- **Procedural memory**: rules applied to working memory to determine behavior, i.e. the agent's skills. Example: Anthropic's brand-style SKILL.md describing colors and how to apply them to PowerPoint.
- Discussion: working memory is functionally short-term memory (a neuroscience-informed taxonomy); the boundaries are fuzzy; memory hierarchies later give the more direct short/long-term analogy. Is memory still needed with 1M-token windows? The speaker: memory is not in contrast to RAG (it is usually built on it); long-running tasks reach tens or hundreds of millions of tokens; and models are weak at needle-in-a-haystack over very long contexts. "I don't see memory going away in the next five years."
- **Parametric vs. context memory** (where is the information memorized?): parametric semantic = pretrained facts, parametric procedural = instruction following, episodic = essentially not applicable; context memory = retrieved facts, skills and conversations assembled by a context manager. Context generally overrides parameters unless something is deeply fine-tuned. Rule of thumb: for semantic knowledge use context (memorizing facts via fine-tuning needs thousands of documents and is lossy); for procedural knowledge, updating weights (e.g. RL on an environment) can be worth it.
- Recap table from Lecture 1: episodic = experience, semantic = knowledge, procedural = skills.

### What, when, how, and the three storage systems [21:05–30:55]
- Three design questions: **what** is stored/retrieved (facts, procedures, conversation progression); **when** it is triggered (agent tools on demand, a background memory worker, event-driven such as MemGPT's context-full events); **how** it is stored (filesystem, database, knowledge graph).
- **Filesystem**: every memory is a file; the agent manages its own memories; directories give hierarchy by default; grep, ls and other bash commands are the memory tools. A LangChain Agent Builder example maps AGENTS.md, MCP configs and skill files to procedural memory, knowledge files to semantic, and a directory of conversation traces to episodic (skills blur procedural and semantic).
- **Database**: vector search for similarity, SQLite for SQL queries over metadata, BM25 for exact-term lookup, all as in the RAG lecture (03).
- **Knowledge graph (Zep)**: three levels, episodes, entities, communities. An LLM extracts entities and relations from conversations (e.g. cousin likes dog), clusters densely connected entities and writes community summaries to search over. Typically used for semantic memory; graph traversal (GraphRAG) offloads some intelligence from the agent LLM to the lookup procedure.
- Which is best? Every paper claims its system wins. The speaker prefers a filesystem if you can tolerate latency (the agent must run commands and reason each step); use databases or graphs when lookup speed matters. MemGPT embeds documents but keeps conversations as exact-searchable text.
- The four patterns are the speaker's own synthesis from reading papers, not a textbook taxonomy.

### Pattern 1: learning procedures from experience [30:55–44:05]
- **Voyager** (Minecraft agent): an automatic curriculum proposes tasks (mine a wood log, combat zombie); the agent writes JavaScript code against a Minecraft API, runs it, and uses environment feedback to refine. When it succeeds the program, plus an LLM-generated description embedded as the key, is added to the **skill library**. For new tasks it embeds a description of the goal, retrieves similar skills by similarity (e.g. "craft an iron pickaxe") and composes them. Duplicate names are prevented, but near-duplicate skills can accumulate.
- Results: with the skill library Voyager reaches diamond tools in 102 prompt iterations; without it, and for ReAct and Reflexion baselines, it only reaches iron tools. Tech-tree milestones are hit in fewer tries with the library.
- **Agent Workflow Memory (AWM)**: a more general computer-use version. Run the task, evaluate the trajectory (retry on failure), then prompt an LLM to induce common workflows from successful traces (e.g. "hover over the main category, then click the subcategory"). Workflows go into the system prompt between sessions; there is no embedding lookup, which would not scale to very long runs.
- AWM results across shopping, Reddit and maps match or beat human-engineered workflows, with a quick learning phase (roughly 10 to 15 examples) before accuracy climbs. The speaker calls this in-context RL that is far more sample-efficient than weight-based RL; Lecture 09 returns to text-based optimization versus RL.
- **Skill files**: SKILL.md with metadata whose name and description are loaded in the context at the start; the agent reads the full file on demand. Needs only a file and a pointer to it, so the strong model handles the rest.
- **Limitation**: Voyager and AWM do not handle dynamic environments, because procedures go stale. Skill files can be edited by the agent, one partial remedy; maintenance is pattern 4.

### Pattern 2: tiered memory hierarchy [44:05–54:25]
- **MemGPT** (Packer et al.): key insight is to give the LLM tools to manage its own memory, framing the LLM as an operating system with system events (context nearly full, user request) triggering memory actions.
- Context layout: system instructions, **working context** (a read/write block of facts the agent edits via tools), and a **FIFO queue** of messages. Evicted messages go to **recall storage** (episodic-like, exact string/date lookup). **Archival storage** is a vector database for long-term facts and documents. Working memory in the lecture's sense is the whole window; the "working context" is the editable part.
- Tool examples: working-context append/replace (the birthday and James example: the agent appends "boyfriend named James", then replaces it after a breakup); recall search (searching "Six Flags" in history); archival search with pagination (first Nobel Prize in physics, retry on page 2). Named-entity choice is done by the LLM itself, with exact-match search over recall storage.
- Results: on the deep memory retrieval benchmark, MemGPT beats fixed top-k retrieval, and unlike plain RAG its accuracy is not degraded by retrieving more documents, because the model decides how much to fetch.
- Caveat raised by a student: rewriting the context invalidates the KV cache, so this is not cache-friendly.
- **MemoryOS** (Kang et al.): short-term, medium-term and long-term persona memory. Old messages move through a FIFO queue; a background workflow analyzes them, keeps the most useful in medium-term memory, and promotes frequently accessed items to persona memory. Difference from MemGPT: three tiers, and a behind-the-scenes system, not the LLM, decides what moves.
- The field has no standard metric across accuracy, latency and cost; papers report accuracy on a handful of benchmarks.

### Pattern 3: reflective memory consolidation [54:25–58:15]
- Refresher on **Reflexion**: act, evaluate, reflect, store the reflection as experience. Putting the reflections (not the old traces) into context was what helped.
- **Generative Agents** (Park et al., an HCI paper): a memory stream of perceptions and observations (episodic), retrieval from it, and planning and reflection on top, all written back to the stream. Retrieval scores memories on recency, importance and relevance. Example: Isabella, who is planning a Valentine's Day party at Hobbs Cafe, answers "what are you looking forward to?" by retrieving a reflection that scores highest.
- Ablation (TrueSkill-style realism ranking against human crowd workers): removing reflection, or planning and observation, hurts; reflection is one of the key components. General lesson: store reflections about the log, not only the log.

### Pattern 4: memory maintenance [58:15–1:07:05]
- **Sleep-Time Compute** (Lin et al., Letta): between sessions, the model reasons offline over the context and anticipates questions. In the juggler-and-balls math problem, the answer (10 marked indigo tennis balls) is precomputed so the next-day query is answered quickly. The challenge is that you do not know what will be asked, and it is expensive.
- Memory framing from the Letta blog: toy memories ("Chad likes blue, likes red more than blue, likes gray most, hates green") are consolidated into one ranked statement (gray, red, blue, lowest green), so retrieval needs less reasoning.
- On AIME, accuracy versus test-time tokens (sleep-time tokens not counted) beats pass@k sampling at the same test-time cost. Discussion: it should not exceed the accuracy of reasoning about the actual question with equal compute, but at a fixed small latency budget (say 1,000 reasoning tokens) it can be more accurate. Open issues: limits on what a sleep-time agent can do (the paper only reasons, no tools) and the safety question of what the agent does when you are not watching.
- **A-Mem** (Xu et al.): build an agent just for memory management, which links, evolves and decides what to store.
- **Mem0** (Chhikara et al.): a background workflow extracts entities and relations from messages, detects conflicts, and resolves them with four actions: ADD, UPDATE, DELETE, NOOP; also a graph variant in the spirit of Zep.
- A closing slide compares systems on what is stored, when they write and read, and the main trade-off.

### Evaluating agent memory [1:07:05–1:14:40]
- Desiderata: **realistic** (haystack and queries), **long-context**, **challenging**, **verifiable**.
- **LoCoMo** (Maharana et al.): about 16.6k-token multi-session conversations between simulated users built with the Generative Agents architecture, with persona events, then human-edited for consistency; QA tasks including adversarial ones. Finding: models do not always use retrieved memories. Retrieving more (50 observations) raises recall accuracy but lowers QA accuracy because of too much context. Rated: realism weak (user-to-user chat), moderate length, challenging, verifiable.
- **PersonaMem** (Jiang et al.): simulated user-assistant conversations from a persona database, with evolving preferences, up to almost 1M tokens, and multiple-choice answers with distractors (e.g. a music-production user; the correct answer personalizes, distractors contradict memory or are generic). Memory/RAG are essential and Mem0 helps with preference evolution. Multiple choice is not how agents really use information.
- **LongMemEval-v2** (Wu et al.): memory over web-agent trajectories. Rollouts from Codex (GPT-5.2, GPT-5-mini) on four WebArena environments, manually curated questions across 5 categories answerable by only a few trajectories, hidden in a haystack of 100 to 500 other trajectories (hundreds of millions of tokens). Filesystem-based memory (GPT-5.4-mini) outperformed retrieval-based memory (Qwen3.5 9B) in the reported results, though the models differ, so a stronger-model advantage is mixed in; questions are still multiple choice.
- **MemoryArena** (He et al.; the speaker's favorite): tests the full memory-agent-environment loop with progressively building subtasks. In group travel planning, travelers join one at a time (Tracy, Chelsea, Emily) adding constraints, the plan is re-made, and the final itinerary is verified against every constraint. Memory-agent controllers were the weakest method, behind long context and RAG, though failures cannot be wholly attributed to memory; much headroom remains. Q&A: memory is part of the harness, and tools are needed only once tasks outgrow the context.

### Challenges and open problems [1:14:40–1:18:45]
- **Choosing what to remember and forget**: future relevance is unknown at write time; keeping everything raises retrieval, context and maintenance cost; forgetting can drop useful evidence or open commitments. Example: "I don't recognize meetings before 10 as legally binding unless there are pastries" (preference or joke?).
- **Trust, privacy, user control**: poisoned procedural memories (Chen et al.) with optimized benign-looking triggers cause a driving agent to retrieve unsafe driving memories; memory is an attack vector. PrivacyLens-style leakage (Shao et al.): an agent sending a weekly report to a boss mentions a lunch with a competitor's recruiter. Lecture 17 covers safety and privacy.
- **Using memory correctly**: LLMs are over-eager to use context, giving over-personalization (Hu et al.), e.g. tying young voters to "small wins." Fixes are better retrieval or training models to ignore irrelevant context; neither is solved, and users differ in how much personalization they want.

## Notable Quotes
- "Memory is pretty essential for long running multi-session agents." [01:20]
- "The underlying system for memory is often RAG. So RAG is not in direct contrast to memory." [13:41]
- "The lesson that is being learned with agents is that just setting up the simplest thing and letting the model really run the show is a very good way to run things." [28:01]
- "The key insight in the MemGPT paper is to give the LLM tools to manage its own memory." [44:17]
- "Even when the models get the right memories, they can't always use them." [1:08:53]

## Concepts Introduced
- [[Agent Memory]] — persisted information an agent can retrieve into its context across sessions, beyond the current window
- [[CoALA]] — Cognitive Architectures for Language Agents, the working/episodic/semantic/procedural framework
- [[Episodic Memory]] — raw logs of past behavior, trajectories and conversations
- [[Semantic Memory]] — facts about the user and world
- [[Procedural Memory]] — skills and how-to knowledge applied to working memory
- [[Parametric vs Context Memory]] — memory in weights versus memory retrieved into the context
- [[Voyager]] — Minecraft agent with a skill library of verified code
- [[Agent Workflow Memory]] — induces reusable workflows from successful trajectories
- [[MemGPT]] — LLM-managed working context, FIFO queue, recall and archival storage
- [[Memory Hierarchy]] — tiered short-, medium- and long-term memory with promotion between tiers
- [[Generative Agents]] — memory stream with retrieval, planning and reflection
- [[Memory Consolidation]] — rewriting and reflecting on memories before or after storing them
- [[Sleep-Time Compute]] — offline reasoning over context between sessions
- [[Mem0]] — background workflow that ADDs, UPDATEs, DELETEs or NOOPs memories
- [[Agent Memory Benchmarks]] — LoCoMo, PersonaMem, LongMemEval-v2, MemoryArena
- [[Memory Poisoning]] — injected malicious memories triggered via retrieval

## Connections to Other Lectures
- **Lecture 01 (Foundations):** source of the episodic/semantic/procedural recap table.
- **Lecture 03 (RAG):** vector search, BM25 and hybrid retrieval are the substrate of database memory; memory is often RAG plus management.
- **Lecture 04 (Tool Use):** MemGPT and filesystem memory are tool-calling designs; memory tools are tools.
- **Lecture 05-06 (Frameworks, Design Patterns):** Reflexion, ReAct and the harness loop; compaction and context management.
- **Lecture 08 (Multi-Agent Systems):** next lecture; shared memory across agents.
- **Lecture 09 (Optimization):** compares RL with text-based optimization, which relates to AWM's in-context learning.
- **Lecture 13/15 (Evaluation):** the four benchmark desiderata mirror benchmark design principles.
- **Lecture 17 (Safety):** memory poisoning and privacy leakage.
- **Other courses:** cme295 06-ai-agents (short/long-term memory, context compaction); llm-agents-f24 and cs294-agentic-f25 (Reflexion, Voyager).

## Open Questions
- How should a system decide what to remember when future relevance is unknowable, and how can forgetting be made safe?
- When memory systems underperform long context or RAG (MemoryArena), is the cause the write policy, retrieval, or the model's use of retrieved items?
- How can procedural memory (skills, workflows) be kept fresh in dynamic environments?
- Can memory benchmarks be both realistic and verifiable, beyond multiple choice?
- How can memory writes be authenticated to resist poisoning while giving users control and privacy?
- With KV caching, how should memory rewriting be reconciled with cache-friendly prompt layouts?
- What standard cost, latency and accuracy metrics should the field adopt?
