---
type: Lecture Notes
title: "Course Overview"
course: CS 329A Self-Improving AI Agents
university: Stanford
lecture_id: "01"
video: https://youtube.com/watch?v=6YnLB0XbTnI
tags: [self-improving-agents, scaling-laws, chain-of-thought, test-time-compute, repeated-sampling, reasoning-models, agentic-workflows, verifiers, coding-agents, deep-research]
timestamp: 2025-09-22T00:00:00Z
---

# Course Overview

**Course:** CS 329A Self-Improving AI Agents
**Video:** [YouTube](https://youtube.com/watch?v=6YnLB0XbTnI)

## TL;DR
The opening lecture of CS 329A traces how LLMs got to agents, in three steps. Aakanksha Chowdhery first covers the era of parameter, data, and compute scaling (scaling laws, few-shot learning, emergent chain of thought) and the ChatGPT recipe of pre-training, fine-tuning, instruction tuning, and RLHF. Azalia Mirhoseini then covers the shift to inference-time scaling: Large Language Monkeys (repeated sampling plus a verifier), log-linear test-time scaling in o1, and reasoning models that analyze, decompose, and self-correct. Finally the lecture frames agents as models that pursue a goal, act, get feedback, and decide when to stop. It lays out the building blocks of agentic workflows (LLM calls, verifiers, judges, tool calls, chaining, routing, parallelization, orchestrators), the main application areas (coding, customer support, deep research, AI scientists), and why verification and self-improvement are the bottlenecks the course addresses. The second half is logistics.

## Key Takeaways
- **Scaling worked, then got supplemented.** Test loss falls predictably with compute, data, and parameters. Model sizes went from BERT (340M) and GPT-2 (1.5B) to GPT-3 (175B), PaLM (540B), and GPT-4 (estimated trillions). New abilities such as few-shot learning and chain of thought appeared only at larger sizes, and nobody could predict that in advance.
- **Pre-training alone does not make a ChatGPT.** The leap over GPT-3 came from fine-tuning on high-quality data, instruction tuning, and RLHF with a reward model built from human preference ratings. These steps align the model with human goals and values.
- **Inference is a second scaling axis.** In Large Language Monkeys, sampling up to 10,000 times per problem with a verifier lets Llama-3-8B-class models beat GPT-4o's single-sample coverage on math and code. Models know more than one attempt reveals, and capability is gated on finding the right sample.
- **Reasoning models turn that into training.** Test-time scaling is log-linear (o1 on AIME, pass@1 versus log compute). It also generates synthetic data (correct traces on math and code) that feeds back into fine-tuning and RL. The course calls this self-improvement.
- **Agent means goal, actions, feedback, stopping.** A chatbot is single-turn. An agent plans steps, interacts with an environment and tools, corrects itself from feedback, and stops when done or when it decides it cannot succeed. Memory is needed to stay on track.
- **Most real systems are still hand-built workflows.** LLM calls, verifiers, judges, and tool calls get wired together by prompt chaining, routing, parallelization, orchestrator-workers, and evaluator loops. Open-ended loops are only starting to work, mainly in coding and research.
- **Verification is the bottleneck.** The generator-verifier gap means models can cheaply produce many candidates, but improvement needs reliable feedback. This works for math and code and is hard for open-ended tasks, where human feedback becomes the limit.

## Detailed Notes

### Introductions and Plan [00:00–02:20]
- The instructors are Aakanksha Chowdhery (adjunct professor at Stanford, research at Reflection AI) and Azalia Mirhoseini (assistant professor, Stanford CS). They met at Google Brain; Chowdhery worked at Google DeepMind and Mirhoseini on Claude at Anthropic and Gemini at Google DeepMind. This is the second offering of the course.
- Plan: first half is an LLM overview (scaling trends over five years) and what the course covers. Second half is logistics. The course site is cs329a.stanford.edu.

### Scaling Laws and Model Growth [02:23–05:00]
- Since GPT-3, bigger models get better. BERT and T5 were good, but larger parameter counts improved them a lot. This gave the **scaling laws** for pre-trained base models. Test loss falls as compute grows (x-axis) and also as dataset size grows, and again as layers and parameters increase.
- Model sizes from 2018 to about 2024 grew almost monotonically: BERT 340M, GPT-2 1.5B, GPT-3 175B, PaLM 540B, GPT-4 estimated at trillions. "Large" in LLM refers to this growth. The speakers say this pre-training scaling started to show signs of saturation last year.

### What Size Buys: Few-Shot Learning and Emergence [05:00–11:00]
- Three benefits of bigger models: steady benchmark gains (language and reasoning), few-shot learning, and emergent behavior.
- **Zero-shot vs few-shot** is shown with translation: a task description alone (zero-shot) versus the description plus a few worked examples. Earlier models needed domain fine-tuning, so few-shot prompting makes prototyping easy. GPT-3 and PaLM brought this across many tasks.
- **Emergence:** loss is predictable, but new behaviors appear that were not predicted until larger models existed. The key example is **chain of thought**. The prompt includes a worked reasoning path (Roger has 5 tennis balls, buys 2 cans of 3 balls: 5 + 6 = 11), not just the answer.
- On a math dataset, small models (about 8B for LaMDA, about 7B for GPT) gain nothing from chain of thought. Larger models, and PaLM at larger sizes, benefit sharply. Other abilities such as modular arithmetic and word unscrambling also jump at a threshold size. Frontier labs keep pushing scale partly to find more of these.

### The ChatGPT Recipe: Fine-Tuning, Instruction Tuning, RLHF [10:50–19:20]
- ChatGPT launched in November 2022 and reached a million users in five days, far faster than earlier famous services.
- Pipeline: (1) **pre-training** by next-token prediction on everything. (2) **Fine-tuning** with next-token prediction on much higher-quality data (books, essays, data companies pay very large sums for). (3) **Instruction tuning** with instruction and question-answer pairs, a mix of human-written, templated, and synthetic data, including chain-of-thought answers. Data quality and breadth matter a great deal at this stage. (4) **RLHF**.
- Alignment motivation: a pre-trained model only knows statistical facts about the world and has no sense of right and wrong or of following instructions. Fine-tuning on curated data improves sensibleness and safety.
- **RLHF** differs from supervised fine-tuning in how the objective is built. Humans (sometimes experts) rate model answers, which yields a **reward model**. The LLM is then optimized so its generations score well under that reward model. Different reward types (correctness, helpfulness, specificity, harmlessness) can be weighted by what the developer cares about.

### Inference Scaling: Large Language Monkeys [19:35–28:15]
- For about a year and a half, **inference** has been a second frontier next to pre-training and fine-tuning. Mirhoseini presents her lab's work **Large Language Monkeys**, named for the infinite monkey theorem: treat the LLM as the monkey and sample many solutions in parallel.
- Setup: sample many responses to one problem and use a **verifier** (for example, unit tests for code) to select a correct one. This works because generation is stochastic, and **temperature** controls diversity.
- Result: on math and coding benchmarks, going from 1 to 10,000 samples per problem, **coverage** (the fraction of problems solved by at least one sample) rises steadily. Llama-3-8B and a 70B-scale model, worse than GPT-4o at one sample, surpass it with enough samples. For some hard problems only three or four of the 10,000 samples were correct. Weights are never changed, hence "inference scaling."
- Q&A: parallel samples limit the latency cost but not the compute cost, and the frontier of cost trade-offs is covered later. Without a verifier, one needs LLM judges, learned reward functions, or tools (a lecture is dedicated to verifiers). Temperature much above about 1.2 degrades into gibberish, so other tricks are needed for diversity.

### Reasoning Models and Self-Improvement [28:16–40:40]
- DeepSeek (December 2024), o1 (OpenAI, last September), and Gemini thinking models combine **test-time scaling with fine-tuning**: the model generates lots of reasoning attempts on problems with known answers (math) or checkable ones (code), and the good data is used to fine-tune it further. This is the "self-improving" piece the course emphasizes, and the instructors call it open-ended.
- o1 showed a **log-linear** relationship: AIME pass@1 accuracy grows with log test-time compute. Previously such scaling had been shown for training compute only.
- Skills of thinking models: problem analysis, task decomposition, self-evolution (try, get feedback from tests or a calculator, adapt), self-correction, and alternative proposals with backtracking. Unlike hand-written chain-of-thought prompts, the model produces its own chain of thought. The bash transpose-matrix example shows analysis, decomposition, and a mid-trace "wait, something's wrong" correction.
- Reasoning models beat GPT-4o on math, data analysis, and programming, but not on personal writing or text editing.
- Q&A highlights: repeated sampling measures coverage (pass@k), while RL training raises pass@1 by teaching the model which chain is correct. Reasoning traces are best generated by the larger model, with a smaller one summarizing, and models tend to prefer their own traces even over those of better models (to be revisited with SWiRL and with outcome and process reward models). Training details of reasoning models are not published. Adapting sample count to problem difficulty has little published work, though reward-model-guided approaches are a natural direction.

### From LLMs to Agents [40:44–48:05]
- Chatbots and reasoning models are mostly single-turn and don't accomplish tasks. In the last few months, agents such as Claude Code, Codex, and deep research tools made end-to-end workflows possible (for example, researching where to rent a home and writing pros and cons).
- An **agent** has a goal, plans steps, interacts with an environment, corrects based on feedback, and stops when it succeeds or concludes it cannot. It may need tools external to the model and memory to stay on task.
- Today's practical systems are mostly **agentic workflows** with hand-built structure (one model proposes, another judges and accepts; deep research fans out LLM calls and aggregates). Open-ended action-feedback loops are only showing "signs of life," chiefly in coding and research.
- Building blocks: LLM calls, verifiers, critics or judges (LLM-as-a-judge), tool calls (web search, weather), and patterns of **prompt chaining**, **routing** (send hard tasks down a more complex path), **parallelization** (sectioning or voting, as in deep research keyword fan-out), an **orchestrator** LLM that plans (Claude Code writes a plan first), and an **evaluator**. These require better planning, multi-step reasoning, and self-improvement, which map to later lectures.

### Coding Agents and Why They Now Work [48:09–53:50]
- A coding agent works through a terminal: navigate the repo, search, view and edit files, run commands, and loop on output. This was unreliable a year ago and is now starting to be.
- The paradigm is mostly the same. The differences are stronger models and better RL with verifiable rewards, plus a self-improvement loop where better models write more reliable tests (CodeMonkeys is the cited example of generating unit tests to verify code).
- **Generator-verifier gap:** generating candidates is easy, but knowing which are good needs feedback. Where feedback is cheap (math, code) models keep improving, and for creative writing human feedback is a bottleneck. Mirhoseini's lab paper on combining verifiers is previewed.
- Open question raised by a student: is the gain from RL or from diverse pre-training? There is no consensus. If pre-training already contains a correct solution among many samples, RL mostly raises pass@1, which does not explain the size of the jump. Others argue continued RL keeps improving models.
- Agents must also clarify user intent, since users under-specify tasks, and need to know how to verify success.

### Applications: Coding, Customer Support, Research, AI Scientists [53:50–58:05]
- **Software engineering:** repetitive work such as code migrations, version upgrades, restructuring, data engineering (extract and clean), warehouse migration, and unit tests.
- **Customer support:** live transcription, knowledge assist (the agent consults an LLM over a knowledge base and surfaces an article, better than plain search), smart reply, call summaries, and early end-to-end handling.
- **Deep research:** given a topic (example: the 2022 Winter Olympics opening ceremony), identify references, build an outline, filter and summarize sources, and write a full-length article. A homework uses this.
- **AI scientists** (the AI Scientist paper): idea generation, experiment iteration, and paper write-up. Even with hallucination, the breadth of ideas can fall outside what a researcher would think of.

### Emergence Q&A and Course Logistics [58:10–1:09:35]
- Chain of thought was *not* designed in. It was discovered when hard problems showed better results with reasoning chains (GSM8K showed early signs, then PaLM made it a big deal, for example explaining jokes). Reasoning models are now explicitly trained to think and are converging on deciding when much reasoning is needed. Planning, multi-step reasoning, and self-correction are capabilities the field looks for.
- Logistics (one line): three homeworks (50% of grade), a research-style team project (2 to 4 people, 50%) with proposal, midterm presentation, report, and poster session on December 12; no vibe-coded apps or surveys; audits are not allowed.

## Notable Quotes
- "It seems like the models already know a whole lot more than what you get out of them when you just ask them once." [23:19]
- "The model itself is producing this chain of thought." [33:56]
- "Models, surprisingly or not surprisingly, like their own traces a lot more." [38:38]
- "Having some notion of a goal, taking actions towards that goal, getting the feedback, and then deciding when to stop, that's what makes agents different from the chatbot times." [42:53]
- "We want something more than vibe coding, basically." [01:05:24]

## Concepts Introduced
- [[Scaling Laws]] — test loss falls predictably with more compute, data, and parameters
- [[Emergent Abilities]] — capabilities such as few-shot learning and chain of thought that appear only at larger scale
- [[Chain of Thought]] — reasoning steps in the prompt or output that let larger models solve harder problems
- [[RLHF]] — reward model from human preference ratings used to align LLM outputs
- [[Repeated Sampling]] — sampling many answers per problem and selecting with a verifier (Large Language Monkeys)
- [[Test-Time Compute]] — spending more inference compute, with weights fixed, for better answers
- [[Pass@k]] — coverage metric (solved by any of k samples), contrasted with pass@1
- [[Verifier]] — mechanism such as unit tests that checks whether an output is correct
- [[LLM-as-Judge]] — using an LLM as critic or evaluator when no hard verifier exists
- [[Large Reasoning Models]] — o1, DeepSeek, and Gemini thinking models that analyze, decompose, and self-correct
- [[Agent]] — goal-directed system that plans, acts, uses feedback, and decides when to stop
- [[Agentic Workflow]] — hand-designed orchestration of LLM calls, tools, verifiers, and judges
- [[Prompt Chaining]] — simplest workflow, a sequence of subtask LLM calls
- [[Generator-Verifier Gap]] — generating candidates is easy, reliably verifying them is hard
- [[Self-Improvement]] — using test-time scaling and feedback to create data that trains a better model
- [[Deep Research Agent]] — agent that searches, outlines, summarizes, and writes long reports
- [[AI Coding Agents]] — terminal-based agents that edit repos and run tests in a loop
- [[AI Scientist]] — research agent assisting idea generation, experiments, and write-up

## Connections to Other Lectures
- **02 Test-Time Compute Scaling** expands the Large Language Monkeys and o1 material on repeated sampling and sampling trade-offs.
- **03 Robust Verification** covers verifiers, LLM judges, and combining weak verifiers, which the generator-verifier gap motivates.
- **04 Learning from Feedback with Tools and Code** and **05 Planning and Multi-Step Reasoning** develop the code-feedback loop, SWiRL, and planning.
- **06 Train-Time Scaling and Scaling RL** and **08 Self-Improvement and Deep Research Agents** return to RL on verifiable rewards and deep research.
- **17 Agentic Evaluations and Long-Horizon Tasks** and **20 Future Research Areas** pick up end-to-end task reliability.
- Other courses: cme295 (lecture 06 AI Agents covers tool calling, ReAct, and coding-agent harnesses), and llm-agents-f24 and llm-agents-sp25 overlap on agentic workflows.

## Open Questions
- Does RL on verifiable rewards add capability, or only raise pass@1 toward what pre-training already makes reachable via pass@k?
- How should the number of samples adapt to problem difficulty?
- How do we get robust verification in open-ended domains where human feedback is the bottleneck?
- Why do models prefer their own reasoning traces, and what does that mean for mixing generators and judges?
- Which other abilities beyond chain of thought will turn out to be emergent?
