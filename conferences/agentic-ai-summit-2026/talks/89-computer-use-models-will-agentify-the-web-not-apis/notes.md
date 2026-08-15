---
type: Talk Notes
title: "Computer Use Models Will Agentify the Web, Not APIs"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "89"
speaker: Dhruv Batra
speaker_org: Yutori
session_type: talk
video: https://youtube.com/watch?v=7zkQtw951U4
tags: [computer-use-agents, web-agents, browser-automation, vision-language-models, mcp, agent-benchmarks, long-tail-web]
timestamp: 2026-08-13T00:00:00Z
---

# Computer Use Models Will Agentify the Web, Not APIs

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Dhruv Batra (Yutori)
**Video:** [YouTube](https://youtube.com/watch?v=7zkQtw951U4)

## TL;DR
Batra accepts the popular narrative that AI agents — not humans — will become the primary drivers of action on the web, but rejects the usual third step of that argument: that the web gets "agentified" via APIs and protocols like MCP, web MCP, and payment standards. His counter-argument is that the web is extremely long-tailed (roughly 200,000 small-business site owners in a single European country alone), infrastructure changes slowly, and those sites will never expose structured endpoints; worse, even reading the HTML fails, because modern pages are rendered by JavaScript so state like stock availability lives in a fetched JSON object and a separate render path, never in the markup. Since the web was built for human eyeballs, pixels are the source of truth and machines must operate with vision. Yutori's answer is Navigator, a screenshot-in / human-like-action-out model that can also go superhuman by executing custom JavaScript, and Batra argues the "computer use is stuck / slow / expensive" narrative is already falsified by saturated benchmarks (97% on an Ohio State benchmark) and by small specialized models matching frontier accuracy at lower latency and cost.

## Key Takeaways
- The three-step popular narrative is: (1) agents drive web action, (2) the web gets agentified, (3) this happens via APIs. Batra endorses steps 1 and 2 and argues step 3 is wrong.
- The long tail of the web will never get APIs. Roughly 200,000 small business owners in a single European country maintain their own websites; expecting them all to expose agent gateways within five years is "the cavalry that is not coming."
- Restaurant menus illustrate the difficulty gradient: easy mode is readable text, medium mode is a PDF, hard mode is a gallery of pixelated page scans that were never even OCR'd.
- "Just read the HTML" fails too: on an e-commerce product page, the size selector's HTML carries item descriptors but no quantity information — stock state arrives in a JSON object fetched at page load and is applied by separate rendering code that grays out sold-out options.
- A browser is fundamentally a renderer (the video-game-engine analogy): assets plus code produce pixels, and the pixels — not the DOM — are the source of truth, because the web was built for human eyeballs.
- Yutori's blog post "The Bitter Lesson for Web Agents" makes the case that if you don't look at the pixels, you end up permanently feature-engineering ways to read the page.
- Navigator takes a browser screenshot as input and emits human-like actions (click, type, scroll), turning arbitrary sites into de facto APIs — e.g. testing whether a promo code works by running a mock checkout and reporting a structured result ("the price went down by 22%"), something no store would ever expose as an endpoint.
- Agents should not be *limited* to human interaction modes: Navigator has an execute-JavaScript action that writes custom code to fill many form fields simultaneously rather than clicking each one.
- The "computer use is stuck" narrative is false — an Ohio State academic benchmark is essentially saturated at 97% accuracy as of about a month before the talk, and new benchmarks will be needed.
- On cost/latency, frontier models are the slow ones (~10 seconds per action for GPT 5.5, ~$2.30 per task on one dataset); Yutori's significantly smaller specialized model is just as accurate and faster.

## Detailed Notes

### 00:02 — The argument being attacked
Batra introduces himself as chief scientist and co-founder of Yutori and says he will skip the company spiel in favor of a single argument and counter-argument. The argument he targets is the widely repeated online claim that AI agents, not humans, will be the primary drivers of action on the web — booking meetings and appointments, buying things, retrieving information. When you press proponents on *how*, the answer is that the web will be made agent-friendly; press further and the mechanism given is APIs, accessed through "14 different standards" — MCP, web MCP, payment protocols and so on. Batra's thesis: the first two steps are right, the third is wrong. Computer use agents — agents that operate computers and browsers like a human, by looking at the screen and pressing buttons — will agentify the web, especially its long tail.

### 01:38 — The flight-search demo is the wrong example
He starts with the canonical demo everyone shows: a user on an iPhone says "find me this flight," and behind the scenes a browser-use agent navigates to flights.google.com and clicks buttons like a human. Batra calls this "ludicrously funny" — flight aggregators are databases with API services where you send a structured query and get a structured response. Clicking buttons there is absurd. The interesting cases are elsewhere.

### 02:22 — The restaurant menu: where APIs will never exist
The generalized query is: point at a restaurant and ask whether the menu has any gluten-free items. The API-optimist imagines `myfavoriterestaurant.com/menu` as a curl-able endpoint accepting a natural-language filter. Batra instead shows what real restaurant sites look like, in easy/medium/hard mode: readable text, then PDF menus, then a gallery of individual scanned menu pages stitched together, pixelated and not OCR'd. These are small business owners maintaining their own sites — about 200,000 of them in a single European country. Expecting all of them to be revolutionized into agent gateways over the next five years is unrealistic: individual long-tail sites have limited value, but cumulatively the tail is enormously valuable, and infrastructure changes slowly.

### 04:19 — "Just read the HTML" also fails
The standard rebuttal is that coding agents can simply read the page source. Batra's counter-example is an e-commerce product page for a 24 mm osmium cube: is it in stock? A human sees the quantity dropdown and can tell that three options are sold out and one is available. An agent reading the HTML sees selectors with item descriptors but nothing at all about quantity. The reason: on page load a background query returns a JSON object/dictionary holding current stock and quantities, and a separate piece of code decides at dropdown-render time whether each option appears grayed out or colored. For anyone from video game technology, the right analogy is that a browser is a rendering engine — assets and code underneath, pixels on top. Because the web was built for human eyeballs, pixels are the source of truth, and machines will therefore need to operate with vision.

### 06:27 — Navigator and the Bitter Lesson for web agents
Yutori wrote a blog post titled "The Bitter Lesson for Web Agents": if you don't look at the pixels, you get stuck feature-engineering ways to read the page. The system they built from that premise is Navigator, a model that takes a browser screenshot as input and produces a human-like action — clicking, typing, scrolling — as output, the machine equivalent of one human telling another what to do while the second produces button clicks. This unlocks queries with no possible API: "I have a promo code, does it work?" A store will never expose that endpoint, but Navigator can open the browser, run a mock checkout flow, apply the code, observe whether the price dropped, and return a structured object ("yes, the promo code works, the price went down by 22%"). That, Batra argues, is the real API-fication of the web.

### 07:31 — Vision-grounded but superhuman
Operating with vision does not mean being confined to human interaction modes. On a form-filling task, Navigator directly reads and writes JavaScript: the model has an `execute JavaScript` action, writes custom code, and fills many fields simultaneously instead of clicking through them one at a time.

### 08:02 — Are computer use models good enough?
Batra addresses the online narrative that computer use is the one capability that has stalled while coding agents race ahead. He says reality contradicts this: benchmark after benchmark is falling. He cites a benchmark run by an academic group at Ohio State that has essentially saturated over the last couple of years, with accuracies at 97% as of roughly a month before the talk — the benchmark is done and new ones will have to be created.

### 08:40 — Speed and cost
The last standing objection is that computer use models are slow and expensive. Batra's answer is that this is a property of frontier models, not of the capability. Comparing against Opus 4.7 and GPT 5.5, each action takes about 10 seconds in GPT 5.5's case and a full task costs around $2.30 on some dataset. The model Yutori trained is significantly smaller, just as accurate, and faster. He closes by restating the thesis: after 30 years of a web built for human consumption, machines are becoming the drivers of action on the web — but the *how* matters, and the universal natural-language API over any website will come from a sea of agents operating browsers in the background.

## Notable Quotes
- "My claim for this talk is that computer use agents, which are agents that operate computers and browsers like a human by looking at the screen and pressing buttons, will agentify the web, and more specifically the long tail of the web, and not APIs."
- "Like the cavalry that we're waiting for is not coming. The web is extremely long-tailed. Those individual websites may be of limited value, but the tail cumulatively has a lot of value, and infrastructure changes slowly."
- "The claim is that the web was built for human eyeballs. That is the source of the truth. And so machines will need to operate with vision."
- "I think the way we will have this API where you could poll any website and describe any task in natural language is by having a sea of agents that are operating browsers in the background."

## Concepts Introduced
- [[Computer Use Agent]] — an agent that operates a computer or browser the way a human does, by looking at the rendered screen and issuing clicks, keystrokes and scrolls.
- [[Long Tail of the Web]] — the vast set of low-traffic, individually-maintained websites that individually matter little but collectively hold most of the web's value and will never expose APIs.
- [[The Bitter Lesson for Web Agents]] — Yutori's thesis that any web agent which avoids the pixels is condemned to endless feature engineering to parse pages.
- [[Navigator]] — Yutori's screenshot-in, action-out computer use model, including an execute-JavaScript action for superhuman interaction.
- [[API-fication of the Web]] — turning arbitrary websites into structured, queryable services, achieved by agents driving browsers rather than by site owners publishing endpoints.
- [[Browser as Renderer]] — the framing that a browser is a rendering engine (assets plus code produce pixels), so page state often exists only after JS execution and never in the raw HTML.
