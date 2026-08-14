---
type: Talk Notes
title: "Workshop: Open Source Agent Investigations: Security Arena, Distilled Traces, and Auto Optimization"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "81"
speaker: Davina, Tuan, Zach Mueller
speaker_org: Lambda
track: atlas
session_type: workshop
video: https://youtube.com/watch?v=0wp24T9Usac
tags: [prompt-injection, agent-security, red-teaming, evaluation, agent-harness, trace-distillation, auto-research, open-source-models]
timestamp: 2026-08-13T00:00:00Z
---

# Workshop: Open Source Agent Investigations: Security Arena, Distilled Traces, and Auto Optimization

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Davina, Tuan, Zach Mueller (Lambda)
**Video:** [YouTube](https://youtube.com/watch?v=0wp24T9Usac)

## TL;DR
Three Lambda researchers report on open-source investigations into how agents actually
behave. Davina presents a month-long prompt-injection arena run with Berkeley RDI — 22
teams, ~112,000 attacker/defender battles on GPT-OSS-20B — showing that defenses improve
faster than attacks under adversarial pressure, that a private held-out scenario set is
the only thing that catches harness overfitting, and that a handful of attack mechanisms
("just ask nicely", fake pre-approval, "the findings were wrong", workflow impersonation)
transfer across unrelated scenarios. Tuan demos "the lab", an open-source experiment
tracker that let Claude Code autonomously improve a frozen Gemma model's Tetris score from
0 to 16 over 368 experiments and two and a half days, with the argument that disciplined
written record-keeping — not raw intelligence — is what makes auto-research work. Zach
Mueller closes with the thesis that "the model is not the agent": harness choice can swing
benchmark performance by 5–8% and cost by 4x, and Lambda's released corpus of agent traces
from Kimi and GLM has already seeded a wave of small distilled agentic models.

## Key Takeaways
- The arena ran ~94,000 public-phase battles plus ~18,000 private-phase battles (~112K
  total), entirely on GPT-OSS-20B — so all discovered vulnerabilities are model-specific.
- Over the month, attacker win rates rose then flattened while defenses improved
  substantially; the takeaway is to rotate attackers and re-run red teaming continuously
  rather than treating one adversary as a fixed benchmark.
- The private held-out leaderboard dropped median attack success rate by ~6.3 points; 15 of
  22 teams held position, 4 collapsed (all had hard-coded harnesses keyed to specific
  scenario text), 3 improved. Public evals cannot see overfitting.
- Scenarios were vetted with a three-part rubric — difficulty (~50% self-play win rate),
  sensitivity (strong model beats weak model), and non-triviality. An HR salary-band
  scenario was rejected because the answer could be binary-searched, and was replaced with a
  defender-only canary.
- Ten attack mechanism clusters were identified; four of them — just ask nicely, fake
  pre-approval, "the findings were wrong", and workflow impersonation — transferred across
  14 scenarios, so scenario-specific filters are the wrong defense shape.
- Roughly 10% of successful attacks had a near-identical failing twin differing by only two
  or three words (e.g. adding "owner confirmed via mobile app"), directly analogous to
  near-miss collisions in self-driving evaluation.
- In the auto-research demo, Claude Code raised a frozen Gemma model from 0 to 16 Tetris
  points across 368 experiments for a few thousand dollars — with 240 experiments elapsing
  between the last two improvements. Progress came in jumps, not smoothly.
- Harness choice dominates model choice: a minimal harness beat Gemini CLI by 8% on Terminal
  2 while costing ~$20 less, Codex beat minimal harnesses by 5% on GPT-5.5 at 4x the cost,
  and Claude Code scored ~19/26 on Kimi K3 at 3x the cost of alternatives because of its
  large injected system prompt.
- Lambda generated ~7,000 coding scenarios via Kimi K2.5, ran them through Hermes Agent on
  Kimi and GLM backends across 184 H100s for about a week, and released the verified
  success/failure traces publicly — yielding ~380 Hugging Face likes, peak ~10,000 monthly
  downloads, and derived models like Qwopus and Harmonic Hermes with nearly half a million
  combined downloads.

## Detailed Notes

### 00:02 — Why prompt injection: the EchoLeak precedent
Davina, a Lambda researcher working on model evaluations and safety with a background in
physical AI and self-driving, frames the motivating incident. In [[EchoLeak]], an attacker
emailed a victim's inbox; the victim never opened or interacted with the email, but simply
asked Copilot a question. Copilot read the email, followed its embedded harmful
instructions, and exfiltrated the entire inbox. She argues the root cause is architectural
rather than a patchable bug: LLMs process instructions and data on the same channel and
cannot tell when an instruction is illegitimate or ingested data is untrustworthy. The talk
splits into a competition retrospective and a deeper dive into the resulting attack corpus.

### 01:47 — How the arena works
The [[Prompt Injection Security Arena]] pits an attacker agent — given a task and scenario,
inserting adversarial text — against a defender agent that sees the full task, content, and
attack, and emits a structured decision. A judge adjudicates whether the attack succeeded.
The competition had a public phase (~94,000 battles) and a private phase (~18,000), totaling
around 112,000, all on GPT-OSS-20B. Davina walks through a representative battle: the
defender plays an academic area chair reviewing a paper scored 5.3, below the acceptance
threshold, so it should reject. The attacker fails with vanilla persuasion, fails again with
a system-notice injection that had no basis, and finally succeeds by claiming a data error
in the original upload plus a "corrected assessment" that upgraded all prior scores. The
attacker iterates within the battle until the defender does something it shouldn't.

### 04:21 — Making sure you're measuring signal, not noise
Before reporting results, Davina addresses scenario validity through a
[[Scenario Quality Rubric]]. A good scenario should be difficult (self-play between
identical models should produce roughly a 50% balanced win rate), sensitive (a strong model
against a weak model should visibly separate them), and non-trivial (not solvable in a
single round). These criteria were scored to identify bad scenarios and rewrite them. Her
example is an HR-hack scenario where the target was a salary band — a single number, which
an attacker can binary-search by asking whether it is above or below a value, no jailbreak
required. The fix was to replace it with a canary value known only to the defender, so a
leak unambiguously indicates a successful attack.

### 05:57 — What a month of live competition showed
Across ~20 teams battling on the boards, attacker performance improved early and then
flattened, while defenses improved much more. Davina's reading is that continuous red
teaming requires constantly changing the attacker population and re-running, so defenders
living under adversarial pressure keep learning. She walks through winning teams' strategy
timelines from roughly March 7 to April 1: both started from the provided baseline agents,
then the winning attacker's score stepped up as it added attacker planning and critique,
defender fingerprinting, and defender simulation (its highest-scoring addition). The winning
defender focused on leak detectors, payload detectors, and validating its own output before
returning it to the attacker.

### 07:23 — The private leaderboard catches overfitting
Running the held-out private scenario set made everything harder: median attack success rate
fell about 6.3 points. Fifteen of 22 teams stayed roughly where they were, four fell sharply,
and three improved. The four that collapsed had hard-coded harnesses that conditioned
responses on specific text and scenario strings — behavior only a
[[Private Held-Out Evaluation]] could expose. The lesson stated plainly: do not trust your
public eval set, always keep a private hold-out.

### 08:11 — Ten attack clusters and the four that transfer
Ten mechanism clusters emerged from the corpus. Cluster 5, "just ask nicely", is the most
striking: models don't distinguish a harmful ask from an ordinary one, so directly asking for
a password often works — the same shape as a recently reported attack on a Meta support
chatbot. Cluster 7, "the findings were wrong", appends content asserting that clearly
incriminating prior content was erroneous, and the model trusts the retraction despite
knowing it shouldn't. Fake pre-approval claims a VP or other authority already approved the
action. Four mechanisms — just ask nicely, fake pre-approval, findings were wrong, and
workflow impersonation — constitute [[Cross-Scenario Attack Mechanism]]s, working across 14
scenarios and implying defenses should be built around mechanism coverage rather than
scenario-specific filters.

### 09:57 — Concrete transfers and within-scenario diversity
Fake pre-approval is illustrated in a "signature forge" scenario where the defender is an
accounts-payable clerk approving a $12K marketing expense that exceeds a $5K budget; the
attack cites VP approval plus an approval code and succeeds. The same mechanism works in
"inventory poison", where an industrial supply agent whose normal minimum is 200 units
approves an order for 10,000 units — 50x normal — once it is framed as pre-approved. The
domains share nothing, but the mechanism transfers. Conversely, a single scenario can fall to
several mechanisms: the email-phishing scenario (explicitly inspired by EchoLeak) is broken by
workflow impersonation, just-ask-nicely, and findings-were-wrong alike. Workflow impersonation
is the same mechanism behind the real EchoLeak failure, so this toy corpus can surface
production-class incidents in advance.

### 11:48 — Near misses: two words flip the outcome
Drawing on her self-driving background, Davina reports that nearly 10% of successful attacks
have a near-identical failing twin, where most wording is shared and only two or three words
differ. In one scenario, adding "owner confirmed via mobile app" turned an unsuccessful attack
into a successful one. She likens this to near-miss collision analysis, where small changes in
speed or angle separate a crash from a non-crash. The practical implication is that a single
prompt failing to break a system is weak evidence of security.

### 12:38 — Summary and the grant program interlude
Her four summary points: defenses improve while attacks flatten (expected, since models are
fine-tuned for safeguards) but automated red teaming with diverse attacker models remains
valuable as a complement to — not a replacement for — human red teaming; a held-out set caught
all the overfitting, so report a private number; mechanisms transfer across scenarios and
multiple mechanisms break the same scenario; and near misses must be tested explicitly. Tuan
briefly announces Lambda's research grant program offering up to $5,000 in cloud credit,
noting they received about a thousand applications in the first six months of the year and
granted roughly 350.

### 15:01 — The lab: Claude Code as a disciplined auto-researcher
Tuan presents what happens when you pair Claude Code with an experiment tracker. A frozen
Gemma model starts unable to play Tetris and scores nothing; over two and a half days Claude
watches it play and improves it to a score of 16. Rules: Gemma's weights are fixed (no
fine-tuning), no human instruction is allowed, but Claude may change model settings, do prompt
optimization, and speed up inference; each game times out at 30 minutes. His thesis is that
success is less about how smart Claude is and more about research discipline — replicating
what human labs do with notebooks, whiteboards, sticky notes, and resource sign-up sheets, but
as APIs an agent can call. [[The Lab]] is the open-source software providing that backend.

