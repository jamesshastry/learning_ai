---
type: Lecture Notes
title: "Frameworks & Orchestration"
course: CS 329Z Engineering AI Agents
university: Stanford
lecture_id: "05"
video: https://youtube.com/watch?v=q0Q-Hy8TTps
slide_url: https://web.stanford.edu/class/cs329z/slides/lecture05.pdf
tags: [agent-frameworks, dspy, langgraph, temporal, agent-harness, orchestration, observability, prompt-optimization, workflows, best-practices]
timestamp: 2026-10-07T00:00:00Z
---

# Frameworks & Orchestration

**Course:** CS 329Z Engineering AI Agents
**Video:** [YouTube](https://youtube.com/watch?v=q0Q-Hy8TTps)
**Slides:** [PDF](https://web.stanford.edu/class/cs329z/slides/lecture05.pdf)

## TL;DR
A hands-on survey of the libraries used to build and run agent systems, organized along the spectrum of agency (model, workflow, agent) with reliability and observability tooling layered on top. The instructor live-codes one running example, a calendar assistant that extracts events from emails, in DSPy (signatures, modules, optimizers) and LangGraph (state, nodes, conditional edges), and builds a tool-using agent in each with one or two lines. The lecture then surveys open-source agent harnesses (Mini SWE-Agent, OpenHands, Pi, OpenClaw, Meta-Harness), shows Temporal for durable execution and retries, and mentions MLflow, LangSmith and Langfuse for tracing. It closes with best practices: keep it simple, make failures observable and recoverable, ground decisions in custom evals, and understand what the abstractions hide.

## Key Takeaways
- **Engineering an AI system needs three pillars, not one.** The system (model, compound system or agent), the data (training data, rollouts, demonstrations, feedback) and the evaluation/metric (pass rate, exact match, LLM judge, cost/latency). You can throw an agent together without data or evals, but you cannot engineer one that way.
- **Frameworks are positioned by where control flow lives.** In a workflow, the program holds control flow and the model is one step. In an agent, the model decides which tool or call comes next. Model APIs (OpenAI, Anthropic, LiteLLM), workflow libraries (DSPy, LangGraph), agent libraries and harnesses, reliability tools (Temporal) and observability tools (Langfuse, MLflow) each sit at a different point.
- **DSPy treats an LLM call as a typed function.** A signature states typed inputs and outputs, a module (Predict, ChainOfThought, ReAct, RLM) says how to fulfil it, and an optimizer rewrites the prompt from data and a metric. In the demo, GEPA lifted Gemma 3 12B from 55% to 100% on held-out event extraction by changing only the instruction.
- **LangGraph treats a workflow as a state machine.** Nodes are functions that read and write a shared state, edges define control flow, and conditional edges (a routing function returning the next node name) give branching. A prebuilt `create_agent` gives the model-tool loop.
- **A harness is a bundle of design choices, and the choices matter.** Tools, context handling, shell state, stopping rules and memory all differ across harnesses, and Terminal-Bench scores change with harness as well as model. Meta-Harness goes further and lets an LLM write its own harness.
- **Long-running agents need durable execution and telemetry.** As task horizons grow, a crashed machine fails the whole task. Temporal splits code into retryable activities and workflows backed by a server that stores execution history. Tracing tools surface errors, tokens, latency and eval scores.
- **Start simple, evaluate on your own domain, and know what is underneath.** Use a workflow before an agent, a trained model before a workflow if you have the data, and a custom eval rather than headline benchmarks. Abstractions hide details, add dependencies, and make failures harder to localize, so read the traces and the prompts.

## Detailed Notes

### What It Means to "Engineer" Agents; the Framework Landscape [00:05–09:02]
- Framing: the PyTorch analogy. Writing backprop by hand in NumPy needs all the derivative math. In PyTorch you write the forward pass and call `loss.backward()`. The math is still there and still worth understanding, but frameworks abstract it. The course mostly implements system details, while this lecture teaches the abstractions.
- Learning objectives: identify common agent-engineering frameworks, relate their abstractions back to the underlying system designs from earlier lectures, and assess tools for orchestration and reliability. A Jupyter notebook (about $1 or less of OpenRouter credit) accompanies the lecture.
- **Three pillars:** system (language model, compound AI system/workflow, agentic system), data (training data, rollouts, demonstrations, human feedback) and evaluation + metric. The course schedule is roughly this split, with lectures still in the "system" part.
- **Spectrum of agency:** model (a small part of a larger system) to workflow/compound AI system (several model calls, loops, routing, all decided by program code) to agent (the model decides tool use and further model calls). What changes along the axis is where control flow lies.
- Tooling by layer: OpenAI API, Anthropic API, LiteLLM for calling models; DSPy and LangGraph for workflows (both can also build agents); dedicated agent libraries and harnesses; Temporal for reliability; Langfuse and MLflow for observability.
- Q&A: observability versus reliability is a blurry taxonomy. Observability tools surface traces and errors to you, while reliability tools also heal automatically (if a process crashes it comes back). The instructor justifies the choice of libraries by GitHub popularity and job listings that name DSPy and LangGraph.

### DSPy Signatures [09:05–20:14]
- **Three core ideas:** signatures (what the model sees: strict input/output contracts), modules (how inference is done; compose signatures and program logic into callable functions) and optimizers (automatically improve prompts and weights). The instructor discloses he worked on DSPy.
- A string signature `message -> response` with `dspy.Predict` gives a chat. A sentiment signature without types returned inconsistent casing ("positive" vs "NEGATIVE"), motivating typed outputs.
- **Typed signature:** `sentiment` as a `Literal` of positive/negative/neutral plus a `float` confidence returned e.g. positive at 0.98 and negative at 0.9.
- **Class-based signatures** for event extraction from an email: fields for event name, date, start time (with a hint such as "use a 24-hour clock"), and duration in minutes, with `str | None` for optional fields. The date type comes from Python's datetime package, so DSPy adapts model output to arbitrary types.
- **Adapters** turn the signature deterministically (not via an LLM) into a prompt listing input fields, output fields and format, then parse and validate the response. The chat adapter is tried first, then the JSON adapter falls back, custom adapters are possible, and DSPy errors if all fail.
- Only field names, types, and optional descriptions tell the model what to put in a slot. If an email has two dates and the signature does not say which, the model has only the word "date." The class **docstring becomes the system prompt**, so a rule like "if there are multiple dates, pick the first" goes there. An audience member noted this blurs documentation and executable code, and the instructor agreed it is an unusual decision. Rationale offered: one system prompt per module, structurally enforced.
- Advice: put what is essential in the docstring and let the optimizer find the small details.

### DSPy Modules and Composition [20:15–26:28]
- **ChainOfThought** is the same signature with an added `reasoning` output generated first. Output field order matters, since reasoning precedes the answer fields.
- A second signature picks one emoji for an event name (dentist gives a tooth).
- **Composing modules:** a `dspy.Module` holds `self.extract` and `self.pick_emoji` (both ChainOfThought) and defines a `forward` method (named after PyTorch). It extracts details, returns `event=None` ("no event found") if name, date or start time is missing, otherwise picks an emoji and calls a tinycal calendar SDK (a small app Claude generated for the demo) with a default of one hour. This is a workflow: orchestration is ordinary Python.
- Running it on a Friday-10:00 meeting email added the event to the calendar, and an email with no event returned None.

### DSPy Optimizers [26:30–35:40]
- **Setup:** can a small open-weights model do the extraction? There are 50 synthetic emails with gold labels, converted to `dspy.Example` (input field `email`) and split 30 train / 20 test. This is the "data" pillar.
- **Metric:** a function taking gold, prediction (and optional trace) and returning a float. Here it is exact match on date, start time and duration (event name ignored), computed with Python's `all`. It can also return plain-text feedback describing what was wrong, which helps the optimizer. `dspy.Evaluate` runs it over the test set with threads and a progress bar.
- **Results:** GPT-5.4 Nano scored 100% on the 20 test emails. Gemma 3 12B (a small model on OpenRouter) scored 55% (11/20). After the **GEPA** optimizer, which rolls out many times, reflects, and rewrites the prompt (algorithm deferred to a later optimization lecture), Gemma reached 100% on the test set. Only the instruction changed, and the new instruction spelled out the format and output fields. It did not insert examples, though other DSPy optimizers use in-context examples.
- Q&A: cost is on the order of a million tokens or more depending on budget (hundreds of runs), paid once. Train/dev/test discipline still applies. DSPy caches LM calls on disk, so reruns are deterministic only with the cache. You can write your own docstring prompt and the optimizer starts from it. A teacher model is specified for the optimizer (GPT-5.4 Nano here). Weird optimized prompts have happened (a math optimization produced a Star Trek captain persona that worked), so make sure the metric is not hackable.

### DSPy Agents: ReAct and RLM [35:42–42:20]
- A workflow keeps orchestration in Python. For model-driven control flow use `dspy.ReAct` with a signature `request -> summary` and the tinycal tool functions: one line builds the agent. Request: schedule a 30-minute coffee with John on October 7 in the afternoon and put a book emoji on lectures. It made the calls and the calendar updated.
- **RLM (Recursive Language Model)** in DSPy handles very long inputs. The 50 emails are joined into one `inbox` variable and the model gets a code environment (REPL) where it treats the prompt as a variable and runs code such as grep on it, rather than reading all of it. The question was which events are in the Gates Building and on what dates.
- ReAct (thought, action, observation) was introduced in lectures 1 and 2 and will be revisited in lecture 6. **Summary:** signatures define contracts, modules (Predict, ChainOfThought, BestOfN) fulfil them, optimizers improve prompts or weights, and `dspy.ReAct` / `dspy.RLM` supply agent modules.

### LangGraph [42:21–54:32]
- **Concepts:** shared state (an object the graph modifies, often message history for agents), a start and end node, nodes (functions reading and writing state), and edges (control flow), some conditional (dashed in the diagram). A LangGraph agent is an LLM node and a tools node looped until end. Instructor says it sits between DSPy and orchestration libraries.
- **Simple graph demo:** the same event extractor, using `llm.with_structured_output(EventDetails)`. State holds `email` and `details`. The extract node reads `email` and writes only `details`, and LangGraph updates just that field. Add node, add edges start to extract to end, `compile`, then visualize. It always follows one path.
- **Conditional edges:** a calendar state (emoji, status) and nodes `pick_emoji` (LLM call) and `add_to_calendar` (tinycal). A route function takes state and returns the next node name: pick_emoji if name, date and start time exist, else END. The result is the same program as the DSPy module. A dentist email was added, and an OpenRouter-credits email was not.
- **Agents:** `create_agent(llm, tools)` from langchain.agents gives a model-tool loop (probably ReAct underneath). "Move my coffee with John 30 minutes later" worked, and the calendar showed 3:30-4:00.
- Q&A: LangGraph's value is orchestration. Nodes can be retried, it aids observability, a state machine is a good way to think about problems, and nodes can run on different machines. It does not (to the instructor's knowledge) have optimizers. DSPy calls can be a node in a graph, and the two compose. Different nodes can use different LLMs. A "deep agents" package extends beyond the plain model-tool loop. For massive data processing the instructor would lean on LangGraph for distributed graph orchestration but would not pick on structured-output strength. Summary: DSPy is built around Python control flow plus prompt optimization, LangGraph around robust graph-structured control flow.

### Open-Source Agent Harnesses [54:34–01:02:17]
- **Harness** (from lecture 1): everything around the LLM except the external environment (planning, memory, tools, context management). Design choices: tools, memory/context management, tool execution, how results re-enter context. A good harness balances task success, cost, latency and user control, depending on the use case.
- **Mini SWE-Agent:** bash is the only tool, history is fully linear (every step appends to messages), and each action runs in a fresh `subprocess.run` rather than a stateful shell, which eases Docker-based evaluation.
- **OpenHands:** stores each step as an event (one JSON file per event on disk) and rebuilds messages from the events, keeps a persistent tmux terminal (cd, env vars, virtualenvs carry over), and a stuck detector ends the run after 4 repeats of the same action and result.
- **Pi Agent:** four tools (read, write, edit, bash), system prompt under 1,000 tokens, no permission system, history stored as a branchable tree, deliberately no plan mode or sub-agent tool.
- **OpenClaw:** a heartbeat turn every 30 minutes (replying NO_REPLY to stay silent), one long-lived Gateway process owning all chat channels, identity built from Markdown files (AGENTS.md, SOUL.md, IDENTITY.md, USER.md, MEMORY.md), and a 3 AM job that moves notes worth keeping into MEMORY.md.
- **Harness matters:** a figure (from an Arena blog on the "harness tax") shows Terminal-Bench success varies across Pi, Codex and Claude Code for the same models.
- **Meta-Harness** (arXiv 2603.28052): an LLM writes its own harness code, optimized against downstream evals, and improves on Terminal-Bench 2. The instructor cautions the comparison with Claude Code is unfair because it optimizes on Terminal-Bench tasks while Claude Code targets everything. Homework 1 has students build an agent harness (required tools, context, memory).
- Q&A: using a subscription instead of API calls works with Claude Code itself, while third-party harnesses may violate provider terms.

### Orchestration and Telemetry: Temporal and Observability Tools [01:02:18–01:07:45]
- **Why:** the METR time-horizon plot shows LLMs solving longer tasks (measured in human time, not model time). Agents run long, so the infrastructure must survive machine failures, and logs help debug long processes. These are software-engineering lessons carried over.
- **Temporal execution model:** client code and a server. **Activities** are functional units that can fail, and **workflows** link activities. Separate **workers** execute activity and workflow code. The server holds activity and workflow queues (task queue) and stores execution history and state.
- **Demo (output only, no time for code):** the calendar program rewritten in Temporal, viewed in the local web UI (localhost:8233). In a flaky-worker run, extract succeeded, pick-emoji was retried three times (about two seconds) before add-to-calendar completed. The event history and timestamps made the run debuggable.
- **Other observability tools:** MLflow (inputs/outputs and executed steps), LangSmith (LangGraph ecosystem; tokens, latency, eval scores) and Langfuse (reliability and cost over time).
- **Recap:** orchestration keeps agents reliable, observability enables debugging, and evals, monitoring and durable execution separate engineering from merely building agents.

### Best Practices and Challenges [01:07:45–01:17:05]
- **Keep it simple:** a workflow is more reliable and debuggable than an agent. "Add every email to my calendar" is a workflow; "manage my calendar" is more open-ended. Choose tools carefully, and with enough data you may go all the way left to a fine-tuned model (e.g., information extraction).
- **Make failures observable and recoverable:** trace model calls, tool calls, state changes and errors, set timeouts, retry limits and execution budgets, log outputs. Raising a tool error back to the agent so it can retry is one recovery mechanism (Claude Code does this). **Shepherd** (arXiv 2605.10913) uses a meta-agent as the observability layer that can intercept a buggy tool call and fork a retry branch, and shows better coding-benchmark performance than without it.
- **Run evaluations:** evals ground design decisions and enable optimization (the exact-match metric above). Build the eval early (proposal included). Choose metrics wisely (accuracy, cost, latency). Test diverse cases, edge cases and failure scenarios. For a specialized agent, build a custom domain eval (e.g., a calendar eval) instead of climbing SWE-bench, unless the product is a general coding harness.
- **Challenges:** abstractions move you from system details, so know what is under the hood. Failures are hard to localize across dozens of model calls, so read traces (agents can help). Frameworks add dependencies that must be maintained for years (the three shown are actively maintained). A cited blog post's headline is "show me the prompt."
- **Recap cycle:** build, run, evaluate, improve. Start simple and justify complexity, design for failure, decide with evidence, and understand the whole system.

## Notable Quotes
- "The control flow lies in the program... And then, finally, all the way to the right, we have agents. And here, the control flow is in the AI model, itself." [04:50]
- "You could have written this all by hand and put all the details into your docstring there. But instead, we let the optimizer figure it out." [32:11]
- "Setting up evals, monitoring durable execution, that's the things that separate building agents from engineering agents." [01:07:35]
- "Don't try to show that your agent is really good at SWE bench because that's not what matters. That's not what you're using your agent for." [01:13:26]
- "Don't just think that the first system you build is going to be the one that you should ship." [01:15:52]

## Concepts Introduced
- [[DSPy]] — declarative framework for LLM programs built from signatures, modules and optimizers
- [[Signatures]] — typed input/output contracts that DSPy compiles into prompts via adapters
- [[DSPy Module]] — callable unit (Predict, ChainOfThought, ReAct, RLM, or a custom `forward`) that fulfils a signature
- [[DSPy Adapter]] — deterministic layer that turns a signature into a prompt and parses and validates the output
- [[Prompt Optimizer]] — algorithm (e.g., GEPA) that rewrites instructions from data and a metric
- [[LangGraph]] — graph framework with shared state, nodes, and (conditional) edges
- [[Conditional Edge]] — edge whose routing function chooses the next node from the current state
- [[Spectrum of Agency]] — model, workflow, agent axis defined by where control flow lives
- [[Compound AI System]] — program that strings several model calls, tools and logic together
- [[Recursive Language Model]] — model that handles long inputs by treating the prompt as a REPL variable
- [[Agent Harness]] — everything around the LLM besides the environment, and its design trade-offs
- [[Meta Harness]] — LLM-written harness optimized against downstream evals
- [[Temporal Workflow]] — Temporal's unit linking activities, with server-side history and retries
- [[Durable Execution]] — execution that survives failures by persisting state and retrying
- [[Agent Observability]] — tracing, logging and monitoring (MLflow, LangSmith, Langfuse)
- [[Custom Domain Evaluation]] — building an eval for your own task rather than climbing headline benchmarks

## Connections to Other Lectures
- **Lecture 1 (Foundations & Landscape):** source of the harness diagram and the ReAct introduction, and of the agency spectrum.
- **Lecture 2 (LLMs for Builders):** RLM and the Terminal-Bench harness comparison figure were first shown there.
- **Lecture 4 (Tool Use & Function Calling):** tinycal tools are plain functions with typed signatures handed to ReAct or `create_agent`.
- **Lecture 6 (Agent Design Patterns & Scaffolds):** returns to ReAct in depth.
- **Lecture 7 (Agent Memory):** harness memory choices (OpenClaw MEMORY.md, OpenHands event store) preview it.
- **Lecture 9 (Optimization):** explains how optimizers such as GEPA work.
- **Lectures 13 and 15 (Evaluation, LLM-as-Judge):** expand the "run evaluations" advice and metric design.
- **Other courses:** cme295 lecture 06 (AI agents, harnesses, ReAct), cs294-agentic-f25 and llm-agents-f24 for agent frameworks and compound AI systems.

## Open Questions
- How do optimizers like GEPA avoid overfitting a weak or hackable metric, and how should the optimization budget (about a million tokens) be weighed against gains?
- When does LangGraph's graph structure beat plain Python control flow, and can LangGraph gain optimizers or compose cleanly with DSPy?
- How much of harness quality is the model versus the harness, and can Meta-Harness-style search generalize beyond the benchmark it is tuned on?
- Where should the line sit between automatic recovery (Temporal retries, meta-agents) and surfacing failures to a human or the agent?
- How do you pick a framework you can trust to be maintained for five to ten years?
