---
type: Talk Notes
title: "Opportunities and Challenges for Long Horizon Agents"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "16"
speaker: Jerry Tworek
speaker_org: Core Automation
track: plenary
session_type: talk
video: https://youtube.com/watch?v=6lPGqZRUr0M
tags: [long-horizon-agents, reinforcement-learning, test-time-compute, credit-assignment, value-functions, continual-learning, agent-harness, auto-research]
timestamp: 2026-08-13T00:00:00Z
---

# Opportunities and Challenges for Long Horizon Agents

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Jerry Tworek (Core Automation)
**Video:** [YouTube](https://youtube.com/watch?v=6lPGqZRUr0M)

## TL;DR
Agents work today, but only barely and only briefly: the speaker's own median Codex session runs about 10 minutes (mean ~20), and he asks why that number is not far higher. Scaling reinforcement learning solved the classic problem of exponentially compounding per-step failure by teaching models to recover from their own mistakes and to keep thinking productively for longer, ushering in the test-time compute era where frontier readouts now reach 12–16 hour task horizons. But naive scaling to arbitrarily long horizons runs into two hard walls: the learning signal per unit cost decays *quadratically* in trajectory length (cost ∝ n, information ∝ 1/n, since modern RL gives one reward for the whole trajectory with no intra-trajectory credit assignment), and wall-clock latency means a 12-hour rollout buys you roughly two gradient steps a day, ~14 a week, ~60 a month. Today's workaround is harnesses — `/goal`-style loops in Codex and Claude Code, plan mode, sub-agents — that glue long work out of short-horizon competence, but these are not back-propagated through, and historically whatever can be back-propagated through wins. The open bets he names are better value functions (high payoff, deep skepticism) and continual learning (his preferred answer, still unsolved).

## Key Takeaways
- The era of agents is roughly one year old: o3, released in April of the prior year, was in his view the first genuinely agentic model, so both models and products remain very early.
- His working definition of an agent has four parts: uses tools, is asynchronous, is goal-oriented (you give a high-level goal and the agent fills in the blanks), and operates over long horizons.
- Before RL scaling, per-step stochasticity gave an exponentially growing chance of derailment over a trajectory — the classic RL failure mode and the reason agents did not work for years.
- Scaling RL to much larger compute produced a recipe where models train on their own trajectories and learn to recover from their own mistakes; capability improved log-linearly with compute, and — the bigger mindset shift — performance improved with more thinking tokens spent at test time.
- Frontier task-horizon readouts now sit around 12 to 16 hours of autonomous work.
- The economics are unfavorable: sampling an n-token trajectory costs ~n (worse with quadratic attention), while a single trajectory-level reward with no token-level credit assignment yields ~1/n information per token — so the learning signal per dollar decays quadratically in horizon, not linearly.
- Latency is the harder wall: a 12-hour rollout followed by a gradient step allows ~2 steps/day, ~14/week, ~60/month — not a viable training loop in a field where no one has time.
- Current long-horizon capability comes from harnesses layered on short-horizon skill — `/goal` in Codex and Claude Code, plan mode, sub-agents — which work well but are not native, not trained, and not back-propagated through.
- Auto research is the clearest failure case: rollouts make fast early progress then stall, because research is inherently serial and long horizon; he has seen no particularly successful auto-research rollout with today's models.
- Two candidate directions: good value functions (would essentially solve arbitrary-horizon problems, but finding one is often harder than solving the task itself) and continual learning (update the model every day inside the long loop so tomorrow's attempt is made by a better model).

## Detailed Notes

### 00:03 — The 10-Minute Ceiling
He opens with a personal metric rather than a benchmark: his median Codex session is about 10 minutes, the mean about 20. The framing question for the whole talk is why that is not more — why agents do not work for him for longer. He argues we already live in the era of agents but are extremely early in it, dating the era to o3's release in April of the previous year as the first really agentic model. Models have improved vastly since, products are improving, adoption is arriving, and a great deal remains unfigured-out — which he frames as the opportunity of the moment for the coming decades of agent proliferation.

### 01:23 — What Makes an Agent an Agent
He concedes "agent" is a fuzzy term and offers a four-part working definition instead of a crisp one. Agents use tools, because an agent should be able to act on your behalf. Agents are most likely asynchronous: you tell it something and it goes off and does the work. Agents are goal-oriented — you specify something high-level and the agent fills in the blanks. And agents work over long horizons; you are not doing back-and-forth every five minutes.

### 02:08 — Compounding Failure and Why RL Was Needed
Extending the time an agent works surfaces an obvious problem: the neural networks are probabilistic and fail at every step, so the chance something goes wrong grows exponentially in trajectory length. This is the classical assumption from the reinforcement learning literature and, he argues, the reason agents did not exist for many years — the networks simply got off the rails. The unlock came when he and his team scaled RL to larger and larger amounts of compute and found a recipe that let models train on their own trajectories and recover from their own mistakes, which made them start succeeding at progressively harder tasks.

### 03:08 — Test-Time Compute and Token Maxing
Two things fell out of that scaling. The expected one: capability improves proportionally on a log plot with compute spent. The more consequential one, which he calls one of the most important mindset shifts in machine learning of recent years: the more the model thinks — the more tokens it spends on a task — the better it performs. RL-trained models not only escaped the exponential-failure trap but kept thinking productively for longer, so a longer trajectory yields better results. This is the test-time compute era and "token maxing."

### 03:59 — The Horizon Curve and the Tempting Answer
He puts up the now-familiar plot of how long agents can work for us, which has reached new heights since RL scaling began, with the latest readouts around 12 to 16 hours for the best frontier models today. The tempting conclusion is that RL works, money can be thrown at it, and continued scaling will yield agents that work for arbitrarily long. He spends the rest of the talk arguing that this is not the case.

### 04:37 — Problem One: Quadratic Decay of Learning Signal per Dollar
The economics are unfavorable. Sampling a trajectory of length n costs roughly proportional to n — slightly worse with quadratic attention, but treat cost per token as fixed. Meanwhile, today's RL algorithms assign a single reward to the whole trajectory; there are no real credit assignment methods in modern RL to attribute that reward to specific tokens. So information per token is roughly 1/n while cost is n, meaning the learning signal decays quadratically in horizon. If the relationship were linear, doubling the agent's working time for double the money would be a perfectly reasonable deal, and the big labs are very good at spending a lot of money training models. Quadratic makes that scaling brutal — considerably harder than it looks at first sight.

### 06:13 — Problem Two: Latency
The second problem is harder. Sampling a 12-hour agent trajectory takes 12 hours; then you take a gradient step to reinforce successful trajectories, then you sample another 12-hour trajectory. That yields roughly two gradient steps a day, about 14 a week, about 60 a month. Whatever else that is, it is not a fast training method — and in today's world, despite the flood of investment, no one has time. Training for very long trajectories and long-horizon thinking is therefore meaningfully harder than many realize.

### 07:16 — Harnesses: The Current Workaround
Essentially all progress in long-horizon agency today comes from putting some kind of harness on top of a model that is very good at short-horizon tasks, because a great deal of long-horizon work can be glued together successfully out of smaller pieces. He names concrete mechanisms: the `/goal` command in Codex and Claude Code, which fixes a goal, lets the model run as long as it can, then revisits and continues; plan mode; and sub-agents. These are effective but he flags their structural weakness — they are not native to the model, not back-propagated through, and not trained. The history of machine learning, he notes, is that whatever we can back-propagate through beats what we cannot.

### 08:25 — Auto Research as the Diagnostic Case
Auto research is where the limitation is most visible. The story of almost every auto-research rollout is the same: a lot of progress early, then it stalls. He has not yet seen a particularly successful auto-research rollout with today's models. His diagnosis is that research is inherently hard, serial, and long horizon — precisely the shape of task that does not glue together well out of short-horizon thinking.

### 09:11 — How Did Humans Learn Long-Horizon Goals?
He turns to a human analogy: Andrew Wiles spent seven years on the single goal of proving Fermat's Last Theorem, and succeeded. How do we train models to do seven-year projects? He then reports asking ChatGPT when humans began developing long-term planning, and relays its numbers: roughly 10,000 generations of humans since we could do any significant long-term planning, and roughly 120 billion people over that span. Half-jokingly, he suggests maybe that is the budget — 10,000 gradient steps and 120 billion trajectories — and adds that gradient descent is more sample-efficient than evolution, so perhaps we need less.

### 10:21 — Value Functions: High Payoff, Real Skepticism
Value functions are one research direction that could genuinely help; good value functions for AI research would be extremely useful. At some point the field basically threw value functions out of RL on large language models and found it worked fine without them. He is skeptical about how much progress is achievable: very often finding a good value function is much harder than solving the problem you are trying to solve. But the payoff is unambiguous — if someone figures out value functions, arbitrarily long-horizon problems become solvable.

### 11:09 — Continual Learning and the Closing Case
Continual learning attacks the problem from the other side: update the model inside the loop. In a seven-year "prove this theorem" loop, you repeat the task every day, but not with the same model — the model updates on new data, learns something, and improves each day. He thinks this would work very well; the question is how, and it remains unsolved. He closes by arguing this is one of the most valid things to work on right now: with long-horizon agents you can point agents at hard research problems and have them run companies, an extremely economically valuable long-horizon task. And personally, if he delegates to an agent, he does not want to be telling it what to do every 30 minutes.

## Notable Quotes
- "the more the model thinks the more tokens it spends on a task its performance improves"
- "your learning signal decays quadratically in the length of your of your trajectory"
- "the history of machine learning has always been that whatever we can back propagate through wins with things that we that we that we cannot."
- "Very often finding a good value function is much harder than solving the problem we are we are trying to solve."
- "the objective is agents that can keep going for us and keep getting better over time."

## Concepts Introduced
- [[Long Horizon Agents]] — Tool-using, async, goal-oriented systems that work autonomously over extended stretches of time rather than in short interactive turns.
- [[Compounding Trajectory Failure]] — The classical RL observation that per-step stochasticity gives an exponentially growing chance of derailment as trajectory length increases.
- [[Test-Time Compute Scaling]] — The finding that model performance improves with the number of thinking tokens spent on a task, independent of further training.
- [[Quadratic Learning Signal Decay]] — Cost grows as n while information per token falls as 1/n under trajectory-level rewards, so signal per dollar decays quadratically in horizon.
- [[Agent Harness]] — Untrained scaffolding (`/goal`, plan mode, sub-agents) that composes long-horizon work out of a model's short-horizon competence.
- [[Auto Research]] — Autonomous AI-driven research rollouts, which reliably progress early then stall because research is serial and long horizon.
- [[Value Function]] — A learned estimate of state value that would enable long-horizon credit assignment, but is often harder to find than the solution itself.
- [[Continual Learning]] — Updating model weights on new data inside a long-running loop so each day's attempt is made by a better model.