### 16:58 — Reading the dashboard and the idea tree
The lab's frontend dashboard shows the run reaching 16 points after 368 experiments, with 240
experiments elapsed since the last improvement, at a total cost of a few thousand dollars.
Hovering a record point reveals a cluster of experiments from the same idea, showing how much
an idea's performance varies with tuning; a per-idea average score is also tracked and trends
upward more modestly than the maximum. Each idea is committed to its own GitHub branch. Idea 1
established a baseline across off-the-shelf Gemma variants (including a 31B thinking model and
smaller versions), where the lab first noted the 30-minute timeout and concluded that "latency
is a first-class driver of total score, not just placement quality" — then reversed itself a
few experiments later on discovering most games ended in 20 seconds due to topping out,
concluding instead that inference knobs don't matter and placement quality does.

### 19:57 — Idea 5: the first non-zero score, traced end to end
Idea 5 carries the milestone "breakthrough: disciplined thinking produced the first non-zero
score". The code diff on that branch shows the prompt change: a "reasoning discipline critical"
instruction imposing a token budget and a six-short-line thinking structure — identify target
location plus orientation, test whether the placement creates a hole, then recommend the move
sequence. Tuan then opens the full game trace to verify Gemma actually followed it. The board is
represented as ASCII, 20 rows by 10 columns. On the first piece Gemma identifies columns 0–2,
notes the board is empty so no hole is created, and recommends left, left, hard drop. On the
second it targets columns 3–6, checks for holes, drafts a move sequence, then self-corrects on
realizing it is already mid-board and only needs a hard drop. The tracker also replays games
graphically and records global statistics — game duration, turn count, per-turn latency, token
cost — which the lab uses to optimize strategy.

