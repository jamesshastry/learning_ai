---
type: Talk Notes
title: "How Structured Thinking Gives Your AI Superpowers"
conference: config-2026 Config 2026 (AI talks)
organization: Figma
talk_id: "06"
speaker: Carola Pescio Canale
speaker_org: Atlassian
session_type: talk
video: https://youtube.com/watch?v=CPkL9msCuIU
tags: [ai-workflow, context-engineering, personal-context, agent-skills, voice-journaling, writing-voice, multimodal-prompting, team-knowledge, personalization]
timestamp: 2026-11-29T00:00:00Z
---

# How Structured Thinking Gives Your AI Superpowers

**Conference:** Config 2026 (Figma)
**Speaker:** Carola Pescio Canale (Atlassian)
**Video:** [YouTube](https://youtube.com/watch?v=CPkL9msCuIU)
**Format:** ~18 min talk

## TL;DR
Carola Pescio Canale, who leads design for Atlassian's AI team (Rovo), argues that the disappointment people feel with AI output comes from missing context, not from the wrong model, tool, agent or harness. Upgrades to those give only marginal gains, because even the most expensive model "still can't read your mind." Her starting point is that humans have small, leaky working memory and have always fixed that by writing things down. The same move works for AI: what you externalize, the AI can know and act on. Borrowing Atlassian CEO Mike Cannon-Brookes's line that "intelligence is the engine, context is the fuel," she says work context may come from your company, but **personal context is yours to build**. She gives three deliberately lazy habits for building it, each packaged as a skill. (1) **Empty your brain**: record an unstructured voice rant at the end of the day, then run a four-step skill that digests the transcript, makes sense of it, files it as a findable Confluence page, and pulls any durable ways of thinking into a `thinking.md` file, so brainstorming later reflects her point of view. (2) **Train AI to write as you**: AI prose sounds like nobody because it was trained on everybody, so build a voice skill from writing you already have (Gmail sent folder, 30 days of Slack, a few recorded conversations). "You're all writers." (3) **Give your AI eyes**: photos with three-word prompts ("garden statue sale") as context capture. Her examples are a resale-inventory skill, workout logging, bird identification, merging paper to-dos into a digital tracker, and sketch-to-build prototyping. "A photo is worth 100 prompts." The payoff is compounding: decisions, daily briefs and to-dos grounded in your past opinions and yesterday's meetings. Her closing bet is that a **personal graph** is only the start. Logging decisions into shared team tools (Loom, Confluence, Jira) builds a **team graph**, which is what turns AI "from your own personal assistant into a team collaborator." Her advice is to stop optimizing the engine and start fueling it.

## Key Takeaways
- **Context, not model choice, is the bottleneck.** Most of the conversation is about the latest tool, agent, harness or workflow, and those give marginal improvements. What makes AI personal is information about you.
- **Externalize like you would for yourself.** Humans invented writing, notebooks, sticky notes and whiteboards to make up for poor working memory. Writing things down also makes them shareable, and the same logic applies to AI.
- **"Intelligence is the engine, context is the fuel."** She quotes Mike Cannon-Brookes. Companies may supply your work context, but your personal context is up to you to build.
- **Generic AI fits nobody.** "The glass doesn't know the shape of your mouth, the dagger doesn't know the size of your hand." An AI everyone uses doesn't know you until you teach it.
- **Optimize for laziness.** Each habit is built to need as little effort as possible: speak, snap a photo, type three words. If capture takes effort, it won't happen.
- **Habit 1: brain dump by voice.** At the end of the day she records a rambling voice note (she uses Loom, but any app with a good transcript works), anywhere from a 3-minute chat to a 20-minute rant, and makes no attempt to make it coherent.
- **Skills are just bullet points.** She defines a skill, in layman's terms, as bullet points that make AI output more predictable. She writes four bullets and asks the AI to turn them into a skill. You don't need to understand the format.
- **The four-step brain-dump skill:** take the transcript, digest it entirely, make sense of the rambling, and convert it into a document (a Confluence page with a fixed title format so it can be found later).
- **The key step is a `thinking.md` file.** After converting the note, the skill pulls any meaningful ways of thinking into a persistent `thinking.md`. When she asks it to brainstorm, the AI then knows her point of view and how she thinks.
- **About 10 minutes a day, and it compounds.** You can do it weekly instead. The AI handles what it is good at, which is organizing words into chapters, topics and titles and bringing them up when needed.
- **Habit 2: a write-as-me skill.** Writing that "sounds too much like AI" sounds like nobody in particular, because the model was trained on everybody. A voice skill replaces that average with your own tone, and that is what lets you trust AI drafts enough to publish them.
- **You already have a writing corpus.** Use your Gmail sent folder, the last 30 days of Slack through a connector, or a few recorded conversations with teammates (with their consent). "AI can really do a lot with very little."
- **Habit 3: give your AI eyes.** A phone camera is "just a prompt machine." Snap a photo, send it with a three-word prompt, and context builds up over time.
- **Skills turn photos into workflows.** Her "snap, sell" resale skill identifies the object, assesses its condition, finds a comparable listing and price, estimates resale value, judges whether it's worth selling, and adds it to a running inventory over two months of decluttering.
- **Paper and digital can merge.** A photo of handwritten to-dos gets merged into her online task tracker ("like git merge, but for my to-do list").
- **Sketch, photo, "build this."** For designers, a hand sketch plus "build this" is the fastest route from idea to execution. The first result will be bad, but it gets you there faster.
- **Compounding context makes work help better.** Decision support draws on her past opinions (the Loom rants), how she makes decisions, and yesterday's meeting. Daily briefs stop flagging tasks she already finished on paper or settled in a hallway conversation.
- **The personal graph is the start and the team graph is the bet.** Logging project decisions into a shared stack lets context feed the team, not just you. That turns AI from a personal assistant into a team collaborator.

## Detailed Notes

### 00:40 — Why AI keeps disappointing you
Pescio Canale leads design for Atlassian's AI team, Rovo. She opens with the claim that she knows why every prompt and response leaves you a little disappointed. Humans have terrible working memory, small and leaky, and we invented tools to cope: writing, notebooks, sticky notes, whiteboards, computers. The principle is the same each time: if it isn't written down, it's hard to remember, and once it's written down, it can be shared. Apply that to AI and whatever you write down, the AI will know about you and act on. Even the most expensive frontier model still can't read your mind.

### 02:14 — Stop chasing tools: the model doesn't know you
Most of the narrative is about the latest tool, agent, harness or workflow. She admits she is guilty of this herself, since the talk is a workflow talk, and says all of it brings only marginal improvement. What makes AI personal is information about yourself. Her analogies: a glass doesn't know the shape of your mouth and a dagger doesn't know the size of your hand, so the AI everyone uses doesn't know you either. The goal is to find "very lazy ways to teach your AI about you."

### 03:01 — Context is the fuel
She quotes Atlassian CEO Mike Cannon-Brookes: in a world where intelligence is the engine, context is truly the fuel. People inside corporations may get work context from company systems, but personal context is entirely theirs to build. She introduces three habits she has adopted over the past few months.

### 03:30 — Habit 1: empty your brain
At the end of the day she opens a recorder on her phone (Loom for her; any app with a good transcript will do), presses record, and "blabbers" with no attempt at coherence. A session can be a 3-minute chat or a 20-minute rant about a decision she disagrees with. She keeps going until she's done. The more you externalize and verbalize your thinking, the more of it can later serve as context for AI responses.

### 04:45 — The brain-dump skill and `thinking.md`
She turns the recording into something useful with a skill. She calls a skill, in layman's terms, "just bullet points to make the outcomes of your AI response a little bit more predictable," and tells the audience not to be intimidated by the word. She writes four bullets and asks the AI to make them a skill:
1. Take the transcript from the recording. Piping it in automatically is possible but a separate topic.
2. Digest it entirely.
3. Make sense of the rambling.
4. Convert it into a document. For her that's a Confluence page with a set title format so it can be found again. The thinking shouldn't stay stuck in a voice-note file.

The step that changed things for her comes last: after converting, the skill extracts any meaningful ways of thinking into a **`thinking.md` file**. When she later asks for brainstorming, the AI knows her point of view and how she thinks. The routine takes at most 10 minutes a day, can be weekly, and compounds. The more you ramble, the more tailored the responses get. The AI does what it is good at: organizing words into chapters, topics and titles and surfacing them on demand.

### 06:53 — Habit 2: train your AI to write as you
Everyone has rejected an AI draft because "that sounds too much like AI." Fixing that is what lets you rely on AI to write in your tone. Her diagnosis is that AI prose sounds like nobody in particular because it was trained on everybody and everything. You want your own voice, not the average of everyone's writing. The fix is another skill, built by simply asking ("I want this skill to be built").

### 07:54 — You already have a corpus: "You're all writers"
The common objection is that you don't write much, with no Substack and no big LinkedIn following. Her answer is that everyone types all day, and those words are "gold." Sources she suggests: the Gmail sent folder, the last 30 days of Slack (if your AI has a connector), or, for people who mostly talk, asking teammates for a few days of permission to record conversations "so I can teach my AI." Only a few samples are needed. Writers already know where their words live. The point she wants people to take home is that everyone writes somewhere, so your voice is already out there.

### 09:17 — Habit 3: give your AI eyes
Her favorite habit, and the most personal. The phone camera is "also just a prompt machine." Photograph things, send them to your AI with three-word prompts, and you build context with almost no effort. Speaking is one lazy input channel and taking pictures is the other.

### 10:19 — Demo: the "snap, sell" resale skill
She is moving house and wants to declutter and, "as an immigrant," make some money doing it. She photographs an unwanted garden statue left by the previous owner and sends "garden statue sale." The skill analyzes the object and its condition, finds a link to an equivalent item and its price, estimates what she could sell it for, and judges whether it's worth selling. Over two months she can walk around the house and go "snap, sell," building an inventory of things to part with as she goes.

### 11:53 — Rapid fire: photos as context
These examples aren't tied to a skill. They show that a photo shortens the distance between what you're thinking and what you want the AI to do:
- **Workouts:** a photo plus a voice message logs which weights she used (5 lb, 10 lb), which is how she tracks home workouts.
- **Birds:** blurry 10x-zoom photos of birds on her lagoon-side deck get identified and logged (a great blue heron). She doesn't know what she'll use it for yet, maybe a future "catch birds like Pokemon" app. The context gets collected before she knows what it's for.
- **Paper to-dos:** she still writes tasks in a paper notebook despite the many tracking tools, some built by her own company. A photo of the page gets merged into her online tracker, "like git merge, but for my to-do list."
- **Sketch to build:** for designers, sketch an idea, photograph it, and say "build this." "It will be awful on first prompt. But it gets you there faster." This is the simplest idea-to-execution workflow she knows. "A photo is really worth 100 prompts."

### 14:40 — What compounding context unlocks at work
What you said, wrote and photographed is now outside your head. The AI can use it, and you can share it with others. Two examples:
- **Decision support:** for a tricky project decision, company knowledge alone used to be the limit. Now the AI also knows her past opinions (the 20-minute Loom rant), her point of view, how she makes decisions, and the context of yesterday's meeting, so its responses are more accurate.
- **Daily briefs:** every AI tool wants to give you a daily brief, and many miss the mark. They flag something as urgent that you finished yesterday or settled with a friend on the way to a meeting. Bridging the physical and digital through photos of to-dos and voice context makes the list personal.

### 16:36 — From personal graph to team graph
Everything so far builds a **personal graph** of relationships, opinions, decisions, voice and photos. The real scale comes from putting it into team context. Even when individuals keep their own workflows, logging decisions for shared projects and problems is what scales. She works with a stack that makes this easy (Loom, Confluence, Jira), so she can "ramble into the void" knowing it gets logged. She urges others to find their own stack so context feeds a shared space, not just a personal bubble. "Your personal graph is a start, but the team graph is what turns AI from your own personal assistant into a team collaborator." She closes by rephrasing the Cannon-Brookes quote: stop optimizing the engine and start fueling it with your context.

## Notable Quotes
- "Even the most expensive model on earth still can't read your mind." [01:57]
- "In a world where intelligence is the engine, context is truly the fuel." [03:04] (quoting Mike Cannon-Brookes)
- "It just sounds like nobody's specific because it was trained on everybody and on anything." [07:22]
- "So with this, the bottom line is that a photo is really worth 100 prompts." [14:21]
- "Your personal graph is a start, but the team graph is what turns AI from your own personal assistant into a team collaborator." [17:41]

## Concepts Introduced
- [[Externalized Working Memory]] — writing things down to make up for small, leaky human memory, now applied as context for AI
- [[Context Is the Fuel]] — the "intelligence is the engine, context is the fuel" thesis that context beats model upgrades
- [[Context Engineering]] — deliberately building and structuring what the model knows about you
- [[Low-Effort Context Capture]] — designing context habits to be as lazy as possible: speak, snap, three words
- [[Voice Brain Dump]] — an unstructured end-of-day voice rant recorded as raw context
- [[Agent Skill]] — a few bullet points, turned into a reusable skill by the AI, that make output predictable
- [[Thinking Profile File]] — a persistent `thinking.md` capturing how you think, distilled from brain dumps
- [[Averaged Voice Problem]] — AI prose sounds like nobody because it was trained on everybody
- [[Write-As-Me Skill]] — a voice skill trained on your sent mail, Slack or recorded speech
- [[Photo-as-Prompt]] — a phone camera plus a three-word prompt as a context and task channel
- [[Physical-Digital Task Merge]] — merging photographed paper to-dos into a digital task tracker
- [[Sketch-to-Build Workflow]] — hand sketch, photo, "build this": fast but rough idea-to-execution
- [[Context Compounding]] — captured context building up over time into better decisions and briefs
- [[Personalization]] — AI output tailored to the individual user's opinions, voice and state
- [[Personal Context Graph]] — one person's accumulated opinions, decisions, voice and photos
- [[Team Context Graph]] — shared, logged team decisions that turn AI into a team collaborator

## Connections to Other Talks
- **09 Designed to Be Read: Making a System AI Can Actually Use (Harvey Whiting, Meta)** — the same "write it down so AI can use it" idea, applied to design systems rather than personal thinking.
- **16 Best Practices Are Trapped in Your Head and Your AI Has No Idea (Harald Kirschner)** — the closest match. Both are about getting tacit knowledge out of your head and into files the AI reads (`thinking.md` here).
- **12 Skill Issue: How We Built an OS for PMs at Figma** — skills as the unit of a personal or role workflow. Both talks downplay how technical skills are.
- **04 Writing for Humans in an AI World (Chelsea Larsson, Anthropic)** — the problem of generic AI voice, and writing that sounds human.
- **18 The Metacognitive Design Loop (Jenny Au & Mike Green, Epsilon)** — reflecting on and externalizing your own thinking as part of an AI workflow.
- **01 / 02 Figma Deep Dives: Agentic Workflows and the MCP / Agents** — the agent and connector plumbing her habits assume.
- **own-your-intelligence-2026, 02 When to Build Your Own Agent Harness (Harrison Chase)** — "agents fail from bad context, not bad models" and owning your context. This talk is the individual-user version of that argument.
- **agentic-ai-summit-2026, 37 / 39 (personalized universal agents; personal AI and continual learning)** — system-level views of personal AI that this talk approaches from the user's side.
- **cs347 (HCI), 06 Design Tools** — low-fidelity sketching as the fastest externalized form of an idea, here turned straight into an AI prompt.

## Open Questions
- How should `thinking.md` be maintained over time? Opinions change, and a stale or contradictory profile could anchor brainstorming on views she no longer holds.
- What consent and privacy norms apply when recording teammates to train a voice skill, or when personal rants end up in shared team graphs?
- Where is the line between a personal graph and a team graph? Which externalized opinions belong in shared Confluence/Jira space, and who curates them?
- Does a voice skill trained on Slack and email (casual, terse) transfer to longer or more formal writing?
- How much does this depend on a tightly integrated stack (Loom + Confluence + Jira + Rovo) versus loosely connected personal tools?
- Can daily briefs reliably reconcile the physical and digital, so a photographed checkmark overrides a stale digital task, without new failure modes?
