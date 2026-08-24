---
type: Talk Notes
title: "When to Build Your Own Agent Harness"
conference: own-your-intelligence-2026 Own Your Intelligence
organization: Sequoia Capital
talk_id: "02"
speaker: Harrison Chase
speaker_org: LangChain
session_type: workshop
video: https://youtube.com/watch?v=HI2q3ci3Iuc
tags: [agent-harness, middleware, evals, observability, cognitive-architecture, llm-as-judge, data-flywheel, agents]
timestamp: 2026-08-24T00:00:00Z
---

# When to Build Your Own Agent Harness

**Conference:** Own Your Intelligence (Sequoia Capital)
**Speaker:** Harrison Chase (co-founder & CEO, LangChain)
**Video:** [YouTube](https://youtube.com/watch?v=HI2q3ci3Iuc)
**Format:** ~19 min talk + Q&A

## TL;DR
Harrison Chase decomposes an agent into three ownable parts — **harness, model, and context** — and argues that owning your intelligence means owning all three. He focuses on the harness, whose single job is *bringing context to the model at the right point in time*. Every agent today is the same simple, general architecture: an LLM running in a loop calling tools. What distinguishes harnesses is **middleware** — small hooks inserted before the agent runs, before each model call, around model calls, and around tool calls — which is how you add sandboxes, file systems, sub-agents, memory, summarization (check context length before the model call), and context offloading (dump large tool results, wrapping the tool call) without changing the core loop. The 2023–24 style of bespoke **cognitive architectures** existed because models weren't good enough to run in a loop; most of that has migrated into the harness, though highly specific flows — and customers in regulated domains like financial services who need predictability and control — still use them. His recommendation: **start with a general harness** for fastest time-to-value, then add gates and checks as you narrow on the use case. The decision rule for custom vs. off-the-shelf is **distribution**: the more in-distribution you are with what the models were trained on, the better an off-the-shelf harness works. His sharpest insight is that distribution is *nested* — legal AI is out of distribution as a whole task, but file editing inside it is very much in distribution, and OpenAI and Anthropic models were RL'd on *different* file-editing conventions. So you want a custom harness overall while keeping in-distribution sub-parts as close to the model layer as possible — implemented in Deep Agents as **model profiles** that swap edit-file implementations per model. The second half covers **evals and observability** as the engine of the data flywheel: build a benchmark for your task (Harbor is becoming the industry standard — tasks bundle a Dockerfile environment, a golden solution, a test/verifier that can run code, unit tests, or an LLM/agent judge, and an `instruction.md` prompt), track not just accuracy but latency and cost, and invest in observability because agents fail mostly from **bad context, not bad models**. The improvement recipe is: run agent → collect traces → curate → run experiments → update *any of the three parts* (harness engineering, fine-tuning, memory). He demos **LangSmith Engine**, a background coding agent over your traces that files "issue boards" with linked supporting evidence and suggested prompt/context/harness fixes — and notes they benchmark Engine against Deep Agents, Codex, and Claude Code, discovered Codex aggressively writes throwaway scripts to analyze traces, and ran a sprint to bring that behavior into Engine.

## Key Takeaways
- **An agent is three parts:** a harness that orchestrates a model and some context. Owning your intelligence means wanting to own all three.
- **Model ownership includes model switchability.** The old "cloud agnostic" idea now applies to models — you want to switch to avoid lock-in *and* to use the best model whenever one becomes available.
- **Context ownership** spans memory, semantic knowledge, and previous conversations — all of which personalize and guide the agent.
- **The harness's job is one sentence:** bring context to the model at the right point in time. It orchestrates fixed and dynamic context into the context window, gets a response, and does something with it.
- **External systems emit more context** when the agent interacts with them, which feeds back into the loop — the harness orchestrates that cycle.
- **Every agent is the same core architecture:** a request comes in, the LLM generates, the generation may include a tool call, you invoke the tool and pass the observation back. This is behind essentially every agent today — simple but very general.
- **Middleware is how harnesses differ.** Insertion points: before the agent is invoked, before each model call, wrapping model calls, and wrapping tool calls. Hooks and plugins in coding agents are the same idea under a different name.
- **What middleware buys you:** sandbox access, file system access, sub-agents, memory, summarization (before the model call, check if context is too long and summarize), and context offloading (wrap the tool call, dump large tool results).
- **Cognitive architectures were a workaround for weak models.** In 2023–24 people built bespoke step-by-step flows (deep research: generate sub-questions, fan out, execute; code review bots) because models couldn't run reliably in a loop. Much of this has moved into the harness.
- **They still have two live use cases:** very particular flows, and **predictability and control** — financial services customers shown Deep Agents react with "that's way too scary an agent for us," wanting a custom cognitive architecture they can control.
- **Recommended path:** start with a general harness (easiest, fastest time to value), then add gates and checks as you narrow in on the use case you want to be excellent at.
- **The custom-harness decision rule is distribution.** The more in-distribution you are with what the models were trained on, the better an off-the-shelf harness performs; as you move out of distribution, you'll want to tune your harness.
- **Distribution is nested — the key insight.** Legal AI is out of distribution as an overall task, but *editing files* within it is in distribution. Moreover, OpenAI and Anthropic models were RL'd on file editing in *different* ways, so each is best at editing files its own way.
- **Therefore: customize the overall harness where you're out of distribution, but keep in-distribution sub-parts as close to the model layer as possible.** Deep Agents implements this as **model profiles**, switching between edit-file implementations depending on which model is in use.
- **Off-the-shelf harnesses are model-coupled:** Claude Code / Claude Agent SDK with Anthropic models, Codex with OpenAI models.
- **Three quotes he pulls from a recent Satya Nadella piece:** create your private evals, because evals define what good looks like inside the organization; retain ownership of your organization's memory, **traces**, feedback, decisions, and institutional context; create your own continuous learning loop / hill-climbing machine so AI investments compound the value of the firm.
- **Every company building a mission-critical agent will build a benchmark for it** — to catch regressions, or to hill-climb by adjusting either the harness or the model.
- **Harbor is becoming the industry-standard open-source eval runner**, from the makers of Terminal Bench 2, now popular across domains. You run an agent against a dataset of tasks, generally in sandboxes so they can be parallelized.
- **A Harbor task has four parts:** an `environment` (a Dockerfile-defined sandbox, needed because longer-running stateful agents interact with their environment), a `solution` (golden answer for sanity-checking), a `test` (the verifier — can run code, unit tests, an LLM-as-judge, or an agent-as-judge), and `instruction.md` (the prompt given to the agent).
- **Benchmark more than accuracy** — track latency and tokens/cost too.
- **Benchmarks let you compare across harnesses, models, and reasoning efforts** on *your* task.
- **Observability is underrated for agents.** When an agent messes up, it's because an LLM call went wrong, for one of two reasons: the model isn't good enough, or **the context it received isn't good enough** — and Chase believes the second causes issues more often.
- **So instrument the context:** what went into the context window, how context accumulated, what steps ran, what tools ran, how the context got there.
- **Trajectories** — the list of messages (human message, tool calls, response) — are becoming central, but a skimmable trajectory view isn't enough; you also need a full trace you can click into.
- **The continuous improvement recipe:** build agent → run it → collect lots of traces → curate the trace data → run experiments on it.
- **Feedback comes from the environment or synthetically.** Nobody clicks thumbs up/down, so **UX design of the agent is an underestimated part of agent design** — a clever UX gets you feedback implicitly.
- **Synthetic feedback via online evaluators** run over traces. Running Opus over every incoming trace racks up a huge bill, so you want something cheap and fast: LangChain fine-tuned SLMs for this; alternatives are off-the-shelf models with custom prompting, or just code when the checks are simple. (He cites a Harvey experiment that significantly reduced LLM-as-judge cost.)
- **The curated data can update any of the three parts:** harness engineering, fine-tuning the model, or memory for context.
- **LangSmith Engine** is their automation attempt: a background coding agent with access to the LangSmith CLI (which can filter traces by feedback), given a big prompt and sub-agents, that explores trace data, identifies common issues, and creates issue boards with descriptions, links to supporting traces, and suggested changes to prompts, context, instructions, and harness code.
- **They dogfood Engine on Engine** — it hooks into Slack and sends reports about itself — and built "issue bench," a Harbor-formatted benchmark they continuously run different models and harnesses against.
- **A benchmark surfaces transferable behaviors.** Running Deep Agents, Codex, and Claude Code on issue bench revealed Codex aggressively writing itself small throwaway scripts to run against traces, which drove its strong performance; they ran a sprint on the "codexification of Engine" to bring that behavior into their core harness.
- **On whether harnesses converge:** his honest answer is "I don't know." General-purpose harnesses are now good enough for basic tasks, and the model labs seem to be converging on coding. But small, unexplained differences persist (file-editing conventions), and if one lab goes deep on, say, bio, harnesses could start to diverge. That uncertainty is precisely why evals and observability matter.

## Detailed Notes

### 00:00 — Introduction
Chase is introduced as someone first noticed on Twitter in 2022, in the GPT-3 era, as one of the first people thinking about building an entire harness around models so they act as virtual collaborators or agents rather than autocomplete. Format: ~15 minutes of content on harnesses and evals, ~15 minutes of Q&A.

### 00:57 — The three parts of an agent
When we talk about intelligence we normally mean agents. LangChain's decomposition: **a harness that orchestrates a model and some context**. If you're owning your intelligence, you probably want to own all three.

On the **model**, he defers to Lin from Fireworks on open weights, but adds an important dimension: the ability to **switch models**. He draws the analogy to being cloud-agnostic in an earlier era — you want switchability both to avoid lock-in and to use the best model whenever it's available.

On **context**, you want to own all the context your agent uses: memory, semantic knowledge, previous conversations — all of which help personalize and guide the agent as it goes.

### 02:02 — What a harness actually does
The main job of a harness is to **bring context to the model at the right point in time**. It orchestrates fixed context and dynamic context into the model's context window, shows the model something, gets a response, and does something with it. Agents need to do many domain-specific things and to interact with external systems; those systems in turn emit more context that gets fed back into the loop. The harness orchestrates all of it.

### 02:43 — The universal core loop
At its simplest, an agent is an LLM running in a loop calling tools — simple but very general. A request comes in, the LLM generates, the generation may include a tool to call, you invoke those tools, and you pass the observation back to the LLM. This is the core architecture behind pretty much every agent today.

### 03:12 — Middleware: how harnesses differ
The differences are in what you insert at different stages. LangChain is a very base, minimal harness. **Deep Agents** is their model-agnostic, more general-purpose analogue of Claude Code — it connects to file systems, has skills, and has sub-agents — and it's built on top of the same simple harness, customized via these levers.

The insertion points: run particular code snippets before the agent is invoked, before each model call, wrapping model calls, and wrapping tool calls. LangChain calls these **middleware constructs**; the hooks and plugins in coding agents are essentially the same thing — taking the base loop and adding little hooks at various points to let you customize it.

Through middleware you can give the agent a sandbox, a file system, sub-agents, and memory; add **summarization** (which slots in before the model call — check whether context is too long, and if so summarize); and add **context offloading** (a way of taking large tool calls and dumping them, which wraps the tool call). The point is that all the more advanced harnesses are running that same core loop with extra machinery layered in — and those insertion points are where you customize the harness to your domain.

### 05:41 — Cognitive architectures
The other way to customize is a more explicit cognitive architecture. This was how many people built agents in 2023–24, because models weren't good enough to run in a loop; to get particular behavior you built very bespoke architectures. His examples: a deep research flow that generates sub-questions, fans them out, and executes them; and a code review bot with very bespoke steps.

Much of this has now gone into the harness — still the same core loop, with these added as modifications. But for very particular flows, people still use cognitive architectures to guide the agent in specific ways.

His recommendation: **start with a general harness** — easiest to get started, quickest time to value — and then, as you narrow in on the use case you want to be excellent at, add more gates and checks to guide it.

### 06:55 — Custom vs. off-the-shelf: the distribution rule
A frequent question. Off-the-shelf harnesses are typically coupled to particular models: Claude Code and the Claude Agent SDK with Anthropic models, Codex with OpenAI models. He calls this a big open question in the industry, but his general answer: **the more in-distribution you are of what the models are trained on, the better the off-the-shelf harness will be.** As you move further out of distribution, you'll want to tune your harness.

### 07:34 — Nested distribution and model profiles
The subtler point: models can be **in distribution on sub-tasks of an out-of-distribution task**. Take legal AI (referencing Gabe's earlier talk, and Harvey's own harness). Legal AI as a whole task is out of distribution for the main models, but **editing files** is not — all the main models have been RL'd on it. And they've been RL'd in *very particular, different ways*: OpenAI and Claude models edit files differently in their own harnesses, and consequently each model is best at editing files its own way.

So if you're building a harness for legal AI, you'll want a custom harness overall, but you want it to use the edit-file tool that is **in distribution for the specific model you're using**. Deep Agents implements this as **model profiles**: for things that are in distribution across models, like file editing, it switches between different edit-file implementations depending on which model is being used. The general principle — customize the overall harness where you're out of distribution, but keep the smaller in-distribution parts as close to the model layer as possible.

### 09:06 — Evals and observability
As you experiment with any part of an agent — model, harness, or context — you need to know what's going on inside the system and be able to evaluate it. These tools serve custom models just as much as custom harnesses.

He cites a piece Satya Nadella wrote two weeks prior, pulling out three quotes: (1) create your private evals, because evals define what good looks like inside the organization; (2) retain ownership of your organization's memory, **traces** (his emphasis), feedback, decisions, and institutional context; (3) create your own continuous learning loop / hill-climbing machine that lets your AI investments compound the value of the firm. Together these speak to evals, observability, and the learning loop they power.

### 10:11 — Benchmarks and Harbor
Referencing Gabe's talk on building legal-domain benchmarks, he asserts that every company building a mission-critical agent will build benchmarks for it — to define and catch regressions, or to hill-climb, by adjusting either the harness or the model.

**Harbor** is becoming the industry standard: an open-source eval runner created by the makers of Terminal Bench 2 (one of the standard coding-agent benchmarks), now popular across a variety of domains. Showing Frontier Bench as an example, he notes you can compare different agent harnesses, different models, and different reasoning efforts on your task.

Structurally, Harbor is simple: you run an agent against a dataset of tasks, generally in sandboxes since there are many tasks and you want to parallelize them, with each task having its own environment.

### 11:31 — Anatomy of a Harbor task
- **environment** — defines the environment the agent runs in. Longer-running, more stateful agents need to interact with their environment, so you spin up a sandbox defined in a Dockerfile and run there.
- **solution** — a golden solution used to sanity-check; he calls it not that interesting.
- **test** — more interesting: the verifier for the agent run. Test scripts can do anything — run code, run unit tests, run another LLM as a judge, or run an agent as a judge. This is where you define how the agent is scored.
- **instruction.md** — the prompt the agent is given.

You define these bundled, sandbox-runnable tasks, run a bunch of them against agents (which are models plus harnesses), and score them.

### 12:29 — Reading the results
Showing LangSmith with its Harbor integration, he points at experiment feedback scores (here a single reward function) plus latency and tokens — because when benchmarking agents you probably care about latency and cost, not just accuracy — and drilling into a particular experiment to see the individual tasks of a Harbor dataset.

### 13:04 — Why observability matters
Observability sounds basic but he calls it really important and really underrated for agents. When agents mess up, it's because an LLM call went wrong, for one of two reasons: the model isn't good enough, or the context the LLM received isn't good enough. **He believes the second is more often the cause.** So you need good observability into what goes into the context window, how that context accumulated, what steps ran, what tools ran, and how the context got there — all essential for debugging.

He shows two views. A user-friendly one similar to what you'd see in Claude Code, hiding some tool calls (showing "seven tool calls") so you can skim. Most agent paths now come as **trajectories** — the list of messages: you type a human message, the agent makes tool calls (all messages under the hood), it responds, you type another. But a trajectory isn't enough to fully debug, so there's also a full trace you can click into to see exactly what happens inside the model.

### 14:39 — The data flywheel
Evals and observability let you set up a data flywheel and compound intelligence as users use the agent and feedback accumulates. He shows a slide a team member presented at Swyx's AI Engineer fair on a recipe for continuously improving agents: **build an agent → run it → collect lots of traces → curate the trace data → run experiments on that data.** Simple at a high level, with a lot of complexity underneath.

**Feedback** is the crucial ingredient, from the environment or from synthetic sources. From the environment: he calls **UX design of how you present the agent to users** an underestimated part of agent design — nobody really clicks thumbs up or thumbs down, but a cleverly designed UX can extract that feedback implicitly.

Synthetically: run **online evaluators** over traces to judge them. He references the Harvey experiment mentioned earlier that significantly reduced LLM-as-judge cost — running Opus over every trace entering your system racks up a big bill, so you want something cheap and fast. LangChain fine-tuned SLMs for this; you can also use off-the-shelf models with custom prompting, or just code if what you're testing is simple enough.

### 16:20 — Updating any of the three parts
Once you have curated data, you can update **any part of the agent**: the harness via harness engineering, the model via fine-tuning, the context via memory. LangChain thinks most about harness engineering (noting Trajectory speaks next on fine-tuning), but it's the same process either way — run the agent, get traces, use that data to improve the system, where "the system" is those three pieces.

### 17:18 — Demo: LangSmith Engine
Since this loop is tricky and time-consuming, they've spent months on automating it. **LangSmith Engine** is an agent that sits on top of your traces and does the curation and experimentation work, suggesting fixes to one of the three parts (mostly harness engineering).

In the demo: a LangSmith instance with incoming traces and an "Engine" tab. Engine runs in the background and creates **issue boards**. Under the hood it's a coding agent with access to the LangSmith CLI — which can filter traces by feedback and other criteria — given a large prompt and sub-agents that explore the data, identify issues, and find common patterns. Each issue gets a description, links to traces as supporting evidence, and proposed changes: simple prompt edits, context updates, instruction updates, and in this case code to add to the harness. He frames it as their attempt to automate the very simple flywheel: run agent, get traces, see patterns, fix.

### 19:19 — Q&A: Have you run Engine on Engine?
Yes — it's running, and Engine hooks up to Slack to send reports about itself; that's how they dogfood it. They also created **"issue bench"**, a Harbor-formatted benchmark they continuously run different models and harnesses against.

He highlights a benefit of having a benchmark: you can run many different harnesses on it and see what each is good and bad at. A few weeks earlier they ran Deep Agents, Codex, and Claude Code on issue bench and found **Codex doing something interesting — aggressively writing itself a bunch of small scripts to run against the traces**, which let it perform really well. They then did a sprint on what they called the "codexification of Engine," bringing that learning into the core Engine harness. The general lesson: a benchmark lets you run a bunch of different things, see how they actually perform, and pull those behaviors back into your own harness.

### 20:45 — Q&A: Will harnesses converge or diverge?
*Question: will harnesses converge into one thing that users are educated on and models are best at, or diversify so every company has its own optimized way?*

He says he's thought about this a lot (including with Eno from Factory) and his honest answer is **"I don't know."**

What he has observed: general-purpose harnesses have gotten good enough for a lot of basic tasks, at least when getting started — so he'd recommend starting with an off-the-shelf harness (Deep Agents, Codex, Claude Code). The models are now good enough, and the things learned about what makes them good — file system access, sub-agents — are good enough.

But **the more out of distribution you get, the more you'll want to customize**, and it's a scale. At the extreme end you might build a complete cognitive architecture. Another reason to do that is **predictability and control**: many financial services customers, shown Deep Agents, respond "whoa, that's way too scary an agent for us — we want a custom cognitive architecture where we can really control things." At the other end you just use an off-the-shelf harness, with hooks and middleware in the middle. A spectrum.

Then the weird part: both OpenAI and Anthropic are getting really good at coding, but they've landed on genuinely different ways of editing files — and he notes someone had benchmarked this and thought one way was strictly superior. His read is that the labs will converge insofar as they're all getting good at coding, and harnesses will converge on being good at coding if they keep down that path — but small unexplained differences persist. Those show up most concretely in small things today, but you could imagine one lab going deep on bio, making those harnesses really good at bio agent tasks, at which point harnesses start to **diverge**. Given a fast-moving space where the answer is genuinely unknown, that's exactly why evals and observability matter — you need to be able to measure it.