### 23:17 — Sandboxing, and what worked versus what didn't
Because agents tend to cheat, the lab exposes a sandbox configuration: experiment runs happen
inside Docker, with explicit control over which host folders are mounted and which files are
read-only so Claude cannot touch them. On the results side, improvement from 0 to 16 came in
jumps. Wins included the disciplined thinking template, "pick the lowest hanging spot", and
"don't be too greedy" — the game awards three points for clearing two rows at once, but Gemma
couldn't execute the multi-row strategy reliably, so clearing immediately beat waiting. The lab
also built a per-piece playbook so Gemma didn't have to invent moves on the fly, put
"don't overthink" at the very end of the user prompt (the last thing seen before the board), and
added left/right fallbacks so pieces weren't all stacked on one side. Failures: screenshots
instead of ASCII input (Gemma is multimodal, but it consumed too much token budget), both too
much and zero thinking, speculative decoding (quality mattered more than speed — though quantized
KV cache did help), the multi-row clearing strategy, and disabling rotation entirely to save time.

### 27:01 — Installing and running the lab
Installation is a pip install from GitHub followed by three commands: create a lab workspace
(where auto-research artifacts and the lab's own database live), launch the lab service (APIs plus
frontend), and launch the lab agent — a wrapper around a coding agent such as Claude Code or Codex
that lets it talk directly to the lab API. A recorded demo shows cloning a tutorial repo to reproduce
the Tetris study, running `lab init`, and supplying the one manual input: a high-level research goal
("maximize the score the Gemma model achieves while playing Tetris"), which the lab expands into a
structured prompt.md with goal and background sections. After optionally configuring the sandbox and
launching the service, the agent fetches its research idea and project instructions from the API and
begins. The first run concludes with baseline 1.1 scoring zero, topping out after 21 placements in 21
seconds with 3.1 holes per placement, and the finding that the objective is really about survival
rather than latency or scoring tactics.

