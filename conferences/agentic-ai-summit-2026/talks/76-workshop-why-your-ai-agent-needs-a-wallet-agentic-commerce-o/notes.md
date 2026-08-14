---
type: Talk Notes
title: "Workshop: Why Your AI Agent Needs a Wallet: Agentic Commerce on Arc with USDC and Nanopayments"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "76"
speaker: Harshel
speaker_org: Circle
track: compass
session_type: workshop
video: https://youtube.com/watch?v=bemuzfbGFic
tags: [agentic-commerce, stablecoins, usdc, x402, micropayments, agent-wallets, spend-policies, api-marketplace]
timestamp: 2026-08-13T00:00:00Z
---

# Workshop: Why Your AI Agent Needs a Wallet: Agentic Commerce on Arc with USDC and Nanopayments

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Harshel (Circle)
**Video:** [YouTube](https://youtube.com/watch?v=bemuzfbGFic)

## TL;DR
A Circle staff engineer argues that the binding constraint on agent autonomy is no longer model capability but payment: agents plan and code fine, then stall the moment they hit a paywall, signup flow, or an API they don't already have a key for. Circle's answer is to give each agent its own funded wallet plus a CLI that speaks HTTP 402 / x402, so an agent can discover a paid endpoint in a curated marketplace (~1,000 endpoints), sign an EIP-3009 authorization, and get the resource back within one request-retry cycle. Because per-call prices are cents or fractions of cents, card rails (2.5–3% fees) are economically dead on arrival, and even on-chain gas can exceed the payment — so Circle layers "nanopayments," which reserve against a gateway smart contract deposit, answer in 50–100 ms, and batch/net thousands of authorizations in a TEE into one on-chain transaction. The workshop demoed this live by running two agents side by side on a coffee-roaster launch task — one walletless, one funded — showing the funded agent buying domain-registry lookups, Google Scholar access, image generation, email, and an outbound phone call for tens of cents total, while the walletless agent handed the work back to the human.

## Key Takeaways
- In the last 30 days agents paid roughly **$24M** for information on the internet, and **98.8%** of it settled in USDC; the agentic economy is projected at **$5 trillion by 2030**.
- Credit cards break on economics, not on access: if a merchant charges 1 cent for a high-frequency API call, a 2.5–3% card fee makes the transaction nonsensical. Subscriptions break on discoverability — an agent can't subscribe mid-task to a resource it just found.
- The mechanism is the long-dormant **HTTP 402 Payment Required** status code: the seller returns 402 with an amount and a chain address, the agent signs an **EIP-3009** authorization with its key, re-requests the same endpoint with that header, and the seller releases the resource.
- **Nanopayments** solve the gas problem: buyers deposit into a Circle gateway smart contract; sellers call Circle's endpoint to check and reserve balance, getting a success/failure in **50–100 ms**; Circle then nets hundreds/thousands of authorizations inside a trusted execution environment and broadcasts a single on-chain transaction.
- Security model inverts the "give your agent your credit card" pattern: you create a *separate* wallet owned by the agent, fund it, and enforce max spend per session / per website / per day as **cryptographically enforced policies** in the CLI, plus blacklists for sanctioned addresses.
- The marketplace is **curated and tested by Circle**, not open registration; ~1,000 endpoints span image generation (~2 cents/image), crypto prices and prediction markets, social intelligence (a Reddit endpoint at ~2 cents), Google Scholar access, web search, and paid inference.
- Live demo economics: domain-availability check ≈ 1 cent, scholarly market research ≈ 17 cents, logo generation via GPT-image ≈ 6 cents, email send ≈ 2 cents, outbound phone call ≈ 54 cents.
- Budget awareness emerged from the model rather than from hard rules — the agent trimmed research depth when its wallet neared 7 cents remaining, and separately chose the *more expensive* image model for a logo because quality mattered and the delta was only cents.
- Everything else (memory, planning, verification) is a function of the agent harness (Cursor, Claude Code); Circle CLI is deliberately just "another connector on the buy side," which is why even cheap models can drive it — CLIs are a form every model already understands.

## Detailed Notes

### 00:02 — Why a stablecoin company is at an agentic AI summit
Harshel, a staff software engineer at Circle, opens with the question he keeps getting at meetups: isn't Circle a stablecoin company? The answer he gives is that Circle issues USDC, "the world's largest regulated digital dollar," and has spent years making payments faster and cheaper — and payments are precisely where agents get stuck. Models are strong enough to plan tasks and write code, but the moment they face a paywall or a signup form they hand control back to the human. The workshop's thesis: an agent becomes materially more capable the moment it has a wallet and can pay for what it needs mid-task, securely.

### 03:09 — The 2023→2026 arc and the size of the agentic economy
He sketches a timeline: 2023 was chat-and-prompt with LLMs; 2024 added evals and better understanding of agent behavior; 2025 was MCP, skills, and orchestrating fleets of agents; 2026, in Circle's view, is the year agents pay for things and pay each other. Early numbers back the claim — in the trailing 30 days agents paid about $24M for information online, 98.8% of it settled in USDC. Small next to traditional finance, but the projection is a $5 trillion agentic economy by 2030.

### 04:40 — Why agents get stuck: an internet built for one customer
For thirty years the internet catered to a single customer type — humans — so every payment rail, subscription model, paywall, and ad scheme was designed around human behavior. AI agents consume information orders of magnitude faster (a deep-research query reads hundreds of pages in seconds), and when some of those pages sit behind paywalls the research quality degrades because the premium resource is unreachable. The mirror-image opportunity is on the merchant side: instead of charging an agent a subscription, charge a fraction of a cent for the specific article, dataset, or inference call — and agent traffic is rising relative to human traffic, so the monetization case is growing.

### 07:17 — Why subscriptions and credit cards don't work
Giving an agent a handful of subscriptions and API keys works, but doesn't scale: tomorrow's task needs a different service, and an agent can't subscribe to a resource it discovered ten seconds ago — it just stalls. Credit cards fail on two counts: you have to be comfortable handing an agent card credentials, and the fee structure is incompatible with the price point. A 1-cent API call carrying 2.5–3% card fees does not work. What agents need are "payments that work like the internet" — real time, low cost, programmable, always on.

### 09:00 — The Circle agent stack and the marketplace
He walks the audience to agents.circle.com, a one-click prompt you paste into Claude Code, Cursor, or your coding agent of choice; it installs a CLI and generates a wallet. Colleagues circulate to collect emails and distribute USDC so attendees can follow along. The other half of the stack is discoverability: the agent marketplace, roughly a thousand endpoints across categories — image generation at ~2 cents per image, financial analysis tools including crypto prices and prediction markets, social intelligence including a Reddit endpoint he uses at ~2 cents, and higher-quality web search than free alternatives.

### 12:58 — Live demo: two agents, one coffee roaster
The setup is a walletless agent on the left and a wallet-equipped agent on the right, both asked to name a San Francisco coffee roaster and check domain availability. The left agent does ordinary free web search; the right agent first lists its wallets and checks its balance, browses the marketplace, matches a "stable domains" endpoint by description, inspects it, and spends 1 cent to query the registry definitively — returning both availability and the ~$20/year price. He notes the same information is nominally findable via free search but "not as accurate." A CLAUDE.md instruction makes the agent report a per-step summary including spend (12 cents at that point). The follow-up task is competitive market research; the funded agent reaches Google Scholar via a paid API for ~17 cents while the free agent scrapes what's public.

### 19:23 — Q&A: curation, guardrails, and funding safety
Asked about trust, he says Circle curates and tests marketplace endpoints rather than accepting open registration. On fund safety, the key inversion: you never hand the agent your wallet — you create a wallet *for* the agent, and can run a fleet of agents each with its own budget. The CLI enforces max spend per session, per website, and per day as cryptographically enforced policies, plus sanctions blacklists. On formal verification of the agent's plan and spending decisions he is candid that this is an open problem Circle is actively working on, addressed today through continuous evaluation of the skills they ship rather than formal methods.

### 22:43 — The allowance analogy and spend intelligence
An attendee compares the setup to giving his high-schooler a wallet instead of a credit card, and asks whether the agent is taught *how* to spend, not just how much. Harshel says there are no built-in "pick the cheapest endpoint" rules; the CLI is extensible enough to add project-level skills like "if approaching $5, switch to cheaper endpoints," analogous to downgrading to cheaper models near a monthly limit. But he observed emergent judgment in a trial run: asked to generate a logo, the agent reasoned that a company logo needs quality and deliberately chose the more expensive image model since the delta was only cents. He calls the allowance framing exactly the right mental model.

### 27:56 — Buying a specialist model: logo generation
His Cursor setup has no image-generation model, so the walletless agent falls back to hand-building an HTML approximation while the funded agent makes an estimate call (quoted 6 cents), pays GPT-image, and polls the async generation endpoint with a 240-second timeout until the image returns. He briefly misreads the cost as 65 cents before correcting to 6 cents. The next tasks — build a launch flyer embedding the logo, then email everything and place a phone call explaining the research — are chosen specifically because the walletless agent has no capability to perform them at all.

### 33:53 — x402 mechanics: HTTP 402 and EIP-3009
Prompted by a question about ACH integration (answer: no ACH, these are crypto wallets funded by on-ramping USDC), he explains the protocol. The HTTP authors reserved status code **402 Payment Required** in the original spec, and it sat dormant for thirty years because there was no means to act on it. With stablecoins there is: rather than refusing access, the seller returns 402 with payment details — send X USDC to this address on this chain. The agent, via the CLI, interprets that, signs an **EIP-3009** authorization committing to pay that address that amount, attaches it as a header, and re-requests the same endpoint. The seller validates the authorization and releases the resource. Settlement happens on chain; no ACH is involved. He confirms this can integrate with ADK and MCP.

### 39:46 — Nanopayments: gas-free, netted micropayments
An attendee presses on whether high-frequency, low-cost settlement is still a proof of concept. Harshel argues it isn't, citing the $24M/30-day volume and a customer charging 0.5 cents — five milli-cents — per API call. That exposes the real bottleneck: even on the most economical blockchains, gas can exceed a payment that small. Circle's answer is **nanopayments**. Buyers deposit into a gateway smart contract; instead of settling each authorization on chain, the seller calls Circle's endpoint, Circle checks the buyer's deposited balance, deducts and reserves against it, and returns success or failure in 50–100 ms. Circle then aggregates hundreds to thousands of authorizations, batches and nets them inside a **trusted execution environment**, and broadcasts one single on-chain transaction — scaling throughput without clogging the network with sub-cent transactions.

### 44:56 — Model choice, and the payoff call
Asked whether reasoning level affects budget behavior, he notes the demo runs Opus 5 at low thinking and fast mode purely for time; a longer run with a heavier model produced "something so spectacular" but took much longer. Cheaper models still make all the right CLI calls — the difference shows up in *which* endpoints they choose and in summary quality. His framing: the CLI is an age-old interface every model already understands. The demo lands when the funded agent sends the email (2 cents) and places an actual outbound phone call (54 cents) — put on speaker, an AI voice reports that the domain is available for $20/year, that the logo and flyer are in the inbox, that the differentiator is development time rather than roast level, and, when redirected mid-call, names Royal Coffee in Oakland's crown jewel microlots at ~$11.60/lb green. He closes by inviting sellers to wrap and monetize their own endpoints in a couple of lines of code and list them on the marketplace.

## Notable Quotes
- "The thing that your agents get stuck at is payments."
- "In the last 30 days alone, agents paid for $24 million worth of information on the internet and 98.8% of it was settled in USDC."
- "What agents need is payments that work like the internet — payments that are real time, low cost, programmable and always on."
- "Any entity, any commodity that can be purchased on the internet by a human should be purchasable by an agent."

## Concepts Introduced
- [[x402 Protocol]] — Reviving HTTP status code 402 so a seller can answer an agent's request with machine-readable payment terms and release the resource on retry.
- [[Nanopayments]] — Gas-free sub-cent payments settled against a gateway smart contract deposit and netted in a TEE into one on-chain transaction.
- [[Agent Wallet]] — A wallet owned and funded per-agent rather than shared from the human's account, so the agent spends its own bounded funds.
- [[Cryptographic Spend Policies]] — Per-session, per-site, and per-day spend caps enforced cryptographically by the CLI rather than by model compliance.
- [[Agent Marketplace]] — A curated discoverability layer of ~1,000 pay-per-call endpoints agents can browse and match against a task at runtime.
- [[EIP-3009 Authorization]] — The signed transfer authorization an agent attaches to its retried HTTP request as proof of payment.
