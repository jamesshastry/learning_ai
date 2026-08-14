---
type: Talk Notes
title: "Building Infrastructure for the Agentic Economy"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "43"
speaker: Nikhil Chandhok
speaker_org: Circle
track: plenary
session_type: talk
video: https://youtube.com/watch?v=rZ4yJ2IvWCk
tags: [stablecoins, agentic-payments, programmable-money, usdc, blockchain, agent-infrastructure, transaction-finality, open-architecture]
timestamp: 2026-08-13T00:00:00Z
---

# Building Infrastructure for the Agentic Economy

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Nikhil Chandhok (Circle)
**Video:** [YouTube](https://youtube.com/watch?v=rZ4yJ2IvWCk)

## TL;DR
Circle's argument is that the payments layer, not the model layer, is the binding constraint on an agentic economy: every existing payment rail assumes a human is one step away, present, and available for governance, and that assumption collapses when one agent spawns a hundred sub-agents that each spawn a hundred more. Stablecoins — now on a path to being ordinary regulated money in the US under the GENIUS Act, whose 18-month rulemaking period ends this year — offer programmable, on-chain value that an agent can hold in its own wallet with its own spending rules, without needing a bank account or a credit card. But naively reusing today's blockchain rails also fails: probabilistic finality compounds risk across millions of agents, and a fully public ledger leaks too much information for real economic activity. Chandhok frames the design opportunity by analogy to Tesla FSD: instead of building agents that must cope with the existing road system, you can rebuild the highway system itself. Circle's answer is an open architecture — agents as public-internet endpoints transacting in any stablecoin, not just USDC — shipped as an agent marketplace and CLI.

## Key Takeaways
- The GENIUS Act, passed in the US in June of the prior year, puts stablecoins on an 18-month rulemaking clock ending this year; by next year USDC should function as ordinary money for real companies and people.
- USDC's original user is someone outside dollar banking rails: of ~8 billion people worldwide, ~6 billion have a phone but no practical way to transact in dollars, versus ~330 million Americans who mostly have good banking.
- The core bet: agents will become endpoints on the public internet the way websites are, and there will eventually be more agents than humans — the same trajectory web pages already took.
- Existing rails break at agent scale not because agents can't hold a credit card, but because recursive delegation (an agent spawning 100 sub-agents, each spawning 100 more) requires per-agent value, per-agent governance, and programmable per-action limits.
- Programmable money lets every agent in that tree hold its own on-chain wallet with rules governing it, and lets all activity be tracked in the open — without a bank account or card per agent.
- Probabilistic finality is unacceptable at agent scale: card payments only settle after the issuing bank clears funds, and that uncertainty compounds across millions of agent-to-agent transactions, so on-chain transfers need absolute finality.
- Full ledger transparency is a liability, not just a feature: a public wallet balance leaks too much information to conduct real economic activity, so auditability and confidentiality have to be reconciled.
- The unifying failure mode across every legacy assumption is that payment systems assume a human is one step away, always ready, and present for governance.
- Circle's shipped answer is an open, multi-stablecoin architecture with an agent marketplace and CLI for task-based work (inference, research, code generation), supporting payments described as small as a millionth of a percent, "operated by agents, for agents and off agents."

## Detailed Notes

### 00:09 — Circle, stablecoins, and why the GENIUS Act changes the framing
Chandhok opens by establishing credentials and context: he works at Circle, a stablecoin issuer. For an audience that may only know stablecoins through their crypto roots — Bitcoin, Ethereum — he draws a sharp line at the regulatory boundary. As of June the previous year, the US passed the GENIUS Act, which makes it possible for anyone to transact in stablecoins the way they transact in money. The law carries an 18-month rulemaking period that ends at the close of this year; by next year GENIUS is live and USDC is on track to be legal tender in the United States. His roots are in the on-chain blockchain ecosystem that USDC came out of, and the point of the framing is that stablecoins have crossed from speculative instrument to real money.

### 01:16 — Outward-facing money versus inward-facing agent governance
He notes that most of the day's discussion — agents, agent governance, agent security — has been inward facing. USDC is the opposite: it is open money that lives on the public internet rather than inside a bank, with transactions visible on chain. The typical USDC user today, though changing rapidly, is someone without access to dollar banking rails. He sizes the gap plainly: roughly 330 million people in the US mostly have good banking and can easily obtain a dollar account and dollar payment methods, but of ~8 billion people globally, ~6 billion have a phone and no real way to transact in dollars. USDC's first achievement was making dollar interaction possible for that population.

### 02:24 — The bet: agents as internet endpoints, and the FSD analogy
The forward-looking claim is that agents, like money, are going to turn outwards — they will be endpoints on the internet much as websites are, and the race to build them starts as soon as the underlying technology is right. He analogizes to Tesla's Full Self-Driving: FSD was designed on the assumption that the roads are not going to change. The interesting question is what you could build if you were allowed to redo the entire transportation system, the entire highway system. That is how Circle thinks about combining agents with USDC — not adapting agents to existing rails, but redesigning the rails.

### 03:05 — Why existing financial rails break under recursive agent delegation
Two concrete failures. First, agents don't tap to pay; a dominant consumer modality simply has no agent equivalent. Second, agents *can* plug into existing rails — you can hand your agent your credit card and tell it to spend — but that breaks the moment your agent spawns 100 sub-agents. Each sub-agent needs value, each needs governance, and each of their actions needs to be programmable. Existing payment rails cannot do this. He observes that much of commerce, and even sophisticated platform systems like Android, is shaped around what payments can and cannot enable. Stablecoins provide programmable money to which you can assign logic, so an agent tree of 100-then-100 agents can give each node its own on-chain wallet with rules governing that wallet, and all tracking happens in the open — no bank account, no credit card required.

### 04:23 — Finality: why "probably settled" compounds into systemic risk
The next broken assumption is finality — when a payment from A to B is actually final. Both traditional and on-chain systems have a notion of it, and it matters more than it appears. When an agent swipes a credit card, the merchant only receives money after the issuing bank clears the funds, so there is no full finality at the moment of the transaction. On chain you want absolute finality for the movement from wallet 1 to wallet 2, because probabilistic finality compounds risk across the system. Extrapolate to a future with millions of agents — more agents than humans, which is already true of web pages and websites on today's internet — and probabilistic finality becomes untenable.

### 05:25 — Public ledgers, information leakage, and trust at the wrong layer
Blockchain payments so far happen in the open on a public ledger. That is excellent for auditability but poor for conducting real economic value: if his wallet is fully public and anyone can see his balance, he leaks too much information to transact meaningfully. Related, systems today assume trust can live at the application layer; at agent scale that assumption is very difficult to sustain. He summarizes the through-line: each assumption breaks for a reason, and the shared reason is that every current payment system — the machinery that moves all value — assumes the human is one step away, always ready, and present for governance.

### 06:15 — Open architecture as the fix, and the web's own history as precedent
Circle's proposed fix is open architecture: agents running on open systems, able to interact with other agents on those open systems, with payments for those interactions settling not just in Circle's stablecoin but in any stablecoin available in the market. It is open by design and open by necessity, because that is how the web itself evolved — from a handful of NNTP and FTP servers in the early 90s to an innumerable population of websites and web pages.

### 06:53 — What Circle shipped: an agent marketplace and CLI
He closes on the product. Circle is doing this at its agents site, with a CLI he invites the audience to try. It is a marketplace of task-based activity where payments can go as low as a millionth of a percent to get a task done. People are trying varied tasks — "go infer this for me," "go do this research," "go write this piece of code for me" — and the whole thing is designed to be operated by agents, for agents, and off agents.

## Notable Quotes
- "Our bet is like agents are going to be like endpoints are going to be endpoints on the Internet, much like websites are endpoints on the Internet."
- "FSD was designed with the assumption that the roads are not gonna change. But like what if you could design with the assumptions that you could actually redo the entire transportation system, you could redo the entire highway system."
- "Every assumption in our current payment system... assumes that the human is one step away, is always ready, is present for governance."
- "All of this is designed to be operated by agents, for agents and off agents."

## Concepts Introduced
- [[Stablecoin]] — A dollar-denominated digital money that lives on the public internet rather than inside a bank, now regulated in the US under the GENIUS Act.
- [[Programmable Money]] — Value you can attach logic and spending rules to, so an agent can transact without a bank account or credit card.
- [[Transaction Finality]] — The point at which a payment is irreversibly settled; probabilistic finality compounds risk across millions of agent transactions.
- [[Recursive Agent Delegation]] — An agent spawning sub-agents that spawn further sub-agents, each requiring its own value, governance, and programmable action limits.
- [[Open Architecture for Agent Payments]] — Circle's design stance: agents on open systems transacting with each other in any stablecoin, mirroring how the web itself grew.
- [[Agent-to-Agent Marketplace]] — A task marketplace with micropayment settlement, operated by agents for agents.