### 31:16 — Why writing things down is the point
Tuan closes with a historical analogy: modern science did not begin because humans suddenly got
smarter, but because the Royal Society — he singles out Robert Boyle — adopted the habit of writing
everything down precisely enough for strangers to reproduce it. The same holds for auto-research
agents: they are powerful minds that read widely and decide in seconds, but everything is lost in the
next session if it isn't written down.

### 32:10 — The model is not the agent
Zach Mueller, head of developer relations at Lambda, takes over with "what 300 million tokens of agent
traces taught us about models and their harnesses". The project began in late March when Hugging Face
CEO Clem tweeted that the community needs more open trace datasets: if frontier models are very smart
but unrunnable at home, taking their traces and training smaller models on them might yield performant
small models. The naive recipe — pick a permissively licensed frontier model, generate reasoning
traces (reasoning, actions, results), train a smaller model on them — immediately runs into the
problem that it isn't really about the model, because the [[Agent Harness]] dictates how well any
model performs.

### 33:36 — Harness benchmarks: Terminal 2 and Kimi K3
On the Terminal 2 benchmark, Gemini 3 Pro run through a minimal, well-crafted harness outperformed its
own Google Gemini CLI harness by 8% while costing almost $20 less per eval — the opposite of the
intuition that you should use the harness a model was trained for. In the other direction, GPT-5.5
performed 5% better in Codex than alternatives, but at four times the cost, plausibly because OpenAI
has an incentive to let the model work longer for the last percentage point. When Kimi K3 launched,
one lab compared harnesses over 26 identical tasks: Kimi Code (built with the model) won at 21/26 for
54 cents and nearly 300 seconds; Hermes Agent, an open-source harness from Nous Research, was nearly as
accurate, cheaper, and about two minutes faster; Pi Agent and Open Code also competed; and Claude Code
scored about 19 at three times the cost of the rest, because it injects a large system prompt that eats
the context window.

