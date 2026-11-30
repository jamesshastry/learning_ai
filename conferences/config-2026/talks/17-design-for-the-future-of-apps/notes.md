---
type: Talk Notes
title: "Design for the Future of Apps"
conference: config-2026 Config 2026 (AI talks)
organization: Figma
talk_id: "17"
speaker: Craig Labenz
speaker_org: Google
session_type: talk
video: https://youtube.com/watch?v=PLZoD-LvZTw
tags: [ai-product-design, generative-ui, a2ui, server-driven-ui, design-systems, flutter, ux-consistency, on-device-models, token-cost]
timestamp: 2026-11-29T00:00:00Z
---

# Design for the Future of Apps

**Conference:** Config 2026 (Figma)
**Speaker:** Craig Labenz (Google)
**Video:** [YouTube](https://youtube.com/watch?v=PLZoD-LvZTw)
**Format:** ~20 min talk

## TL;DR
Craig Labenz, a developer relations engineer on Google's Flutter team, argues that **Generative UI (GenUI)**, where an agent answers a user with rich, short-lived interface elements instead of walls of text, is not a Boolean feature but a **dial**. He proposes a four-tier adoption spectrum. **Level 0 (one-sided UI)** keeps all UI logic on either the server or the client. **Level 1 (full-stack UI)** splits it deterministically, with the server filling in blanks. **Level 2 (AI-driven server-driven UI)** lets an LLM decide part of what the server sends down. **Level 3 ("AI take the wheel")** hands the agent both UI composition and the application state itself. His key distinction is that *code and content are different things*: early ChatGPT, Gemini and Claude web apps were Level 0, because deterministic code rendered non-deterministic answers. You only enter GenUI land when the UI itself stops being deterministic. He grounds the tiers in two Flutter demos. **GenLatte** (Level 2) had Gemini write follow-up questions about a user's "happy place" for Nano Banana image generation, rendered as multiple-choice, slider or text-box cards. **Hatcha** (Level 3) is a party planner that plays 20 questions and composes its whole UI on the fly. The design problems he wants designers to own are concrete. Components must lay out text of unknown length and option counts; GenLatte needed a pixel-measuring "shadow canvas" to avoid ellipsized headings. And the **granularity of the widget catalog** handed to the agent is a direct trade-off: coarse-grained "smart" components buy consistency and built-in affordances, while fine-grained design-system primitives buy unbounded flexibility. Today Level 3 turns nearly every interaction into a slow, paid LLM network request. He expects on-device models like Gemma 4 to remove much of that latency and cost within a few years. Behavior-adaptive screens whose generated output is cached could also recover some of the cost.

## Key Takeaways
- **GenUI means agents responding with interfaces, not text.** Google's framing is agents that meet user needs with "rich, ephemeral user interfaces" rather than chat walls of text. The protocol behind it is **A2UI (Agent to User Interface)**, documented at a2ui.org.
- **It is a spectrum, not a checkbox.** Turning the GenUI dial up or down transforms the app. Labenz offers four tiers as a thinking tool rather than an official taxonomy, with a continuum between them.
- **Code and content are different things.** An LLM chat app whose rendering code is fixed is still deterministic UI (Level 0), however non-deterministic its answers. GenUI starts only when the *interface* is non-deterministic.
- **Level 0, one-sided UI.** All UI logic lives in one place: server-rendered (Wikipedia) or client-rendered (most web apps, presumably the Figma client). This covers the vast majority of apps ever made.
- **Level 1, full-stack UI.** The client owns most of the UI and the server fills in blanks. Examples are news sites where the server decides ad placement and related stories, and flexible A/B testing frameworks. Levels 0 and 1 are siblings because both are fully deterministic.
- **Level 2, AI-driven server-driven UI.** An LLM sits in the server half of an already-split UI and decides in real time what to show within a bounded region. GenLatte was Level 2: Gemini wrote questions on the server and sent them to the client as UI directives.
- **Level 2 breaks layout assumptions.** You don't know the question length, aspect ratio, number of options, or whether each option will be one word or a sentence. Overflow in a comment body is normal, but an H1 ending in an ellipsis reads as a broken UI.
- **Fitting dynamic content cost real complexity.** For GenLatte, Labenz pre-laid out text on a shadow canvas, measured every pixel including button padding and border thickness, predicted line wraps, and shrank font sizes until everything fit. That removed the ellipses but made the component complex and sometimes produced oddly sized text.
- **Level 3 turns two more dials.** First, the agent gets more freedom over the UI ("here's our design system, our grid rules, and the user. Go crazy"). Second, it may own the full application state.
- **Delegated state means buttons have no local handler.** When the agent places a button, it pairs it with a server-side action, typically a tool call. On a click, the client just reports back to the agent, which decides what changes: a local UI update or a full navigation.
- **Level 3 raises information-hierarchy and consistency questions.** If the agent invents each screen, you have to decide how much predictability users get.
- **Catalog granularity is the main design lever.** A coarse-grained catalog of high-level, self-aware components (Level 2 style) gives consistency and predictability, because the components bake in error and success states, progress bars, child layout under odd constraints, and scrolling. A fine-grained catalog of bare design-system primitives (buttons, text, containers, lists, grids) opens up UIs nobody predicted, at the cost of consistency.
- **Level 3 has upside: behavior-adaptive screens.** Tally the actions users take against the actions available, send that to the LLM, and it can spot a user who keeps walking a four-screen journey and compose a single screen with everything they need.
- **Cache successful generated UI.** If the user succeeds with the composed screen, cache that A2UI output so you don't pay tokens to regenerate it next time.
- **Every screen is a client-server touchpoint.** Each screen asks: who is this user, what are they trying to do, what should we show, and what happens after their action? The more of those questions you delegate to an agent at runtime, the deeper you are in GenUI.
- **GenUI touches the whole stack, including the bill.** It affects design systems, prototyping, consistency and affordances, and server cost, because "tokens are actually not free."
- **Today's costs are latency and tokens.** At Level 3 nearly everything becomes a network request that is slower than usual because an LLM has to think, and each one costs tokens.
- **On-device models change the economics.** Gemma 4 can already drive GenUI experiences on a powerful laptop. Unless progress plateaus, phones will run it within a few years, which would make GenUI viable for many more apps.
- **Engineers opened the can of worms and need designers.** The talk is framed as an invitation for designers to help settle these questions, not as a technical tour of the protocol.

## Detailed Notes

### 00:30 — Introduction and GenLatte
Labenz has worked in open source at Google for seven years, mostly on **Flutter**, Google's free multi-platform UI toolkit. His spring project was **GenLatte**, run at Google Cloud Next (Las Vegas) and Google I/O (Mountain View). Users worked with Gemini and Nano Banana to create an image of their "happy place". Baristas then made a real latte and printed the image on the foam with edible-ink printers. The name nods both to generative AI ("contractually obligated to. It's 2026") and to **GenUI**.

### 02:43 — The GenLatte ordering flow
The flow ran: enter your name, configure the drink and taste notes, then type your happy place (often "on a hike with my family"). Nano Banana generated a batch of images. If none matched what the user imagined, they could answer more questions that Gemini had written in advance. For "at the zoo with my family", Gemini might ask which exhibit, how big the family is, and what time of day it is. A new batch then followed. The questions needed different input UIs: multiple choice, several kinds of sliders, and free-text boxes for open-ended ones. GenUI was how each question got the control best suited to answering it.

### 04:18 — What is GenUI?
Most people think of AI as coding assistants, autonomous agents on your laptop ("opening up bank accounts in your name that you did not ask for"), or chat interfaces. Google asked: what if agents responded with **rich, ephemeral user interfaces** instead of walls of text? The result is GenUI and the **A2UI** protocol (Agent to User Interface). The talk deliberately skips the protocol internals (see a2ui.org) and explores the questions the paradigm raises. These cut across design systems, early prototyping, UX consistency and affordances, and server cost. Engineers "have opened a real can of worms" and need designers to make sense of it.

### 06:06 — GenUI as a dial
Is GenUI the future of apps? "Maybe." It depends on the app. Building GenLatte convinced him GenUI isn't a Boolean an app has or lacks but a **spectrum with a tunable dial**, and moving along it changes what the app is. He proposes four tiers to help reason about 2026 and beyond, while stressing that they are unofficial and continuous.

### 07:02 — Level 0: one-sided UI
This tier has zero GenUI and fully deterministic UI. All UI logic lives on the server (Wikipedia) or in the client (most modern web apps, presumably the Figma design client). It covers most apps ever built, and surprisingly also earlier web interfaces for Gemini, ChatGPT and Claude. The key insight: the LLM gives non-deterministic answers, but the code that receives and displays them is deterministic. **UI code and content are different things.**

### 08:12 — Level 1: full-stack UI
Here responsibilities are mixed between client and server. Usually the server fills in blanks in a mostly client-driven UI. On news sites, simple front-end code wraps paragraphs in `p` tags while the server decides ad placement and how related stories appear. Dynamic A/B testing frameworks also fit this architecture well. Levels 0 and 1 are siblings because both are completely deterministic. That hints at what changes at the next level.

### 09:14 — Level 2: AI-driven server-driven UI
This tier adds "AI magic" to the server side of a split UI. ChatGPT, Claude or Gemini helps decide in real time what to show, so the UI is no longer deterministic. This is where GenUI proper begins. GenLatte was Level 2: Gemini wrote the questions server-side and they went to the client as UI directives, rendered through a catalog of card widgets.

### 10:13 — Level 2 design problems: unknown content
When writing the card widget, Labenz knew neither the question length nor the rendering aspect ratio. Responsive components and overflow aren't new, but they feel different when the overflowing text is the page's H1 or H2. An ellipsized heading signals a broken UI, unlike a truncated review or comment body. Multiple-choice questions added unknown option counts, and each option could be one word or a whole sentence.

### 11:17 — The shadow canvas workaround
His fix was to lay out all text in advance on a **shadow canvas** and measure every pixel the glyphs consumed. For buttons he also counted inner padding and border thickness to predict line wrapping, then tuned font sizes until everything fit. It eliminated surprise ellipses but added a lot of complexity to the component and sometimes produced surprisingly sized text. Having "subjected thousands of people to it" across events, he wants to work with designers on this category of problem in the future.

### 12:10 — Level 3: "AI take the wheel"
Two things separate Level 3 from Level 2. (1) **More UI freedom is delegated to the agent**: instead of targeted control over a limited region, you hand it the design system, the grid rules and the inferred user intent and say "go crazy". (2) **Application state is delegated to the agent.** When a user clicks a button, there may be no local code to favorite the item or submit the form. A few hundred milliseconds earlier, when the agent decided the UI needed that button, it paired it with a server-side action, probably a tool call. The client tells the agent the button was clicked, and the agent decides how state changes and what comes next, whether a local UI update or a full navigation.

### 14:14 — Hatcha: a Level 3 demo
The Flutter team's Level 3 demo is **Hatcha**, a party-planning app. Gemini plays an improvised game of 20 questions until it has enough information to produce a full pitch deck for your event. Both Level 3 traits are present: full delegation of UI composition and delegation of state. The designers could not know in advance what UI an unpredictable sequence of 20 questions would need. Level 3 questions orbit mainly around **information hierarchy and UX consistency**.

### 15:36 — Widget catalog granularity
The main lever is how granular the catalog you give the agent is.
- **Coarse-grained catalog** (more Level 2): high-level, "self-aware", intelligent components. Strength: consistency and predictability, because components bake in knowledge such as error and success affordances, progress bars, laying out children under surprising constraints, and knowing when to scroll. Cost: limited creative range.
- **Fine-grained catalog**: just the design system ("these are our buttons, this is how we render text, these are our containers, this is a list, this is a grid, have fun"). Strength: a wide range of UIs nobody predicted. Cost: consistency and predictability.

### 17:09 — The upside: adaptive screens and caching
Level 3 isn't all chaos. Keep tallies of the actions users take among those available, and bundle that into the LLM request when generating a new interface. The model might notice a user who repeatedly follows a journey across four screens and compose a single screen with everything they need. If the user still succeeds, **cache that A2UI output** to save tokens the next time they show up.

### 18:02 — Screens as touchpoints; costs and the on-device future
At any tier, each screen is a touchpoint where client and server ask: who is this user, what are they trying to do, where are they on the page, and what now that they've acted? Delegating more of these questions to an agent at runtime moves you deeper into GenUI. GenUI is here, so for some apps the future is already here. Level 3 currently turns nearly everything into a network request that is slower (the LLM must think) and paid in tokens. He doesn't expect that to last: **Gemma 4**, Google's on-device model, can already drive GenUI on a powerful laptop and should run comfortably on phones within a few years. That would make GenUI a realistic option for many more apps.

## Notable Quotes
- "What if these agents could respond to users' needs, not just with walls of text that nobody wants to read, but instead rich, ephemeral user interfaces?" [04:43]
- "Engineers have opened a real can of worms with this, and we're going to need designers to help us make sense of it." [05:27]
- "GenUI is not just a Boolean that your app either has or doesn't have. Instead, it's much more of a spectrum with a dial that you can tune up and down." [06:22]
- "Code and UI code and content are different things." [08:03]
- "It's a little weirder if what's supposed to be the page's H1 or H2 ends in an ellipsis. That would make me think, wow, this is a really broken UI." [10:46]

## Concepts Introduced
- [[Generative UI]] — agents responding with rich, ephemeral interfaces instead of text
- [[A2UI Protocol]] — Google's Agent to User Interface protocol for sending UI from agent to client
- [[GenUI Adoption Spectrum]] — four-tier dial from fully deterministic UI to agent-owned UI and state
- [[One-Sided UI]] — Level 0: all UI logic on the server or the client, fully deterministic
- [[Full-Stack UI]] — Level 1: deterministic client/server split, with the server filling blanks
- [[AI-Driven Server-Driven UI]] — Level 2: an LLM decides part of what the server sends to the client
- [[AI-Take-the-Wheel UI]] — Level 3: the agent composes the UI freely and owns application state
- [[UI Code vs Content Distinction]] — deterministic rendering code can display non-deterministic LLM content
- [[Widget Catalog Granularity]] — how high-level the components handed to the agent are
- [[Coarse-Grained Widget Catalog]] — smart components with built-in affordances, trading creativity for consistency
- [[Fine-Grained Widget Catalog]] — raw design-system primitives, trading consistency for flexibility
- [[Delegated Application State]] — agent-paired server actions handle UI events instead of local code
- [[Shadow Canvas Text Fitting]] — pre-measuring dynamic text to size it so generated content fits
- [[Behavior-Adaptive Screen Composition]] — generating a consolidated screen from tallies of user journeys
- [[Generated UI Caching]] — reusing successful A2UI output to avoid repeated token cost
- [[On-Device Generative UI]] — local models such as Gemma 4 driving GenUI to cut latency and cost
- [[Screen as Client-Server Touchpoint]] — each screen as a set of questions that can be delegated to an agent

## Connections to Other Talks
- **19 — Designing the Product That Can Do Anything (Brian Ringley):** the open-ended capability problem that Level 3 GenUI makes concrete. How to give structure and predictability to a UI that can become anything.
- **09 — Designed to Be Read: Making a System AI Can Actually Use (Harvey Whiting, Meta):** a fine-grained widget catalog only works if the design system is machine-readable. This is the design-system preparation side of GenUI.
- **07 — Figma Deep Dive: Make** and **10 — Designing in the Age of the 10x Engineer (Andy Zhang, Google):** generation at design and build time versus Labenz's generation at *runtime*.
- **01 — Figma Deep Dive: Agentic Workflows and the MCP** and **02 — Figma Deep Dive: Agents:** the tool-call machinery that Level 3 uses to bind generated buttons to server actions.
- **14 — Own the Loop: How Designers and Researchers Win with AI Evals (Setor Zilevu):** non-deterministic UIs need evals for layout and consistency failures, not just answer quality.
- **04 — Writing for Humans in an AI World (Chelsea Larsson):** model-written copy (GenLatte's questions) landing inside fixed component slots.
- **cs347 (HCI):** consistency, affordances, information hierarchy and predictability, the classic HCI principles that GenUI stresses.
- **cs329a / llm-agents courses:** tool calling and agent-held state as the substrate for Level 3.
- **own-your-intelligence-2026:** on-device and open-weight models (Gemma) as the route to cheaper runtime generation.

## Open Questions
- How should a design system be packaged for an agent: as tokens and primitives, as smart composite components, or as both with rules about when to use each?
- What does "consistency" mean when every user may see a different screen? Is it visual language, interaction grammar, or information hierarchy?
- Should generated copy be constrained at the prompt (max lengths, option counts) rather than fitted in the component, as GenLatte's shadow canvas did?
- How do you evaluate or QA a Level 3 app whose screens are never the same twice?
- When is cached generated UI stale, and how does caching interact with personalization and A/B testing?
- How do users build mental models and trust when buttons' effects are decided by an agent at runtime?
- Does on-device inference (Gemma-class models on phones) shift the right tier for mainstream apps, or do quality limits keep high-tier GenUI server-side?
