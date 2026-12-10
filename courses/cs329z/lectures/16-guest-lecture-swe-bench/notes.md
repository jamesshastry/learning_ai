---
type: Lecture Notes
title: "Guest Lecture: SWE-bench"
course: CS 329Z Engineering AI Agents
university: Stanford
lecture_id: "16"
video: https://youtube.com/watch?v=heiGKFgvJvk
tags: [swe-bench, coding-agents, benchmarks, benchmark-construction, github-issues, swe-agent, agent-harness, evaluation, verification, human-signal]
timestamp: 2026-11-16T00:00:00Z
---

# Guest Lecture: SWE-bench

**Course:** CS 329Z Engineering AI Agents
**Video:** [YouTube](https://youtube.com/watch?v=heiGKFgvJvk)
**Slides:** none (fireside chat; the host showed a few photos and screenshots)

## TL;DR
This is a fireside chat about how SWE-bench was built. The guests are Carlos Jimenez and Alexander Wettig, two of its creators (both did PhDs at Princeton and now work at Anthropic). John Yang, the third creator, hosts. They explain why GitHub issues and the pull requests (PRs) that fix them are a natural source of problems and labels. They describe the hard part, which was building working test environments for old versions of real repositories. They explain why a 2% first score was good news, how the benchmark got adopted (Devin, leaderboards, a Docker harness), and why SWE-agent and then SWE-smith came next. They close with advice: look at your data, know where your signal comes from, and look for new sources of human signal for future evals.

## Key Takeaways
- **[[Issue-PR Pairs]] give you problems and labels for free.** Every ML dataset needs a problem and a label. A GitHub issue is a problem, and the PR that fixed it (with its tests) is an expert-written label. Carlos calls SWE-bench "inevitable" once someone noticed this.
- **The idea took a day. The environments took three to four months.** Most of the work was installing old versions of repositories, parsing many test frameworks, and handling edge cases like tests that error for environment reasons. Hand-picking repositories mattered (NumPy was dropped because of hard C dependencies).
- **A small non-zero score is better than 0%.** The best model scored 1.96% at launch. 0% usually means a bug. 2% shows there is something the model can learn. Extra analyses (the [[Oracle Retrieval Setting]] and [[SWE-Llama]]) showed the task gets easier when you simplify it, which helped convince reviewers.
- **Verification taken "from the wild" covers expertise you do not have.** SWE-bench reuses the tests from the real PR ([[Fail-to-Pass and Pass-to-Pass Tests]]). The authors could never have hand-written Matplotlib backend problems. The trade-off: hand-authored benchmarks like Terminal-Bench can apply stricter quality standards because they know their contributors.
- **Adoption is work you do after the paper.** For about a year the team maintained the harness, fixed bugs, ran leaderboards, and moved everything to Docker. Usage took off when Cognition used SWE-bench to launch Devin in March 2024.
- **Benchmark first, then a baseline harness, then training.** SWE-bench (2023) was followed by [[SWE-agent]] (a stronger agent baseline) and, about two years later, [[SWE-smith]] (training data). As models learned to use a terminal, harnesses got lighter ([[Harness Simplification Over Time]]).
- **Know where your signal comes from.** Coding agents now make engineering cheap. But real expert human signal is still the gold standard, and purely model-to-model synthetic evals are usually weaker. Use agents for parts that are easy to check (does the environment install?) and keep human signal for the parts that matter.

## Detailed Notes

### Introductions and the scene in mid-2023 [00:05–05:36]
- John Yang hosts a 60-minute chat, then open questions. He notes the Terminal-Bench team (Lecture 10) drew a lot of inspiration from SWE-bench.
- Carlos Jimenez did his PhD at Princeton on evaluations and still works on evals. Alexander (Alex) Wettig worked on pre-training and long-context training at Princeton, then spent a year at Cursor, and now works on pre-training at Anthropic.
- In spring and summer 2023, long-context models were new. About 100,000 tokens was "long". The SWE-bench baselines used the 32,000-token GPT-4. Long-context evals at the time (for example needle-in-a-haystack) were "a little bit toy or contrived".
- Carlos asked what long context would make possible, such as putting large files or whole code bases into a prompt.
- Coding evals were HumanEval-style function completion and LeetCode-style contest problems. Alex adds that people did not think of agents yet: one step of tokens in, one generation out, then an evaluation function.

### Why GitHub issues and pull requests [05:37–10:51]
- Carlos: any dataset needs problems and labels. GitHub already pairs them: an issue (problem) and the PR that resolves it (an expert human solution). Nobody had put the two together for evaluation. This was more ambitious than LeetCode-style problems, and models were getting good enough to try.
- Alex's main worry was [[Benchmark Contamination]]. The data was public, so models might have seen it in training and could output the exact gold diff with no reasoning. That did not happen. Models were "really, really poor" at the task.
- Getting the data was painful. The GitHub API made you download all issues and all PRs, then link them yourself. Alex guesses that if GitHub had a simple "issue links to this PR" API, models would have pre-trained on the pairs and memorized them.
- Today, any public benchmark can be pushed toward 100% by training on it. A lab that wants to climb it honestly should avoid training on that exact data. Models did improve, but in ways other than copying solutions.

### Launching at 1.96% [11:05–15:36]
- John lists the follow-ups that the creators foresaw: alignment issues (answered by [[SWE-bench Verified]]), harder tasks (SWE-bench Pro), and other ways to use GitHub data. SWE-bench started a wave of "SWE-" named works.
- The best model at launch scored 1.96%, while MMLU (a simpler task) was already at 40-50%.
- Alex: 2% is "much more exciting" than 0%. A 0% score usually means a bug. A non-zero score means there is structure the model can learn from. The task formulation was natural, the data would keep coming, and terminals are fairly deterministic environments, so the team was confident coding agents would become a real capability.
- Carlos: it is hard to show in an eight-page paper that a benchmark is good and not just thrown-together synthetic data. Reviewers liked the extra analyses:
  - In the oracle setting, the model gets only the files the gold patch edits. This raised scores a lot, which shows the task is hard mainly because of finding the right code, and it gets easier when simplified.
  - SWE-Llama, a model the team fine-tuned on SWE-bench-style problems, beat some API models in the oracle setting.

### Execution: one day for the idea, months for the environments [15:39–24:46]
- Students are doing homework 2 (building benchmark tasks), so John asks about execution. Carlos had an early Notion doc with the idea. John found a scikit-learn issue that fit. On day one the three wrote the task formulation on a whiteboard.
- Carlos: within about 15 minutes of talking, the structure was clear: a large supply of problems, with timestamps, and expert solutions in PRs. He worried about being scooped. The real labor was [[Execution Environment Construction]]: building environments where model output can be compared with the human label.
- Alex: the set of repositories was hand-picked. NumPy was considered but dropped. Its C dependencies are complex, and some old dependencies are no longer supported. John spent long hours reading logs while trying to install three-year-old versions. A pipeline might work for recent issues but fail for old PRs. Parsing the different testing frameworks was also hard.
- Edge cases came up around fail-to-pass and pass-to-pass tests. What if a test errors because of an environment problem, such as a missing dependency? How do you treat an undefined pass-to-pass test?
- Today a coding agent can do much of this. In SWE-smith, an agent installs dependencies and parses tests inside the environment. In 2023 the team did it by hand.
- John's advice: use coding agents, but "nothing beats just like getting your hands dirty." Long-tail problems in environments and PRs only show up when you look at the data. The team's phrase was "trudge through mud". Alex adds that they were on a tight deadline and did some quality checks, and SWE-bench Verified later helped a lot.
- The paper's main figure took several days and about 15 rounds of feedback (from advisor Karthik, Shunyu and Ofir) to end up looking almost the same.

### Verification from the wild vs. hand-authored [24:47–28:07]
- Last lecture framed a task as problem statement, environment and verification. SWE-bench took its verification from the real PRs. Later benchmarks such as Terminal-Bench hand-wrote theirs.
- Alex: like MMLU, SWE-bench was collected from the web with some human quality checks. Its strength is a distribution of problems the authors could not write themselves. It draws on the expertise of thousands of programmers. It started as Python only but was easy to extend (SWE-bench Multilingual).
- The trade-off: Terminal-Bench's science track has very high contributor standards. Because those maintainers know their authors, they can ask about alternative solutions. SWE-bench could never ask thousands of open-source contributors that.
- Alex: "we didn't build the perfect benchmark, but we were able to kick off like a huge process." Much paid annotation work in software engineering followed.

### War stories and size [28:07–30:20]
- A favorite bug: before using Docker, the team built environments with conda. Environment names longer than 128 characters caused random, non-deterministic failures.
- John's lesson: environment problems are normal. They suggest you are working on something interesting and tricky.
- They also ran everything on a Slurm cluster without Docker support, so they had to work around non-root permissions.
- John first wanted 10,000 tasks. After the first full run they cut back, mostly because of the API cost, which was small next to what labs spend on evals today.

### Adoption: from tweet to standard [30:20–37:52]
- Carlos released SWE-bench with a tweet in September 2023. For a few months few people used it. Cognition's Devin launch in March 2024 made it widely used.
- Carlos: the attention gap was partly because the team had no track record on this topic. But some people (including Cognition) saw right away that an AI coding product could be built. In hindsight, models do well on verifiable problems with large data sources. At the time there was no RLVR (reinforcement learning with verifiable rewards). People mostly did supervised fine-tuning (SFT), before rollouts and GRPO.
- Carlos: SWE-bench needed a lot of community labor afterwards. For at least a year the team did open-source maintenance, ran leaderboards, fixed bugs and maintained the harness. With Kilian (Lieret) and others they made the agentic setting easier to run.
- Running an agent loop (sending model output into a terminal) was new work. John had done some of it in InterCode, and it was refined in SWE-agent. Think of the benchmark as a product with a good user experience. Marketing also helped (Ofir was active on Twitter).
- Alex: there is an instinct to finish one thing and jump to the next. Putting in the work afterwards, such as moving to Docker and working with people across industry, paid off. The team did not rush to train for SWE-bench. They built an agent baseline first.

### Co-evolving the harness and the benchmark [37:53–44:30]
- The sequence: make the benchmark, then a better baseline with a more flexible harness, then train models for it.
- Carlos: the first baselines were RAG-style. They tested the model's "raw intelligence" without the extra burden of finding files and calling tools.
- SWE-agent was a "pretty heavy harness". It had lots of prompting and safeguards, for example injecting extra prompts when the model ran an illegal command. The team had to "coerce a model that was trained to chat with humans to talk with a computer via the command line."
- As models were trained for this, harnesses became much lighter. For a new, harder problem you may still need to guide the model with a harness to get signal. Once the model can figure out the environment itself, a minimal harness is often best.
- John's example: `rm -r` prints nothing on success. Early models would say they had not removed the file because there was no success message, and run it again. Guardrails were added for things like this.
- Some tools persisted. SWE-agent built a file viewer and editor. Kilian's [[mini-SWE-agent]] (which students use) is bash only. But Codex and Claude Code still have custom tools. Which tools get absorbed into the model and which stay has "no right answer".
- Alex: put yourself in the model's place. It starts each episode cold, with none of the context you assume. Read trajectories to see if it spends many tool calls going down a wrong path that makes sense from its point of view.

### Research habits [44:31–47:59]
- Carlos: people who train models often take the data or the eval for granted. Step through exactly what the model sees. You may find, for example, a missing dependency that makes a task impossible. "Machine learning very frequently works" if the data is there and the structure is reasonable. You just have to fiddle with it.
- Alex: SWE-bench began from an open question in Carlos's notes: "what becomes feasible with super long context models?" (Claude 2 was the first 100K model). Nobody now thinks of SWE-bench as a long-context eval. Open-ended questions can lead to unexpected places.

### What to measure next [48:00–53:35]
- SWE-bench Verified and Multilingual are now fairly saturated, and Multimodal is close.
- John: the trend so far keeps the terminal environment and changes the problem statement, assets and verification: Terminal-Bench (AWS, biology in code), tau-bench (users in the loop).
- Alex: he liked Claude playing Pokemon as an eval. It tests exploring a brand-new environment, which is very different from a code base and terminal. Models keep improving on verifiable tasks, but progress is uneven on the subtle parts of human interaction. Evals there may need a form other than "problem, answer, verify".
- Carlos: SWE-bench took loosely structured internet data and put in labor to get signal from human expertise. PRs are humans encoding their expertise as data. You build the environment and run the model's diff against that human signal. Look for other places where you can connect a problem with human signal ([[Human Signal as Supervision]]).

### Q&A: building evals with coding agents [53:51–01:00:13]
- Q: what does the workflow look like now that models build environments and tasks?
- Carlos: engineering is much cheaper. If a problem is well thought out, models can implement it end to end. But high-quality expert human signal is still the gold standard. Synthetic data (tasks or solutions from models) can work if the model cannot rely on its own knowledge and there is external verification. "Signal has to come from somewhere." Pure model-to-model data is usually weaker unless you add computation, human input, or other work.
- Alex: everyone should build their own workflow. What matters is good interfaces for supervising models. Today John could ask a model to find PRs whose gold solution includes tests, then check what it finds. When agents build many environments, have them report to one dashboard. Spot-check logs, and use an outer agent to summarize. Ask what errors happened and how agents fixed them. You do not want agents to "fix" things in ways that hurt data quality.

### Q&A: roles, rubrics and meaningful metrics [01:00:14–01:12:13]
- On complementary roles such as product managers: a model is a product and gets huge amounts of feedback. Good judgment turns that feedback into a few important points. Better still, turn it into a repeatable, deterministic eval. Evals set the direction for model development, as SWE-bench did for the industry.
- John: OpenAI's Preparedness team ran the human annotation for SWE-bench Verified. They found labelers and developed rubrics. A rubric is cheap to generate, but do you agree with it and care about it? He frames Verified as an alignment project ("is it testing what I actually care about?"), similar in spirit to constitutional AI.
- Q: when you rely on LLM evaluators or non-deterministic setups, how do you know the eval is meaningful?
- Carlos: you have to convince people the metric is meaningful. A "90% on SWE-bench" means little unless you know SWE-bench, yet metrics become authoritative. Most important is that the metric agrees with humans who look at positive and negative outcomes. For variance, you can build several alternative environments and measure which has lower variance.
- Alex: know where the signal comes from. Use agents for parts that are easy to verify, such as environment setup, and keep the true signal in human tests or careful human validation. Have a clear plan in advance: "basically not vibing it out." An eval is like an exam. There is no objective test for a good exam question, but you know a bad one when you see it.

### Q&A: the open question for 2026 and subjective evals [01:12:13–01:22:12]
- Q: what is the 2026 version of "what becomes feasible with super long context models?"
- John: personalization. SWE-smith was partly motivated by asking whether a SymPy maintainer needs one huge model or a small model fine-tuned on SymPy. Personal agents connected to email and bank accounts raise loss of control, so personalization should go with user empowerment.
- A guest: models are very capable, but there are still many things they cannot do. Start from what models can do now and what that leads to. Models are good at computer use, but there are few compelling evals where computer use serves a bigger goal. If a benchmark like SWE-bench can now be built in a day or two with models, it is probably too easy. Ask what becomes possible in a few weeks.
- Q: how should verification change for open-ended, subjective, or personalized tasks? The guests see this as a more ambitious, interactive, multi-step paradigm than SWE-bench. Personalization relates to continual learning, and subjectivity is its own problem. Both have lots of headroom. Focus on one capability, and use any well-structured data that encodes signal. LMArena is a partial testbed.

## Notable Quotes
- "I think that in some respect, I think that SWE-bench would have been inevitable." [06:46]
- "I think getting 2% on a benchmark is much more exciting than getting 0% because if you get 0%, then just empirically, you probably have a bug." [12:53]
- "Nothing beats just like getting your hands dirty." [22:51]
- "So in some sense, we didn't build the perfect benchmark, but we were able to kick off like a huge process." [27:51]
- "Essentially we had to coerce a model that was trained to chat with humans to talk with a computer via the command line." [41:14]
- "Basically, signal has to come from somewhere." [57:00]
- "I think just also generally just having a very clear, high-level idea of what you're doing and basically not vibing it out." [01:11:15]

## Concepts Introduced
- [[SWE-bench]] — benchmark of real GitHub issues where a model must write a patch that makes the repository's tests pass
- [[Issue-PR Pairs]] — a GitHub issue plus the PR that fixed it, used as a natural problem and label
- [[Fail-to-Pass and Pass-to-Pass Tests]] — tests that must start passing after the fix, and tests that must keep passing
- [[Execution Environment Construction]] — installing old repository versions and test frameworks so patches can be run and checked
- [[Oracle Retrieval Setting]] — giving the model only the files the gold patch edits, to separate finding code from fixing it
- [[SWE-Llama]] — the team's fine-tuned open model trained on SWE-bench-style problems
- [[SWE-bench Verified]] — the human-validated 500-task subset, framed here as an alignment project
- [[SWE-agent]] — the agent baseline with a custom interface built after SWE-bench
- [[mini-SWE-agent]] — a minimal, bash-only successor harness
- [[Harness Simplification Over Time]] — harnesses get lighter as models learn to use the environment themselves
- [[SWE-smith]] — automated, agent-driven creation of SWE-bench-style training tasks
- [[Benchmark Contamination]] — the risk that models memorized public issue and PR data
- [[Human Signal as Supervision]] — grounding evals in expert human work, such as PRs, instead of model-to-model data

## Connections to Other Lectures
- **Lecture 10 (Terminal-Bench guest):** Terminal-Bench borrowed SWE-bench's task format but hand-authored its verification. This lecture explains the trade-off.
- **Lecture 13 (Evaluation Fundamentals & Benchmark Design):** the problem / environment / verification template, saturation, and contamination all show up in the SWE-bench story.
- **Lecture 15 (LLM-as-Judge & Evaluation Infrastructure):** unit-test graders, SWE-bench false positives, and checking a metric against human judgment.
- **Lectures 11-12 (Data for Agentic Systems; Data Selection & Quality):** SWE-smith and SWE-bench Verified come from the data lectures; here the authors explain why they came in that order.
- **Lectures 05-06 (Frameworks; Design Patterns & Scaffolds):** harness design and the move from heavy scaffolds to minimal ones such as mini-SWE-agent.
- **Lecture 18 (Coding & Software Agents):** the coding agents that SWE-bench was built to measure.
- Other repo courses: llm-agents-f24 Lecture 06 (Graham Neubig on SWE-bench and the agent-computer interface) and cmu-agents-f26 Lecture 06 (coding agents).

## Open Questions
- What sources of human signal, like issue-PR pairs, exist outside code, and how much labor does it take to connect them to a checkable task?
- How do you evaluate exploration in brand-new environments (like Pokemon) or subtle human interaction, where "problem, answer, verify" does not fit?
- If agents build environments and tasks, how do you stop them from "fixing" problems in ways that quietly lower data quality?
- How should verification work for personalized or subjective tasks where there is no single ground truth?
- Which harness tools will be absorbed into models, and which (like the custom tools in Codex and Claude Code) will stay?
