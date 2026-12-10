---
type: Lecture Notes
title: "Proactive Agents"
course: CS 329Z Engineering AI Agents
university: Stanford
lecture_id: "19"
video: https://youtube.com/watch?v=qGPH0rxoBwE
slide_url: https://web.stanford.edu/class/cs329z/slides/lecture19.pdf
tags: [proactive-agents, user-modeling, mixed-initiative, always-on-agents, next-action-prediction, interruption-timing, proactivity-evaluation, contextual-integrity, on-device-agents, privacy]
timestamp: 2026-12-02T00:00:00Z
---

# Proactive Agents

**Course:** CS 329Z Engineering AI Agents
**Video:** [YouTube](https://youtube.com/watch?v=qGPH0rxoBwE) ("Proactive AI Agents: When Should AI Act on Its Own?", Diyi Yang)
**Slides:** [PDF](https://web.stanford.edu/class/cs329z/slides/lecture19.pdf)

## TL;DR
This is the last lecture of the course. It asks how an agent can help you before you ask. A [[Reactive Agent]] waits for a full instruction. A [[Proactive Agent]] watches what you do, builds a model of you, and decides when to offer help. The lecture organizes the system as the [[Perceive-Model-Predict-Act Loop]]. Perceive: an [[Always-On Agent]] that sleeps and wakes on events and timers (OpenClaw, Anthropic's always-on design). Model: the [[General User Model]] turns screen activity into short statements about the user, each with a confidence score. Predict: [[Next Action Prediction]] and [[LongNAP]] forecast what the user will do in the next few minutes. Act: [[GUMBO]] uses an expected-utility rule from [[Mixed-Initiative Interaction]] to decide whether to interrupt. Evaluation splits into timing and content, and timing is the hard part. The [[Observer-Executor Architecture]] in Coco keeps a learning observer on a local GPU. The lecture ends with privacy: more context gives better help but also more exposure, and [[Contextual Integrity]] is the main framework for drawing the line.

## Key Takeaways
- **The core difference is a model of the user plus a sense of timing.** A reactive agent needs the user to state every goal, context, and preference. A proactive agent fills in what was never said and decides when to speak up.
- **Proactive agents need three parts that classic agents lack.** A trigger (events or a schedule wake the agent), an [[Interrupt Gate]] (a separate decision about whether to show the user anything), and feedback (accepted and rejected suggestions update memory).
- **The idea is old; the parts are new.** User models (1970s), GOMS and the Keystroke-Level Model (1980s), interface agents and Horvitz's mixed-initiative principles (1990s) already framed the problem. Many of the 12 mixed-initiative principles are about uncertainty.
- **An LLM-based user model can supply the numbers the old utility rule needed.** Earlier systems built a separate feature-engineered model for each term (confidence, benefit, costs), and errors compounded. Now the agent can ask its own user model for each value.
- **Next actions are learnable, and you get labels for free.** Wait a few seconds and you see what the user actually did. LongNAP beats baselines by 39.4%, and some users are much more predictable than others.
- **Timing is harder than content in some setups, and false alarms stay high.** After fine-tuning on ProactiveBench, about half of offered help is still rejected. In Tang et al. (2026), "how to assist" peaks at about 38%.
- **Privacy is a trade-off, not a reason to stop.** Each risk (always-on capture, bystander data, sensitive inference, wrong-recipient disclosure, prompt injection) has a matching mitigation, such as local capture, redaction, opt-in topics, confirm-before-sharing, and isolating untrusted content.

## Detailed Notes

### Why proactive agents now [00:05–05:24]
- Motivating case: you have a talk tomorrow and the slides are not done. What would an agent need to know before it could offer help?
- 2026 examples on the slide: OpenClaw (open source, Jan), Perplexity Computer, Gemini Spark, Siri AI, Grok Bot, Meta Muse, OpenAI dots, Anthropic Claude Duet. Ask of each: what can it notice, observe, or do on its own?
- Why now: models understand user intent better; long-horizon tasks work; running a model in the background is much cheaper; tools and MCP reach email, calendar, files, and code; memory carries context across sessions.
- Reactive vs. proactive (Lu et al., 2024): a reactive agent waits for an explicit instruction and has a limited model of you. A proactive agent anticipates needs, fills in unstated goals, and keeps a model of you that changes over time. Example: an email from John asks for a meeting. Reactive: the user asks the AI to schedule it. Proactive: the agent notices the email and offers; the user still decides.
- Benefits: higher productivity (every proactive variant completes more tasks than the baseline, Chen et al., 2025), lower prompting burden (users no longer need to know which questions and context to bring), and asynchronous work (ChatGPT Pulse prepares items for when you have time and takes feedback on what to look for tomorrow).

### History: user models to mixed initiative [05:24–09:56]
- 1970s: Finin's GUMS (1979) and the Good Regulator theorem (Conant & Ashby, 1970): any system that regulates another must contain a model of it. What a listener already knows should change how you explain.
- 1980s: GOMS and the Keystroke-Level Model (Card, Moran & Newell, 1983) describe the methods an expert uses to reach a goal (menu or keyboard shortcut) and predict how long each sequence takes.
- 1990s: interface agents (Maes & Kozierok, 1993) learn from repeated user actions and use a confidence level to decide whether to suggest or act. This is close to today's screen-recording agents.
- Mixed-initiative systems (Horvitz, 1999): a 2x2 table of whether the agent acts (A) and whether the user has the goal (G). Each cell has a utility; p = p(G | E) is the chance the goal is real given evidence E.
- Horvitz's 12 principles: value-added automation; uncertainty about goals; attention and timing; costs, benefits and uncertainty decide the ideal action; dialog to resolve key uncertainty; direct invocation and termination; minimize the cost of poor guesses; scope precision to uncertainty; refine results together; socially appropriate behavior; memory of recent interactions; learn by observing.
- Recommendation systems (movies, music, who to follow) fit a broad definition of proactive personal agents.

### The four steps and the extra components [09:56–12:53]
- [[Perceive-Model-Predict-Act Loop]]: perceive (observe interactions and computer use), model (infer preferences, knowledge, goals, habits), predict (what the user will do or need next), act (whether, when, and how to help). The instructor says predict is optional; perceive, model, act can work alone.
- Starting from the course's standard agent diagram (LLM core, tools, actions, environment, memory, planning), proactive agents add: a trigger, an [[Interrupt Gate]], and feedback.

### Perceive: always-on designs [12:53–18:02]
- OpenClaw setup: you message from a chat app on your phone (Telegram, WhatsApp, iMessage). The OpenClaw Gateway runs on a Mac mini at home, reads files, and controls apps. The model runs in a paid-per-use cloud API. The Mac mini is chosen because it can reach local files and apps, which is also where the risk is.
- OpenClaw parts: instructions (what the job is and where it stops), skills (steps to follow each time), plugins and MCP (tools shared across agents), and automations (jobs that run on a schedule without being asked). Scheduling matters a lot for proactivity.
- [[Wake Proxy]]: the gateway stays on the CPU. A small controller between the gateway and the GPU lets status checks pass while the GPU sleeps, and wakes the model only for a new message or event.
- [[Always-On Agent]] (Anthropic, 2026): an event inbox, timers, memory, permissions, and an outbox. Most of the time the agent sleeps. An event starts a short session; the agent writes down what to carry to the next session and goes back to sleep. Permissions and the outbox cover what the agent may do when no one watches and how its work reaches you. Without good permission control, an always-on agent can cause high-stakes harm.
- One event end to end: it arrives via the inbox or a timer, the agent reads memory and permissions, acts with allowed tools, sends anything for the user through the outbox, and the user's reply becomes the next event.

### Model: the General User Model and GUMBO [18:02–29:57]
- Three designs side by side. OpenClaw: wakes on messages and automations, remembers in Markdown files, acts through skills and MCP. Anthropic: wakes on events and timers, remembers in memory files, acts through tools within permissions. [[General User Model]]: wakes on what the user does on screen, remembers propositions with confidence, acts through suggestions.
- A proposition is a short statement about the user with a confidence score. Watching ice cream recipes gives "the user enjoys eating ice cream and viewing ice cream recipes" at 0.8. Examples about the instructor: nervous about teaching CS224N (0.4), wakes at 5:00 AM daily (0.9).
- Demo: she is stuck in PowerPoint and a message asks where her talk slides are. The agent knows her student usually makes her slides, so it drafts a message to her student Omar rather than offering to make slides.
- Each step is done by an LLM: observe and audit (transcribe screenshots in detail; privacy check via contextual integrity, so a bank statement is not used), propose new propositions, retrieve similar ones, and revise (skip, merge, or update). Over time this builds a local user model (Shaikh et al., UIST 2025, Best Paper Honorable Mention).
- [[GUMBO]] is the assistant built on top of GUM. It is inspired by mixed-initiative systems, like the old Clippy.
- [[Expected Utility of Interruption]]: interrupt if E[U_interrupt] > E[U_no_interrupt], where E[U_interrupt] = P(tau) * B + (1 - P(tau)) * (-C_FP) and E[U_no_interrupt] = P(tau) * (-C_FN). P(tau) is confidence the suggestion is useful, B is the benefit of completing it, C_FP is the cost of an unhelpful interruption, and C_FN is the cost of missing a helpful one.
- Older systems needed a separate model per term, which caused cascading errors. Now you ask the user model for each value. A better user model gives better estimates, and better estimates improve the user model.
- Results: GUM propositions were checked on 3,600 emails from 18 users; people rated them mostly accurate, and calibration leaned conservative, which is fine. GUMBO: 5 users for over a week, studied qualitatively. Example propositions: P1 struggles with bugs in a research project; P3 puts advisor messages first. A student moving to Seattle said it knew the budget, the destination, and their worry, worked back from the move-in date, planned a schedule, and found moving services, though half the conversations were not in English.
- Q&A: propositions go stale or conflict, the classic memory problem. The system keeps roughly the last two to three weeks, keeps updating, stores confidence, and adds context descriptors. Changing preferences remain a core challenge.

### Predict: next action prediction [29:57–44:13]
- Not every proactive agent needs an explicit predict step, but a good predictor is general and avoids hand-written rules. It also tells you what the user is about to do anyway: if the user is about to fix a typo, suggesting the fix is useless.
- [[Next Action Prediction]] (Shaikh et al., COLM 2026): over an event sequence e_1..e_T, a VLM policy predicts future events E_{t+1:t+h} given the recent history E_{t-k:t}. k is the past window (two or five minutes); h is the future window (seconds to minutes; an hour is very hard).
- NAPsack labels interaction data at scale: screenshots plus raw clicks, scrolls, and keystrokes. 1,800 hours of screen use, 1.9M screenshots, 360K annotated actions. The data comes from Screenomics, a Stanford effort that tracked over 1,000 people for over a month; the team sampled 20 users.
- Design principle: new data should change the prediction right away. Weight updates are slow; in-context learning is fast. So the policy retrieves relevant past reasoning for this user and uses it as in-context examples.
- [[LongNAP]] steps: reason about what to retrieve (z_retrieve), retrieve D, reason about the current situation (z_predict), then predict the next actions. Training reward comes from "watching and waiting": compare the guess with what the user actually did.
- Results: LongNAP beats SFT and few-shot prompting on two models, by 39.4% over baselines. With one model per user, some users are very predictable and others are not. LongNAP often retrieves from days earlier. Its reasoning traces read like "habitual... completing surveys and managing their Yahoo Mail inbox."
- Q&A: model choice matters because the data is sensitive, so local hosting is preferred. Recommendation systems are an early user model with one context per app; proactive agents combine many contexts, which is the utility-privacy trade-off. Better user models could also make better simulated users (digital twins).

### Act: evaluating when and how to help [44:13–53:43]
- Four axes: timing (when to chime in, when to stay quiet), relevance (what to suggest, fit to context), boundaries (what not to suggest, contextual integrity), and outcome (task completion, user preference). There is no magic threshold; a very urgent item can justify interrupting deep focus, an ice cream discount cannot.
- Lu et al. (2024): prediction P_t = f_theta(E_t, A_t), which may be "nothing"; reward R_t = g(P_t, A_t) is accept or reject; maximize expected acceptance. [[ProactiveBench]] builds synthetic data: real computer-use examples seed simulated coding, writing, and daily tasks; a user agent role-plays the person; an environment gym turns actions into events. About 6,000 training events. Humans label accept or reject; a reward model learns this at 91.8% F1 and then scores any agent.
- Fine-tuning on the synthetic data raises F1 for both open models (about 60 to 67). But Qwen's false-alarm rate only drops from 56 to about 50, so half of its offers are still rejected.
- Tang et al. (2026) score timing and content apart. Timing: B_t = f_when(U, O_1:t) in {0, 1}, measured by accuracy, precision, recall. Relevance: C_t = f_how(U, O_1:t), measured by intention accuracy and semantic similarity. When-to-assist scores are around 60-70; how-to-assist peaks at about 38%. Ground truth was the moment the user opened an AI tool, but it is hard to know whether help a minute earlier or later would have been welcome.
- Case study, Coco (Shao et al., "Deep Personalization"): an [[Observer-Executor Architecture]]. An always-on observer agent runs locally, watches across apps for days, and learns when to trigger help. An execution agent (possibly on a server) runs on demand. User feedback trains the observer.
- Two learning signals: user reactions (thumbs, engage or dismiss, edits to the suggested prompt, asking Coco directly), scored on a 2x2 of need-help vs. agent-prompted (correct detection, missed need, false detection, correct silence); and workflow analysis (heuristics like repeating the same operation or getting stuck). 1-week study, N = 10: macro F1 timing proxy rose from 0.199 to 0.515 (2.59x).

### Privacy and local compute [53:43–01:02:00]
- A user quote: "If I didn't know and trust you, I would never install this thing." More information makes the agent more useful and exposes more personal data.
- [[Contextual Integrity]]: an information flow is fine or not depending on context and audience. Use it to audit what to observe, what to use, and what to output. A recent public example: Meta's Muse made a badly judged suggestion to a user (wrong audience).
- Issues and mitigations: contextual privacy → contextual integrity check; always-on observation → minimal, on-device capture; bystander data (friends on Slack, people on a video call) → third-party redaction; sensitive inference (health, money) → opt-in sensitive topics; unprompted disclosure → confirm before sharing; prompt injection → isolate untrusted content.
- Coco runs on an NVIDIA DGX Spark: Qwen3.5-35B-A3B-FP8 gives 2.8 s time to first token and 7.5 s latency, which meets Coco's real-time need. Only the observer is local; the executor can use external APIs. An execution manager switches the GPU between serving and training; a memory manager moves training state to host memory during inference. One local GPU can both run the observer and keep training it on your feedback.

## Notable Quotes
- "So the key difference here is whether the model actually has a good model of you and knows when to chime in to help." [03:21]
- "So you get your natural or self-supervised label just by waiting here." [35:47]
- "By giving more context, you gain more utility. By gaining more utility, you also get more data exposed to some extent." [40:58]
- "there isn't a magic threshold. Like here, it's good, there, it's bad." [45:53]
- "But that's basically half of the time what the model offered are actually rejected." [48:56]
- "if I didn't know and trust you, I would never install this thing." [54:13]

## Concepts Introduced
- [[Proactive Agent]] — an agent that anticipates needs and offers help before being asked, using an evolving model of the user
- [[Reactive Agent]] — an agent that waits for explicit, fully specified instructions
- [[Perceive-Model-Predict-Act Loop]] — the four-step frame for building proactive agents
- [[Mixed-Initiative Interaction]] — Horvitz's framework for when an agent should act under uncertainty about user goals
- [[Interrupt Gate]] — the separate decision about whether and when to show the user anything
- [[Always-On Agent]] — an agent that sleeps, wakes on events or timers, runs briefly, and saves memory
- [[Wake Proxy]] — a controller that keeps the GPU asleep and wakes the model only for real events
- [[General User Model]] — an LLM pipeline that turns screen activity into propositions with confidence
- [[GUMBO]] — the proactive assistant built on GUM
- [[Expected Utility of Interruption]] — interrupt only when expected benefit beats the cost of false alarms and misses
- [[Next Action Prediction]] — forecasting a user's next computer actions from recent events
- [[LongNAP]] — retrieval-plus-reasoning next action predictor trained by watching and waiting
- [[ProactiveBench]] — synthetic benchmark and reward model for scoring proactive help
- [[Observer-Executor Architecture]] — a local always-on observer plus an on-demand executor (Coco)
- [[Contextual Integrity]] — privacy as appropriate information flow for a given context

## Connections to Other Lectures
- **Lecture 01 (Foundations):** the anatomy-of-an-agent diagram that this lecture extends with trigger, interrupt gate, and feedback.
- **Lecture 04 (Tool Use) and Lecture 07 (Agent Memory):** MCP and skills give proactive agents reach; memory staleness and conflict reappear in GUM propositions.
- **Lecture 03 (RAG):** GUM and LongNAP both retrieve past propositions or reasoning before acting.
- **Lecture 11 (Data for Agentic Systems):** user simulators and synthetic environments, here used to build ProactiveBench.
- **Lecture 15 (LLM-as-Judge):** reward models trained on human accept/reject labels score proactive help.
- **Lecture 17 (Agent Safety & Guardrails):** prompt injection, privacy leakage, and permission control for agents that act when no one watches.
- Other repo courses: cs347 (HCI) covers mixed-initiative interaction, GOMS, interface agents, and contextual integrity from the HCI side.

## Open Questions
- When is the right time to interrupt, given that ground truth for "a minute earlier or later" is fuzzy?
- How do we know the help was useful, beyond accept or reject?
- What should the agent keep, forget, or never use, especially as preferences change?
- How does an agent act safely when no one is watching?
- Are always-on agents affordable (memory, battery, GPU), and for whom?
- Whose agent is it? A platform's agent may carry incentives such as engagement or purchases.
- Bystanders in a user's chats, calendar, and screen are observed too; how should their consent work?
