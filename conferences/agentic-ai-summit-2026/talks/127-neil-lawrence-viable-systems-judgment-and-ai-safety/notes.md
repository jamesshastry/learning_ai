---
type: Talk Notes
title: "Viable Systems, Judgment, and AI Safety"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "127"
speaker: Neil Lawrence
speaker_org: Trent
session_type: talk
video: https://youtube.com/watch?v=bKLPgnaVpEI
tags: [ai-safety, accountability, good-regulator-theorem, agentic-debt, human-authority, cybersecurity, enterprise-deployment]
timestamp: 2026-08-13T00:00:00Z
---

# Viable Systems, Judgment, and AI Safety

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Neil Lawrence (Trent)
**Video:** [YouTube](https://youtube.com/watch?v=bKLPgnaVpEI)

## TL;DR
Lawrence argues that AI safety, as it actually appears on the ground with enterprise customers, is an accountability problem in the narrow social sense: someone has to sign a system off and personally own the consequences. Computers do accounting extremely well but cannot be socially accountable — they cannot be jailed, embarrassed, or fired — and society runs entirely on that human form of accountability, so separating the accounts from the accountability leaves humans on the hook for numbers they do not understand. He grounds this in Conant and Ashby's 1970 good regulator theorem: delegating authority requires a good model of the delegatee (and the delegatee needs a good model of the delegator so it knows when to surface problems), which is exactly what fails when the delegatee is a model too large to understand. Building agentic systems into company workflows under those conditions accrues what he calls agentic debt — downstream trouble from not understanding how your own systems operate. His prescription, drawn from his own company's cybersecurity focus, is to build agents that support the accountable engineers rather than replace them, and to talk to customers far more than the field currently does.

## Key Takeaways
- On the ground, AI safety presents as an accountability problem in the literal sense: a named human must stand up and say "I'm signing that off, that's my responsibility."
- The demand for that accountability is not driven only by the EU AI Act — it comes from enterprise customers unwilling to bet their business on agents they do not understand, and it is not going away.
- "Accounting is in the numbers, accountability is in the human authority and the judgment": machines do the former well and cannot do the latter at all, because they cannot be jailed, embarrassed, or lose their job.
- Separating the accounts from the accountability puts a human in the impossible position of owning outputs they cannot understand or defend — the gap the field has to bridge.
- The good regulator theorem (Conant and Ashby, 1970) formalizes the constraint: to delegate authority you must have a good model of the entity you delegate to — and it runs both ways, since the delegatee needs a good model of the delegator to know when to escalate.
- Delegating authority to a model too large for you to understand how it will solve the problem violates the theorem, and this is visibly what goes wrong in practice.
- Agentic debt: wiring such systems into company workflows stores up downstream trouble because you no longer understand how your own systems operate.
- Lawrence's company focuses on cybersecurity because they judged it the first front of this problem; customers explicitly ask for support for their overwhelmed security engineers rather than replacement of them — a pressure illustrated by Apple switching off its bug bounty system.
- Handing an accountable engineer a system they have never seen and requiring them to sign off on deployment is "absolutely disastrous"; the bridge between hype and hesitancy is customer conversation, which agentic AI currently does too little of.

## Detailed Notes

### 00:02 — Two worlds: everything everywhere all at once vs. not here, not now
Lawrence opens on the cultural gap he works across: the US posture of "everything, everywhere, and all at once" versus the European posture of "something somewhere, but not right now." He notes he was born in New Jersey but lives in the UK, and that his company Trent straddles those worlds — bridging them, he argues, is at the heart of driving success with this technology.

### 00:29 — AI safety as an accountability problem
His framing of what AI safety looks like for real customers is deliberately narrower than the preceding talk's: not accountability in Lovedeep Gondara's auditability sense, but accountability as a person standing up and personally signing something off. He will not predict the world in ten years, but he is confident this requirement is not going away. Finance and clinical settings are the obvious cases, and crucially the pressure comes not only from the EU AI Act but from enterprise customers who will not risk their business on agents they do not understand.

### 01:19 — Accounting versus accountability
The talk's anchor quote: accounting is in the numbers, accountability is in the human authority and the judgment. Computers do accounting very well and accountability badly, because they are not socially accountable — they cannot be sent to jail, cannot be embarrassed, cannot lose their job — and society is built entirely on that form of accountability. The failure mode is separating the human from the accounts: the human ends up unable to understand the numbers and therefore unable to stand behind the accountability they have been assigned.

### 01:58 — The good regulator theorem and devolved authority without judgment
Lawrence names the resulting condition as devolving authority without judgment and grounds it in the 1970 good regulator theorem of Conant and Ashby: to delegate authority, you must have a good model of the entity you are delegating to. His illustration is asking an intern for coffee — you need reasonable confidence they will make coffee rather than hack the NSA for the optimal recipe. The theorem also runs in the other direction: the delegatee needs a good model of the delegator so they know when to surface problems, such as the machine being out of coffee. This is precisely the difficulty with agentic AI — if you delegate to a model so large that you do not understand how it will solve the problem, you are, in his words, stuffed, and this is what he sees going wrong in practice.

### 03:16 — Agentic debt
Avoiding that situation matters because the alternative accrues agentic debt: building unintelligible delegation into company workflow systems stores up downstream trouble, since the organization no longer understands how its own systems operate.

### 03:31 — What his company does: supporting, not replacing, security engineers
This is the work at Trent, focused on cybersecurity because they judged it would be the first front of the problem. Customers reinforce that read: they do not ask for their cybersecurity to be done for them, they ask for support for their security engineers, who are becoming overwhelmed — a pressure Lawrence illustrates with Apple switching off its bug bounty system. Those engineers are the accountable parties inside the business. So agentic AI systems should be built to support them; what cannot be done is walking in with a system they have never seen, do not understand, and must sign off for deployment, which he calls absolutely disastrous.

### 04:21 — Closing: talk to customers, accountability is king
The way to bridge "everything all at once" and "not here, not now" is talking to customers, and Lawrence's diagnosis is that agentic AI is not doing enough of it. He closes on the line that when you deploy, accountability is king.

## Notable Quotes
- "Accounting is in the numbers, accountability is in the human authority and the judgment."
- "They are not socially accountable. They can't be sent to jail. They can't be embarrassed. They can't lose their job. And our society is entirely based on that form of accountability."
- "If you're delegating authority to a model that is so large and so big that you don't understand how it's going to solve the problem, you're stuffed."
- "When we deploy, we have to remember accountability is king."

## Concepts Introduced
- [[Accountability vs Accounting]] — The distinction between machine-computable numbers and the human authority and judgment required to answer for them.
- [[Good Regulator Theorem]] — Conant and Ashby (1970): delegating authority requires a good model of the entity being delegated to, in both directions.
- [[Devolved Authority Without Judgment]] — The failure state of assigning a human responsibility for a system whose behavior they cannot model.
- [[Agentic Debt]] — Downstream organizational trouble accumulated by embedding unintelligible agentic systems into workflows.
- [[Social Accountability]] — The sanction-bearing form of accountability society runs on, unavailable to machines that cannot be jailed, embarrassed, or fired.
- [[Support-Not-Replace Deployment]] — Building agents that assist the already-accountable engineers rather than substituting for them.