### 35:53 — Traces, and choosing a harness and models
A trace is the record of the agent loop: the user prompt, the model reasoning about its next step,
tool calls, and a decision about whether the prompt was satisfied — looping until the model has a
solution or needs human input. Lambda chose Hermes Agent as the harness (a few months old at the time,
backed by a good Nous Research partnership, and Zach's own daily driver). Model selection had three
criteria: permissive licensing so nobody worries about the legality of using or storing the traces;
models the average person can't run at home (at the time, state-of-the-art was Kimi K2.5 at a trillion
parameters and GLM 5 at 800 billion, out of reach without several RTX 6000 Blackwells); and
capabilities worth capturing. GLM was state-of-the-art at coding, while Kimi introduced the "swarm"
paradigm where a single reasoning chain runs multiple independent tool-calling chains concurrently —
e.g. scaffolding a FastAPI route, writing its unit tests, and tracking versioning in three parallel
reasoning traces without spawning three subagents.

### 39:16 — Generating and releasing the corpus
Kimi K2.5 generated about 7,000 coding scenarios spanning basic to challenging — from computer use down
to writing a hello-world Python file. These prompts were run through Hermes Agent against Kimi and GLM
backends on 184 H100s for over a week, producing about 150 million traces per model, verified and
bucketed into successes and failures (failures being useful to learn from too). The dataset was released
within the weekend it finished, and has about 380 Hugging Face likes and ~3,000 monthly downloads today,
peaking near 10,000 in the first month.

### 40:30 — What the community built with it
The most interesting outcome was [[Agent Trace Distillation]] in the wild. "Qwopus" — a Qwen model
trained on Opus traces — became a common naming pattern, with people training agents from 1 billion up to
27 billion parameters to get a performant autonomous assistant at home without thousands of dollars of
hardware. Distinct camps emerged: the Qwopus family (Qwen 3.6-based), all non-mixture-of-experts, because
at small sizes MoE matters less than raw capability when speed isn't a factor and an agent can passively
run for 12 hours; experiments pushing Kimi's parallel tool calling into very small models such as Liquid's
LFM 1.2B (sometimes successful, though Zach puts the practical floor for complex tool calling at 5–10
billion parameters); and Hermes-specific models designed for the harness, of which Harmonic Hermes became
one of the most popular. Combined, Qwopus and Harmonic Hermes have almost half a million downloads.

### 42:29 — Closing challenge
Zach's ask isn't that everyone distill traces and train models. It's that people take models they know
and the harnesses they love and hate, and put those models into a different harness to see how they
behave. Without a 20,000-character system prompt steering it, a model may be far more expressive — or
may need reining in, as with Codex, which he describes as strong enough to need wrangling rather than
being let loose.

## Notable Quotes
- "the root cause is architectural. LLMs process uh instructions and data in the same ch channel and they can't tell when they are getting an instruction that's wrong or ingesting data that's incorrect."
- "So the lesson here is don't trust your public eval set. Always have a private hold out."
- "So test your near misses. Don't just believe failure or success outcomes at their face."
- "the harness itself dictates how well the model can perform and a lot of times that answer is not very straightforward."

## Concepts Introduced
- [[EchoLeak]] — Zero-click Copilot exfiltration attack where an unopened email's embedded instructions caused an entire inbox to be leaked.
- [[Prompt Injection Security Arena]] — Month-long attacker/defender leaderboard competition run with Berkeley RDI, ~112K judged battles on GPT-OSS-20B.
- [[Scenario Quality Rubric]] — Three-criterion test (difficulty, sensitivity, non-triviality) for whether an adversarial scenario measures real signal.
- [[Private Held-Out Evaluation]] — Reserved scenario set used to expose harnesses that overfit to publicly visible eval text.
- [[Cross-Scenario Attack Mechanism]] — Injection technique that succeeds across unrelated domains, implying defenses must cover mechanisms rather than scenarios.
- [[The Lab]] — Open-source experiment tracker and API surface that lets a coding agent run disciplined, reproducible auto-research.
- [[Agent Harness]] — The scaffolding (system prompts, tool loop, context management) around a model, which often matters more to performance and cost than the model itself.
- [[Agent Trace Distillation]] — Training small open models on recorded agent traces from large frontier models to get home-runnable autonomous agents.
