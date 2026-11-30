---
type: Lecture Notes
title: "Fireside Chat with Andrew Ng"
course: CS 329Z Engineering AI Agents
university: Stanford
lecture_id: "14"
video: https://youtube.com/watch?v=aDHf1r6ZZRA
tags: [fireside-chat, agents, error-analysis, evals, verifiable-tasks, human-judgment, coding-agents, code-review, open-weights, ai-education]
timestamp: 2026-11-09T00:00:00Z
---

# Fireside Chat with Andrew Ng

**Course:** CS 329Z Engineering AI Agents
**Video:** [YouTube](https://youtube.com/watch?v=aDHf1r6ZZRA)

## TL;DR
A conversation between a course instructor acting as moderator (the captions do not name them) and Andrew Ng, followed by audience Q&A. Ng's central message for agent builders: the best teams pair fast quick-and-dirty prototyping with a disciplined error-analysis and eval process, and they know how to move from one to the other as a project matures. His central message for the era: AI is jagged. It is superb at verifiable tasks (code, math) and far weaker at judgment tasks, so humans keep a large role, but chatbots used as a crutch hurt learning. The two also disagree productively on whether humans should still review AI-written code. The conversation also covers academic resources, open-weight models, the "knowledge gap" hype, and AI-assisted learning (Learn Vector).

## Key Takeaways
- **Disciplined error analysis separates good agent teams from the rest.** Ng says experienced AI practitioners give strongly correlated advice about what to try next, which suggests building AI systems follows a process rather than being random. Beyond a certain point, the differentiator is a rigorous error-analysis and eval-driven development loop.
- **Process should evolve with project stage.** Early on, build quick, throwaway prototypes (zero to ~80% accuracy fast). Late, build golden sets, rigorous evals and CI regression tests to eke out the last 1% at a time to 90/95/98%. Teams that know only one end fail: the first hit a ceiling of bouncing improvements and regressions, the second can't iterate quickly.
- **You can't predict where an agent will fail, so build a safe prototype and look.** Ng's example: unpublished API rate limits that were far below the documented ones. He recommends a minimal harness (e.g. a bash shell) with sandboxing and monitoring, then focusing effort on what actually breaks.
- **AI is jagged: verifiable tasks versus judgment tasks.** Verifiable tasks can be trained with RL gyms and benchmarked easily, so progress there is fast. Judgment tasks (which architecture, which feature first, which market, when to hire) have no single right answer, and progress needs expensive expert labeling and reward-tuning. People overgeneralize from verifiable wins.
- **Chatbots are built to get work done, not to teach.** Ng cites research (a UPenn study with about 17% lower closed-book scores) that chatbot use raises homework scores but lowers exam scores through cognitive offloading. STEM education, oriented around right answers, must shift toward judgment.
- **Human code review does not scale, so trust must come from other mechanisms.** Ng has stopped reviewing code by eye and relies on testing, guardrails, statistical guarantees and deterministic sandboxing. The moderator prefers review until formal guarantees exist, and proposes making agents emit shorter, human-reviewable code as an objective. Both agree stakes matter (space-shuttle code deserves human review).
- **Fundamentals still matter for steering agents.** Vibe coding without understanding lets the model pick arbitrary design points; knowing the trade-offs (databases, security, latency, maintainability) lets you give the right context and verify decisions.

## Detailed Notes

### What Separates Teams That Build Agentic Workflows Well [00:33–04:51]
- The moderator asks what has changed Ng's view of agents in recent months. Ng says not dramatically. His teams are busy building agentic workflows, and the biggest difference between strong and weak teams is still the ability to return to a **disciplined error-analysis and evals process**.
- Ng observes that advice from experienced AI people on what to try next is "remarkably correlated" (not perfectly, but pretty high), which gives him confidence that engineering AI systems has a real process behind it.
- **Process depends on stage.** Early: quick-and-dirty prototypes, e.g. firing up Codex, Claude Code or OpenCode and prompting repeatedly. You can reach ~80% accuracy fast, but then keep adding and removing prompts and tools, bouncing between improvements and regressions, and hit a ceiling short of production. Late: golden sets, rigorous evals and CI regression testing, slower but able to gain 1% at a time up to the 90-98% needed to deploy.
- The opposite failure also exists: people who have only worked in large companies know only the overly rigorous process and cannot do a fast build-look-decide loop (Ng's example: building four design explorations over a weekend, sharing all four with the team, and deciding). The hard skill is mastering both ends and evolving gradually from one to the other. The moderator notes her course's homework 2 asks students to design test data points for agents; Ng jokes about the next hardest lesson, and she says that is not taught yet.

### Where Agents Fail and Why to Prototype First [04:54–09:00]
- Ng contrasts traditional software (a spec exists; behavior is relatively predictable, though not fully deterministic) with AI systems, where you never quite know in advance what they will do because they are trained on data and the learning process is opaque. Hence engineering AI is more iterative.
- The agent-harness design pattern became popular around the start of this year, and some of his teams use it. His advice: sit down, prompt an LLM, throw together a quick harness, see where it fails, then work systematically.
- For a hobby or class-project coding agent, the failure point is hard to guess: memory compaction, instruction following, tool set, inferring user intent, resource use, token burn. It is easy to spend three months on better tools when a bash shell plus sandboxing guardrails would do.
- Do it responsibly: sandboxing and monitoring so an agent cannot erase production data.
- Example from the weekend: a public API's real rate limits were far below the published thresholds, so the tool was broken and he had to find another. Such things "you have to discover empirically rather than by theorizing."

### Is There a Principled Recipe? Elegance of ML vs. Agents [09:00–14:20]
- The moderator observes that classical ML had a clean formulation (objectives, optimization, guarantees), whereas agent building feels like a scattered, black-box process. She raises recursive self-improvement as a possible principled route when a clear signal exists.
- Ng pushes back on the "elegance" of ML practice: the theory was elegant, but building working systems was error analysis, feature tweaking, data cleaning and cost-of-data trade-offs. Fifteen to twenty years ago, senior faculty told him deep learning was an inelegant empirical mess, and they were right. Perhaps intuition will eventually make agents look elegant too. The moderator clarifies she means that the direction of change was predictable and sometimes provable; agent behavior is harder to anticipate. Ng concedes this.
- His way to corral uncertainty: it is easier to build workflows for tasks people can already do, because error analysis is more systematic. You can compare each agent step with what a human would have done and use that to steer it. Example: an invoice-processing flow (download, PDF to markdown, LLM tags it, route it). Proving brand-new theorems is harder to debug (unless you debug on already-proven ones).
- Businesses mostly automate human tasks not for pure cost saving but to do them a thousand times faster or do a thousand times more of them.

### Human Advantage: Jagged Intelligence, Verifiable vs. Judgment Tasks [14:21–20:29]
- The moderator asks what human advantages remain given anxiety among graduating students and even mathematicians. Ng acknowledges that fresh grads are struggling and job markets feel tighter, yet many tasks remain where people far outperform LLMs.
- **Verifiable tasks** (code, math proofs, factual answers) have objective answers and can be checked automatically. Training techniques are far stronger there: build an RL gym or simulation, let the system try millions of times with automatic grading, and use RL or SFT (labels are easy to get). Benchmarking is also much easier, so we mostly benchmark verifiable tasks.
- **Judgment (unverifiable) tasks** have multiple good and bad answers and a good answer is much more valuable: which system architecture, which product feature first, which slogan, which country or age demographic to target, whether to hire a VP of sales now or in six months, medical diagnosis.
- Getting LLMs to do well here is possible but slow and painful. Frontier labs hire many experts to label data, license related pretraining data, and use mid- and post-training; RL gyms exist but reward functions are imperfect and prone to reward hacking or misalignment, requiring tuning.
- History of overgeneralization: Watson on Jeopardy, AlphaGo, and Deep Blue beating Kasparov each excited people but generalized less than expected. Ng thinks many people are over-optimistic about judgment tasks today and that people have a large remaining role.

### Learning, Skill Atrophy and "AI Chatbots Are Terrible for Learning" [20:29–28:30]
- The moderator notes that judgment comes from learning, but coding agents make homework trivially quick; a study this year showed homework scores rising while exam scores fell. How do we create "productive friction"?
- Ng says society has a problem with how it approaches learning, and he is motivated to work on it. His deliberately provocative claim, which he says is backed by a growing body of rigorous research: **AI chatbots are terrible for learning**. Students using them score higher on homework but lower on closed-book finals, because of **cognitive offloading** (getting the chatbot to think for you). He cites the UPenn study showing about 17% lower closed-book math scores, and worries the effect compounds across years of schooling and among adult professionals.
- Why: chatbots were designed to get work done, not to teach. In theory you can learn from them, as in theory you can learn math by doom-scrolling social media; but that is not how most people use either.
- STEM education has historically taught right answers; with AI mastering right-answer tasks, K-12 and higher ed must be reworked to teach judgment.
- He is excited about **Learn Vector**, a team using AI to build learning experiences designed to help you learn, personalized one-on-one rather than the one-to-many format of Coursera-style courses (more details to come).
- The moderator extends this: objectives for agents should include helping humans learn, understand and oversee what AI produces, since AI output can exceed what humans can digest.

### Should Humans Still Write and Review Code? [28:30–43:40]
- Moderator's two-part question: should we still write code, and should we review it? Ng has pretty much stopped writing code by hand ("I don't miss it") and, long ago, gave up reviewing code by eye because AI generates so much that he would become a massive bottleneck.
- His basis for trust: years of working in AI with systems he does not fully understand, so he relies on rigorous testing, guardrails, sometimes statistical guarantees, and sandboxing enforced by deterministic code. Example: a coding-agent prototype built Friday night with tools restricted to one working directory; he did not worry about the LLM misbehaving because the tools gave no access outside it.
- He also notes human engineers ship buggy code too, and his teams have CI/CD and remediation to compensate.
- The moderator disagrees: with humans you have a mental contract about their effort and risk; with coding agents it is hard to anticipate what may go wrong (she recalls a registration-site example that told one user their password matched another user's). A fully agent-written and agent-reviewed codebase might collapse. Until a formal method says, e.g., 99.8% trust, she would keep review.
- Ng concedes agents have caused real incidents: permanently deleted data and a back door left in a production website. He also doubts he reviews better than a coding agent would.
- **Vibe coding without understanding** produces loophole architectures and security problems; on his team "vibe coding" is almost always followed by "understanding". Without knowing that SQL, NoSQL, document stores and vector databases exist, you cannot give the context for the model to choose well. Repeated reps with agents, including cases caught before production, build a gut for how far to trust things like a sub-agent security review.
- Stakes matter: for 500 lines of space-shuttle code, send a human; for systems where AI writes 10,000 lines, review by eye is the bottleneck.
- **Research direction from the moderator:** human expert patches are short while agent patches are many times longer; make agents output code that is easy for humans (and AI reviewers) to understand, as an optimization objective. Ng "two-thirds agrees": agents write voluminous code (massive CSS for an empty page), shorter code would also help AI review and save tokens. He adds that some AI companies have an incentive to burn tokens, and some harnesses burn more than necessary.

### Academic Research Under Resource Constraints [43:40–47:10]
- The moderator asks about the unique position of academia when frontier labs have vastly more resources, noting long-horizon and multi-agent research needs compute.
- Ng: Stanford is relatively well resourced but not like frontier labs; he has seen professors at other universities ask PhD students to buy GPUs with their own money. But no one in academia has ever felt they had enough resources, and no ML engineer has ever felt they had enough compute. He remains optimistic because conference papers show lots of strong work at far lower resource levels. He is alarmed by research funding cuts in the US and elsewhere, which could damage the institution of academic research beyond recovery.

### Q&A: Open-Weight Models [47:15–49:45]
- Ng is confident open-source and open-weight models will survive. The biggest risk is stifling regulation passed in the name of "false AI safety". He argues AI safety has been used as a weapon against open-weight models, driven by regulatory capture and stifling competition. Momentum and heavyweight corporate backers help, but more people should fight such regulation.
- There is room for both proprietary frontier models and open-weight ones because intelligence is used for easy, medium and hard tasks and different models fit different points.

### Q&A: Knowledge Gap, AI-Native Teams and Upskilling [49:44–57:46]
- An online question asks how AI-native ways of working will reach the broader workforce and how worried we should be about a lasting gap. Ng thinks the knowledge gap is real but hyped beyond reality. Frontier labs release quickly, and he points to the hype around Mythos: once widely available, other models had a decent fraction of its cyber capabilities and the world did not end. Past hype, such as the prompt-engineer job paying hundreds of thousands, evaporated as prompting skills diffused and LLMs stopped needing arcane incantations.
- The bigger, longer gap (about a decade) is practical know-how for applying AI inside banks, healthcare systems and factories. Turning a non-AI-native team into an AI-native one is "really tough" and is not just training individuals; it is about how the team works together.
- The moderator argues that motivated learners can now reach high expertise using chatbots (explanations, visualizations, stories) and that company upskilling will be more organic since domain judgment matters more than raw AI expertise. Ng is less optimistic: motivated people have always been able to learn from books and the internet; AI makes it one step easier but still hard. He and the moderator agree high schoolers' projects are remarkable and that motivation alone may not be enough.

### Q&A: Replacement Fears, Advice for Non-CS Scientists, and AI-Generated Work [57:47–1:07:44]
- To the question whether humans labeling judgment answers will speed up their own replacement: Ng says the bigger risk is people giving up out of a fear that AI will replace them when in reality it cannot, citing a talented high schooler who stopped trying to write because ChatGPT could. Everyone has much more to contribute than ChatGPT, whose writing he finds unclear, missing context and confidently wrong.
- Advice to scientists outside CS: learn generic AI skills (prompting, coding with AI), but also learn the discipline-specific best practices for using AI (marketing, recruiting, legal, science); combined with judgment, this makes AI-native individuals.
- On zero-human-in-the-loop coding and AI controlling knowledge (people read search summaries, not Stack Overflow): Ng expects almost no one to write code by hand and the share of human-reviewed code to dip, which he thinks is fine, much as we trust compilers despite experts being able to beat their assembly. Human code at big companies is often not that good either, and code has a grounding feedback loop (correctness, bugs, product signals) so training on it is not purely self-referential. CS fundamentals remain valuable for steering agents, and humans hold a wide-ranging context and judgment advantage (e.g. a customer's facial expression months ago).
- The moderator adds the societal concern: Wikipedia and Stack Overflow are production communities whose human editors are being flooded with AI content, reducing shared human communities.
- Ng's tip: AI-generated work submitted to a team often lacks clear thinking, and different people have different sensitivity to it. Observation: in domains you know, AI answers look terrible; in domains you do not, they sound great, a sign AI is worse at judgment tasks than people think.

### Q&A: Kids, Education and Learn Vector [1:07:45–1:10:35]
- A parent asks what has worked in education. Ng shares a personal project, a typing game called Typemoles built for his young daughter, who is motivated by cats and unlocking cat costumes; she completed level 25 last weekend. The goal is to ease the path toward teaching responsible AI use.
- Efforts to keep young people from AI are misguided because they will never grow up without it; state moratoria are "a very crude hammer". But chatbots really are bad for learning, so something better is needed. Learn Vector aims for one-to-one experiences where AI meets you where you are and patiently stays until you master the concept.

## Notable Quotes
- "The biggest difference to me between the teams that are able to build agentic workflows really well versus the ones that are less effective at doing so is still the ability to come back to a disciplined error analysis evals kind of process." [01:15]
- "A lot of these things you have to discover empirically rather than by theorizing about it." [08:51]
- "So intelligence is jagged meaning AI is really good at some things and really bad at other things." [16:02]
- "AI chatbots are terrible for learning ... cognitive offloading to a chatbot, which is a technical term for getting a chatbot to think for you, means you learn and retain much less." [23:01]
- "On my team, the phrase vibe coding is almost always followed by the phrase understanding." [37:44]
- "I think the biggest risk is people giving up and opting out because of this fear that AI can replace them when in reality it cannot." [59:02]

## Concepts Introduced
- [[Error Analysis for Agentic Workflows]] — systematically locating where an agent's steps deviate from a human reference and using that to decide what to fix
- [[Evaluation-Driven Development]] — iterating with golden sets, evals and CI regression tests once a prototype hits its ceiling
- [[Quick-and-Dirty Prototyping]] — fast, throwaway builds to discover empirical failure modes early
- [[Agent Harness]] — the scaffold around the model (tools, memory, prompts); a minimal bash-shell harness is a good starting point
- [[Agent Sandbox]] — deterministic restrictions on tool access that bound the damage an agent can do
- [[Jagged Frontier]] — AI is excellent at some tasks and poor at others that seem comparable
- [[Verifiable vs. Judgment Tasks]] — tasks with automatically checkable answers versus ones requiring judgment among many good or bad answers
- [[Reinforcement Learning with Verifiable Rewards]] — RL gyms with automatic grading, the reason verifiable tasks improve fastest
- [[Reward Hacking]] — imperfect reward functions on judgment tasks get exploited or misaligned
- [[Cognitive Offloading]] — letting a chatbot do the thinking, linked to lower closed-book exam performance
- [[Vibe Coding]] — prompting for code without understanding; fine for prototypes, risky without engineering fundamentals
- [[Human Code Review Bottleneck]] — AI writes code faster than humans can review it, pushing trust toward tests and guardrails
- [[Open Weight Models]] — expected to survive alongside closed frontier models, threatened mainly by regulation
- [[Regulatory Capture via Safety Narrative]] — using AI safety arguments to stifle open-weight competition
- [[AI-Native Company]] — teams reorganized around AI; Ng stresses this takes about a decade and is more than individual training

## Connections to Other Lectures
- **Lecture 13 (Evaluation Fundamentals & Benchmark Design) and 15 (LLM-as-Judge & Evaluation Infrastructure):** Ng's error-analysis and golden-set discipline, and the verifiable versus judgment gap, explain why benchmarks skew toward verifiable tasks and why judge-based evaluation is hard.
- **Lecture 06 (Agent Design Patterns & Scaffolds):** the harness-first, minimal-tools approach.
- **Lecture 09 (Optimization) and 11-12 (Data):** expert labeling and RL gyms for judgment tasks.
- **Lecture 10 (Terminal-Bench), 16 (SWE-bench), 18 (Coding & Software Agents):** the verifiable-task coding setting and trust in agent-written code.
- **Lecture 17 (Agent Safety & Guardrails):** sandboxing, guardrails, and the open-weight safety debate.
- Other courses: cme295 lecture 06 (AI Agents) covers coding-agent harnesses and auto-approval.

## Open Questions
- Can agents be trained to write short, human-reviewable code, and would that become a standard objective?
- What evidence or formal guarantees would justify skipping human code review for production systems?
- How do we get reliable training signals and benchmarks for judgment tasks, given reward hacking?
- What learning designs deliver real retention while still using AI, and do they scale beyond one-to-one tutoring (Learn Vector)?
- How should STEM curricula change when right-answer tasks are largely automated?
- Will academic agent research be able to study long-horizon, multi-agent behavior without frontier-scale compute?
