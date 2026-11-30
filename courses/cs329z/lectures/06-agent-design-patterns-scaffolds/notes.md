---
type: Lecture Notes
title: "Agent Design Patterns & Scaffolds"
course: CS 329Z Engineering AI Agents
university: Stanford
lecture_id: "06"
video: https://youtube.com/watch?v=JC_pLC5EX_w
slide_url: https://web.stanford.edu/class/cs329z/slides/lecture06.pdf
tags: [agent-design-patterns, workflows, react, reflexion, codeact, context-engineering, context-compaction, observation-masking, progressive-disclosure, pi-harness]
timestamp: 2026-10-12T00:00:00Z
---

# Agent Design Patterns & Scaffolds

**Course:** CS 329Z Engineering AI Agents
**Video:** [YouTube](https://youtube.com/watch?v=JC_pLC5EX_w)
**Slides:** [PDF](https://web.stanford.edu/class/cs329z/slides/lecture06.pdf)

## TL;DR
Design patterns are reusable but "half-baked" recipes that you finish and adapt yourself. The lecture reviews workflows vs. agents (where the control flow lives), then covers Anthropic's five workflow patterns (prompt chaining, routing, parallelization, orchestrator-workers, evaluator-optimizer) with two compositions: STORM, a Wikipedia-article generator, and Archon, an architecture search over inference-time techniques. It then covers agent reasoning/acting patterns (ReAct, Reflexion/CRITIC, CodeAct, ReWOO/LLMCompiler) and context-management patterns (persistent event log, memory offloading, compaction, observation masking, context isolation). It ends with Pi, a deliberately minimal production harness, as a case study.

## Key Takeaways
- **Control flow is the dividing line.** In a workflow the program code decides what happens next, so it is predictable and easier to debug and optimize. In an agent the LLM decides, so it is more adaptable but less predictable and harder to evaluate. Real systems mix the two.
- **Five workflow patterns cover most pipelines.** Prompt chaining trades latency for accuracy, routing is an LLM acting as a switch, parallelization (sectioning or voting) is hard-wired branching, orchestrator-workers branches dynamically, and evaluator-optimizer loops on feedback. Real systems like STORM are compositions of all of them.
- **Reason before acting, and verify with the world, not with yourself.** ReAct's thought-then-action loop underpins most agents today. Pure LLM self-critique can make models worse ("LLMs cannot self-correct reasoning yet"), but Reflexion and CRITIC work because their feedback is external (unit tests, search tools).
- **Code is the right action form factor, and plans can be compiled.** CodeAct lets the model write a program that loops and calls tools, giving higher success in fewer turns than JSON or text actions. ReWOO and LLMCompiler pre-plan a tool graph (DAG), which saves tokens and enables parallel execution. Today this has been largely subsumed by code generation and parallel tool calls.
- **Context engineering has two principles: keep it focused, preserve continuity.** Drop bloat, but never lose requirements, goals, constraints and progress, and avoid needlessly invalidating the KV cache.
- **Context patterns are composable.** Event log, memory offloading, compaction, observation masking and context isolation (sub-agents, progressive disclosure) can be stacked. Observation masking is simple and cheap and performed comparably to LLM summarization in the cited study.
- **Simple harnesses suit strong models.** Pi ships four default tools (read, bash, edit, write), a ReAct loop, an event-log tree and compaction, and no permissions or sub-agents. Strong models need little scaffolding, weaker ones need more, and Pi's lack of safeguards is a real risk.

## Detailed Notes

### Why Design Patterns, and the Workflow vs. Agent Review [00:05–06:40]
- Design patterns are pervasive in software engineering (the classic ~23-pattern textbook, the singleton example). They describe how to write extensible, readable code, and the same idea applies to agent systems.
- Motivating quote: "Patterns are half-baked, so you always have to finish them yourself and adapt them to your own environment." Use them to guide thought, not as dogma.
- Asked what is stable across projects: the ReAct reasoning pattern has been persistent, and MCP is growing as the common way to structure tools. Otherwise the field is nascent and shifting.
- **Spectrum of control flow:** model (a piece you call), workflow/compound AI system (logic and orchestration live in program code, e.g. the email categorizer), agent (control flow is the AI model's responsibility, e.g. customer-service or coding agents). Plotted as predictability vs. agency: workflows are more predictable, agents more flexible but harder to evaluate and optimize.
- Summary table: control flow lives in code vs. the LLM. Workflows have fixed branches, routes and loops, whereas an agent's control-flow graph differs every run. Workflows fit tasks with clear repeatable structure, and agents fit exploration. IT-support example: classify ticket, retrieve policy, draft a reply (workflow) vs. investigate and actually resolve the ticket with tools (agent).

### Anthropic's Workflow Taxonomy [06:46–14:55]
- Source: Anthropic's "Building Effective Agents" post. Five patterns:
- **Prompt chaining** [07:55]: decompose into a series of calls, optionally with a gate (an if/else check) between steps. Email example: extract events, then pick an emoji, rather than one big prompt. It trades latency for accuracy, because two calls are usually slower than one (unless the comparison is two calls with reasoning against one without), and it helps when the task benefits from decomposition.
- **Routing** [09:16]: an LLM acts like a switch statement, classifying input and dispatching to different models, specialized models, or different prompts. It helps when categories need different handling and saves cost/time. Example: a difficulty classifier sends easy math to a small ~3B model and frontier problems to a frontier model.
- **Parallelization** [10:35]: the branching is fixed by the program, not decided by an LLM (this is the difference from routing). *Sectioning* splits independent work, e.g. a safety classifier runs alongside response generation and the response is suppressed if flagged. An LLM-judge with a 10-item rubric can score all 10 in parallel with no added latency. *Voting* runs the same input several times and an aggregator picks the answer (e.g. same solution 3 of 5 times).
- **Orchestrator-workers** [12:12]: like parallelization, but an LLM dynamically decides how many workers and which subtasks, which is useful when the number and nature of subtasks can't be anticipated (e.g. "build Photoshop from scratch" decomposed into UI, color picker, and so on).
- **Evaluator-optimizer** [14:22]: a generator and an evaluator loop until accept. It needs (1) clear, articulable feedback and (2) an evaluator LLM (or external verifier) capable of giving it. For human-preference-style criteria an LLM may lack, use a user-in-the-loop approach instead. The generator must also be able to improve from the feedback.

### Composition Example: STORM [14:55–25:11]
- STORM takes a topic (e.g. the 2024 Hualien City earthquake) and writes a full Wikipedia-style article with citations. The steps are definable, so a workflow fits.
- Outline-generation pipeline: topic, survey of related articles, identify perspectives (seismologists, geologists, politicians, residents), then for each perspective a question-asking loop with a search-backed "expert" that yields a conversation, which produces a refined outline. In parallel, a direct topic-to-draft-outline branch runs. Then the article is written from the outline and collected references.
- Pattern labeling: **orchestrator-workers** (the LLM decides how many perspectives, with a max hyperparameter), **evaluator-optimizer-like** (question/answer feedback conversation), **prompt chaining** (topic, survey, outline), and **parallelization** (the two outline branches merge).
- Q&A: the system has web access. The conversation loop has a max length, and the prompt tells the questioner to say "thank you" to end early. The extra branch exists because the multi-perspective path gives more diverse, better articles. A supervisor model grading workers could be added but wasn't, since cost is already high. Comparing multi-agent systems depends on what you optimize (a cost-accuracy Pareto curve), and multi-agent is covered in lecture 08.
- Results: baselines were direct generation, RAG, and Oracle RAG (human-used references). STORM had higher similarity to human-written articles and higher LLM-rubric scores on interest, organization, relevance and coverage.

### Archon: Architecture Search over Inference-Time Techniques [25:11–33:17]
- Inputs: target benchmarks, an inference budget, and a pool of available LLMs. Search over inference-time building blocks, using Bayesian search over candidate architectures sampled and scored on the benchmark. Output is a workflow architecture.
- Building blocks: **generator** (query to response), **fuser** (merge candidate responses), **critic** (strengths and weaknesses per candidate, evaluator-optimizer-like), **ranker** (order by likelihood of being correct; fine for a few items, fails at ~1,000), **verifier** (two calls: reason about correctness, then regenerate), and **unit test generator/evaluator** (in this paper closer to criteria such as "concise", "well explained"). Components are off-the-shelf prompted LLMs, not trained.
- Found math architecture: sample 5 responses each from GPT-4o, Llama 3.1, Qwen 2.5 and Wizard (20 candidates), Claude critiques all, Claude 3.5 Sonnet re-ranks, fusers merge groups, a GPT-4o verifier corrects, and a final fuser emits one answer. Diversity across generators is essential or the pipeline collapses.
- With larger token budgets the searched architectures outperformed o1 (then the frontier) on math. The instructor notes Archon would suit more defined workflows than math and does not claim this is how to do math.
- Recap: workflows are simpler to reproduce and debug than agents, and real ones are compositions.

### Agent Reasoning/Acting Patterns: ReAct, Reflexion, CRITIC [33:40–45:29]
- Agent = LLM call, environment interaction, feedback, LLM decides when to stop. Design question is how it reasons and interacts.
- **ReAct** [34:06]: "chain of thought for agents". On the Apple Remote question, direct answer (iPod), CoT-only, and act-only all fail, while ReAct (thought, search "Apple Remote", find Front Row, reconsider, search "Front Row software") reaches the correct answer (keyboard function keys). The original paper found prompting-only ReAct got worse relative to baselines at scale (540B model's parametric knowledge won on that dataset), but **fine-tuning** on ReAct trajectories made it very strong, and post-training for agentic behavior is now standard. The ablation shows reasoning before acting improves accuracy, and thoughts-before-actions remain common.
- **Reflexion** [37:38]: an actor LLM produces a trajectory, an evaluator scores it (e.g. unit tests for code), a self-reflection LLM writes what went wrong, and both trajectory and reflection go into long-term (episodic) memory for later attempts. Example: a parentheses-validity coding task where the first attempt only counted parentheses and the reflection prompted checking the matching. Accuracy rises across trials, and the ablation shows the reflection itself helps, not just stored past trajectories. It is all prompting, with no sophisticated harness.
- **Limits of self-reflection:** "Large Language Models Cannot Self-Correct Reasoning Yet" shows intrinsic self-correction loops lowered accuracy on GSM8K and CommonsenseQA for capable models with proper baselines. Reflexion avoids this via external feedback. The finding predates reasoning models that self-correct inside their reasoning trace, so today self-reflection is built into the model. Benchmark it before adding an explicit step.
- Q&A on project design: some choices are baked into the model, so ablate them (try non-reasoning models), set up evals and data first, and let coding agents help you try many variants.
- **CRITIC** [44:37]: makes the verifier agentic with tools (search, etc.). CRITIC without tools (reflection-like) is much worse than with tools, with an oracle as the upper bound. External verification beats self-reflection.

### Agent Reasoning/Acting Patterns: CodeAct, ReWOO, LLMCompiler [45:29–55:35]
- **CodeAct** [45:29]: code is the form factor for actions. Example: find the cheapest country to buy phone "CodeAct1" using tools like lookup rates, convert, tax, estimate final price, lookup phone price, estimate shipping. With JSON/text actions the agent makes many sequential calls, reasoning over each country. With CodeAct it writes one program that loops over countries, calls the tools, and uses Python's `min` (answer: Japan, $904). It is still ReAct-style, and if the program is insufficient it writes more code. Result: higher success rate and fewer turns than JSON or text across tested models (with one exception on turns for text-davinci-003).
- Q&A: to avoid exposing too many tools, use **progressive disclosure** (covered later).
- **Plan then execute** [49:12]: planning turns agent execution back into a workflow.
- **ReWOO (Reasoning WithOut Observation)**: the planner emits the whole tool plan up front with variable references (output of step 1 feeds step 2), a worker executes it without an LLM in the loop, and a solver produces the final answer from the trajectory. Example: HotpotQA-style "which cognac house makes the main ingredient of a given drink" (a multi-hop lookup). It uses fewer tokens and gets higher accuracy than ReAct.
- **LLMCompiler**: a planner builds a DAG of tasks (e.g. fetch both market caps, compute, then an LLM call), executes in **parallel**, and **dynamically replans** if an external verifier fails. It reduces latency while preserving accuracy.
- This has largely been superseded by code generation and parallel tool calling, but planning remains important, and generated workflows are still used for sub-agent orchestration (e.g. Claude Code's dynamic workflows).

### Context Engineering Principles [55:35–58:49]
- Beyond the loop, the LLM input must be assembled by a context manager. Prompt engineering (2022-23) has given way to **context engineering**: choosing among many docs, tools, instructions and domain knowledge and fitting them into the window.
- Long-context studies (needle-in-a-haystack) show facts in the middle or deep in long contexts become unusable past a threshold. Even the best models do better with good context engineering.
- **Keep it focused:** only what the task needs. The full history is bloat and degrades performance.
- **Preserve continuity:** manipulation must keep requirements, goals, constraints and progress. In practice also **preserve the KV cache**, because reshuffling earlier context invalidates it and slows inference (lecture 02).

### Context Management Patterns [58:49–01:12:07]
- **Persistent event log (OpenHands)** [59:07]: the project is from CMU (Graham Neubig). Every user message, agent action, observation and tool response is appended as a tagged event (source, content, rendering details). For each LLM call the input is rebuilt: take the event list, filter to LLM-convertible events, group actions, convert to messages. The log is immutable and append-only, so cutting or compacting only changes the rendering, not history. It also enables hooks for external observers.
- **Memory offloading (MemGPT)** [01:01:48]: write facts to memory or files so they can be pruned from context and retrieved via tool calls or RAG. Example: the agent remembers the user's birthday (February 7) and boyfriend James and recalls it later. Covered in lecture 07.
- **Compaction** [01:03:23]: simplest form sets the context limit below the model's real limit and has the model summarize the reasoning-action-observation history. A richer form makes compaction agentic (tools to search for what to keep), at the cost of the user waiting while it runs.
- **Observation masking** [01:04:39]: from "The Complexity Trap" paper, which argues compaction is more complex than needed. Observations (web pages, code output) are the main budget driver, especially in coding agents, while reasoning and actions are a small sliver. Truncate or delete old observations after the agent has acted on them (e.g. after 10 turns). It composes with the event log. It breaks the KV cache each time, so mask in batches (every 5-10 turns) and re-prefill. Cost vs. solve-rate curves show it roughly matches LLM summarization (sometimes slightly better) and is purely programmatic with no summarization latency. Stack with compaction if you still hit the limit.
- **Context isolation** [01:07:30]: *sub-agents* flood their own context with search and reasoning and report back only a brief summary to the orchestrating agent. *Progressive disclosure* exposes tools and context later as needed, e.g. **skill files** (a PDF-processing skill with instructions and code loaded only when a PDF is encountered).
- Q&A: skills vs. tools. Tools act on the environment. A skill injects instructions into context and the agent still calls tools. Skill names or locations sit in the system prompt (so they survive compaction), but their contents load only on demand.
- Strategies are compatible (offload then compact, event log plus masking). LangChain's taxonomy: write, select, compress, isolate context.

### Case Study: Pi [01:12:07–01:16:40]
- Pi is a minimal harness: "adapt Pi to your workflows, not the other way around," with many community extensions. It lacks sub-agents, permission checks, plan mode, to-do lists and background bash.
- Built-in tools include read, write, edit, bash/PowerShell, grep, find, ls, but only read, bash, edit and write are enabled by default. Everything else is a subset of bash, and a bash call can act like CodeAct.
- Loop: ReAct-style reasoning before JSON tool calls. Context is a tree (event-log-like), so you can roll back to a prior point and branch.
- Context management: event log converted to LLM input, progressive disclosure via skill files, and standard compaction (a cutoff at a "first kept entry", with earlier entries summarized and later turns kept verbatim, giving system prompt + summary + verbatim tail).
- Safety: runs with process permissions, with no prompts, effectively always auto mode.
- Q&A: it works well because models are now so good that heavy scaffolding is unnecessary, and building simple and extending as needed is a good pattern. Safety is where it is "actively bad." Strong models need simple harnesses and weak models need better ones, which is a testable trade-off.

## Notable Quotes
- "Patterns are half-baked, meaning you always have to finish them yourself and adapt them to your own environment." [00:53]
- "You can almost think of this as chain of thought for agents." (on ReAct) [34:28]
- "It's the reflection that helps, not just the past trajectory." [40:17]
- "The best models need a very simple harness, but bad models need better harnesses." [01:16:16]
- "The reason Pi is surprisingly as good as it is, I think, is the underlying models have gotten so good that building all of these fancy things around them has started to become unnecessary." [01:15:34]

## Concepts Introduced
- [[Prompt Chaining]] — decompose a task into sequential LLM calls with optional gates
- [[Orchestrator-Workers]] — an LLM dynamically spawns and delegates to workers
- [[Evaluator-Optimizer]] — generate, critique, and loop on feedback
- [[STORM]] — multi-perspective Wikipedia-article generation workflow
- [[Archon]] — architecture search over inference-time techniques
- [[ReAct]] — interleave reasoning and acting, like chain of thought for agents
- [[Reflexion]] — LLM-written reflections stored as episodic memory
- [[CodeAct]] — executable code as the agent's action space
- [[ReWOO]] — plan the full tool graph before observing results
- [[LLM Compiler]] — DAG planning with parallel execution and replanning
- [[Context Engineering]] — curating what enters the window: keep focused, preserve continuity
- [[Persistent Event Log]] — append-only event history from which LLM input is rebuilt
- [[Observation Masking]] — truncating old tool outputs instead of summarizing
- [[Context Isolation]] — sub-agents and progressive disclosure to keep contexts small
- [[Pi Agent Harness]] — minimalist ReAct harness with four default tools

## Connections to Other Lectures
- **Lecture 05 (Frameworks & Orchestration):** the workflows-vs-agents distinction and orchestration patterns recapped here.
- **Lecture 02 (LLMs for Builders):** prompt vs. context engineering, long-context degradation and KV-cache behavior.
- **Lecture 04 (Tool Use & Function Calling):** CodeAct and ReWOO are alternative designs for tool-call actions.
- **Lecture 07 (Agent Memory Architectures):** memory offloading (MemGPT) and the write/select parts of the context taxonomy continue there.
- **Lecture 08 (Multi-Agent Systems):** orchestrator-workers, sub-agent isolation and benchmarking multi-agent systems.
- **Lectures 13/15 (Evaluation, LLM-as-Judge):** evaluator-optimizer and judge rubrics parallelized across items.
- **Other courses:** cme295 lecture 06 (ReAct, context compaction, Pi), llm-agents-f24 and llm-agents-sp25 for ReAct/Reflexion, and cs294-agentic-f25 for agent patterns.

## Open Questions
- When is an explicit self-reflection or verification step still worth adding on top of reasoning models, and how do you ablate it cleanly?
- How should compaction frequency be chosen against KV-cache invalidation cost?
- Does the observation-masking vs. summarization parity hold across tasks beyond coding?
- Can architecture search (Archon-style) find good workflows for open-ended agentic tasks rather than math/code benchmarks?
- How much scaffolding and safety does a given model need, and where does a minimal harness like Pi become unacceptable?
