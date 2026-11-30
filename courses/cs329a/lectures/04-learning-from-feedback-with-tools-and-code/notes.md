---
type: Lecture Notes
title: "Learning from Feedback with Tools and Code"
course: CS 329A Self-Improving AI Agents
university: Stanford
lecture_id: "04"
video: https://youtube.com/watch?v=Lxh9RF5S-K0
tags: [react, tool-calling, execution-feedback, rlef, constitutional-ai, rlaif, code-generation, self-improvement, grounding]
timestamp: 2025-10-03T00:00:00Z
---

# Learning from Feedback with Tools and Code

**Course:** CS 329A Self-Improving AI Agents
**Video:** [YouTube](https://youtube.com/watch?v=Lxh9RF5S-K0)

## TL;DR
The lecture covers three papers that share one idea: a model improves itself when a feedback loop gives it signal beyond its training data. They differ in where the feedback comes from. ReAct interleaves reasoning traces with tool actions, so observations from the environment (Wikipedia search, a shopping site) ground the model. RLEF uses execution feedback from running unit tests. It adds a two-tier public/private test split and a hybrid token/turn-level PPO objective to train coding LLMs. Constitutional AI replaces human preference labels with AI critiques and revisions guided by a human-written set of principles. The lecture closes with student discussion on noisy feedback, repo-scale code context, and whether ReAct-style frameworks become obsolete with RL post-training.

## Key Takeaways
- **Feedback source is the organizing axis.** ReAct gets feedback from the environment (tool observations). RLEF gets it from code execution and tests. Constitutional AI gets it from a model critiquing itself against written principles. With enough signal, a model can improve beyond what its data contained.
- **Interleaving thought and action beats either alone.** Chain of thought is ungrounded (it relies on internal state and often hallucinates). Action-only agents have no reasoning to plan the next call. ReAct alternates thought, act, observation, and it is purely prompting with a frozen LLM, with no policy learning.
- **ReAct wins on grounding, not always on raw accuracy.** On HotpotQA it did not always beat chain of thought, but combining ReAct with CoT self-consistency (falling back either way) beat the standard baselines. On WebShop it beat imitation learning and IL+RL, but its 66.6 success rate is still far below the human expert's 82.1.
- **Tests are a cheap, verifiable reward for code.** RLEF runs generated code against tests, returns pass/fail as binary reward, and uses it both at inference (multi-turn repair) and at training (PPO). Its two-tier test design keeps the model from simply fitting the tests it sees.
- **RLEF learns to repair, not just to sample more.** After RLEF the model makes fewer wrong-output errors over successive turns and makes more targeted code edits. Base models gain little from seeing faulty code plus feedback.
- **Constitutional AI trades human labels for principles.** Humans write about 16 principles. The model critiques and revises its own outputs (SFT stage), then an AI-trained preference model drives RL (RLAIF stage). Harmlessness rises, helpfulness dips slightly, and RL with chain of thought gives the best Pareto frontier.
- **Self-critique is harder than it sounds.** Models are overconfident and poorly calibrated, so a consensus of other models critiquing can work better. That motivates follow-on work such as RLAIF vs. RLHF comparisons, Self-Refine, and self-correction via RL.

## Detailed Notes

### Framing: Three Papers, Three Feedback Sources [00:00–01:46]
- Context from earlier lectures: test-time compute (lecture 2) and robust verification (lecture 3). This lecture asks how a model learns from interaction with real environments, tools, and code.
- Papers: ReAct (reasoning plus acting via tool calls), RLEF (grounding code LLMs in execution feedback with RL), and Constitutional AI (self-critique as a feedback loop).
- "What differs in each of these techniques is where the feedback is coming from": interaction with the environment, a critique mechanism, or grounding in what should be the right answer.

### ReAct: Motivation and Abstraction [01:56–09:00]
- Human analogy: think, then act, then observe, then update the reasoning (decide to take a class, attend it, then decide whether to do the homework).
- Historically LLMs could not combine reasoning and acting. Chain of thought gives intermediate steps, but they come from the model's internal state with no external feedback. WebGPT-style models learn to drive a browser (fine-tuned on interaction traces plus human preferences) but do not reason explicitly.
- Without grounding the model hallucinates. Asked for today's temperature, it has no information unless it calls search.
- ReAct's abstraction is **prompting only**. Generate a verbal reasoning trace, append it to the prompt, ask what action to take, execute it, append the observation, repeat. Thought and action are interleaved (thought 1, act 1, thought 2, act 2), so each step informs the next.
- Learning a full policy over observation/action histories would be complex and expensive. ReAct instead puts thoughts in language space. Thoughts do not affect the environment, and only actions do.
- To keep actions valid, frame action choice closer to classification over a given valid action set. The same trick was used in a Google robotics collaboration, where the state of the world requires valid actions.
- Benefits: grounding on knowledge-intensive tasks (HotpotQA, FEVER, WebShop) and interpretable traces that let humans trust and debug the model.

### ReAct: Worked Example and Implementation [09:00–12:21]
- Implementation: a frozen PaLM with few-shot examples containing thoughts, actions, and observations.
- HotpotQA question: besides the Apple Remote, what other device can control the program the Apple Remote was designed to interact with? Standard prompting and CoT both answer wrongly. Action-only search hits a dead end.
- With ReAct the model thinks, searches "Apple Remote", and learns it was introduced around 2005 to control Front Row. It thinks again and searches "Front Row", which fails. It reformulates to "Front Row software", finds it is discontinued media software, and answers. Reasoning steers query reformulation.
- Today's thinking modes (e.g. Qwen) show this behavior automatically because models were distilled on such traces, so tool calling is largely innate.

### Q&A: Does the Model Know What It Knows? Contradictions, Action Space [12:21–17:21]
- Whether a model knows when to search is contested. Models tend to be overconfident and badly calibrated (an open research problem). For application builders the practical goal is to get the model to use the right tools for grounded knowledge.
- Contradictory search results are for the application to resolve. Use majority voting or validation before answering. Search-grounded hallucination is much easier to control than internal-state hallucination.
- Student ideas: study the KV cache across thought vs. observation tokens ("might be your research project").
- Why are thoughts not part of the action space? ReAct treats actions (right loop) and reasoning (left loop) as separate, because LMs trained on language benefit from reasoning tokens as the abstraction for producing actions. A later question confirmed that at each step the model chooses to emit either a reasoning trace or an action (context is the state).

### ReAct Results and Limits [17:21–22:55]
- HotpotQA (multi-hop QA over Wikipedia) and FEVER (fact checking) use a simple action space: search, lookup a string, finish.
- Baselines: standard prompting, CoT, CoT with self-consistency (majority vote), Act-only, and two ReAct/CoT-SC hybrids (fall back to CoT-SC if ReAct fails within some number of steps; back off to ReAct if the majority answer occurs less than half the time).
- ReAct beats Act-only. It beats CoT on FEVER but not always on HotpotQA. The hybrids beat the standard techniques, which shows the value of combining internal and external knowledge.
- Failure analysis: hallucination is a major failure mode for CoT, while ReAct is more grounded and trustworthy. Fine-tuning ReAct improves it further, and an RL loop improves it more (promised for the next lecture).
- WebShop (buy a product, e.g. a nightstand with drawers; simulated): ReAct beats imitation learning (SFT) and IL+RL on both score (intermediate progress) and success rate. But it reaches 66.6 vs. 82.1 for human experts. Errors cascade over multi-step episodes.
- Limits: large action spaces need many demonstrations that do not fit in context, and multiple reasoning steps raise inference cost.

### Discussion: Noisy Feedback and Other Cognitive Mechanisms [23:03–27:29]
- Noisy or misleading environment feedback: add a reflection layer, backtracking, better confidence estimates (repeat the task several times and take the best).
- Other mechanisms to add beyond ReAct: task decomposition, parallel approaches, and past-experience memory. Learn the ideal reasoning-to-action ratio per task. Today's models often overthink even simple tasks. Benchmark subtasks across models and delegate to the one that is best at each (a compound system).

### RLEF: Execution Feedback for Coding Agents [27:31–33:08]
- Motivation: coding agents (most of the class uses Claude Code) must understand user intent and iterate on feedback from the code they produce.
- RLEF is an end-to-end RL fine-tuning framework. The action is generated code, and the observation is execution (test) feedback. Reward is binary pass/fail, trained with PPO.
- **Loop:** problem description, then code, then run on a **public** test set. On failure, the execution feedback goes back to the LLM for another attempt, until tests pass or the turn limit is reached. The final solution is scored on a **private** test set, and that reward goes into PPO.
- Interpreted as RL: the inference-time loop exploits the current policy, and the update step improves the policy from execution results.
- Example: finding palindromic substrings. Turn 1 passes nothing and times out. Turn 2 optimizes, passes the public tests, and is then scored on the private tests.
- **Two-tier tests:** public tests give fast iteration feedback. Private tests stay hidden during generation, so the model cannot memorize test outputs and training signal comes only from held-out tests.
- **Hybrid token/turn-level policy:** the policy generates code token by token, but the value function and reward operate at turn level. One advantage value is shared by all tokens in the response, computed from the last prompt token. The lecturer likened this to GSPO's sequence-level rewards.

### RLEF Results and Discussion [33:08–44:02]
- Public tests come from a split of the dataset (CodeContests): some tests for the inference-time loop and the rest for training.
- Results (Llama 3.1): solve rate rises after RLEF training on CodeContests across sampling budgets (log-scale x axis, pass@k style), on both validation and test sets, and it generalizes to other code benchmarks.
- Why it helps: base models do not benefit from just seeing faulty solutions plus feedback. After RLEF, errors fall turn over turn and edits are targeted repairs rather than random changes. The model gets both sample diversity and focused fixes. Wrong-output errors fall, but timeouts can rise because fixes are domain-specific and still too slow.
- Q&A: binary reward may suffice only because CodeContests problems are small. Harder problems may need error traces, and including number of turns in the reward is possible. Outcome vs. process reward models is unresolved per domain. SFT on reasoning traces gets in-domain gains, while RL tends to generalize a bit more. The lecturer did not recall an ablation of the two-tier split ("we can take this one offline").
- Homework tie-in: for math, identify errors in the generated solution rather than run code.

### Discussion: Repo-Scale Code Context [44:02–46:27]
- When a codebase does not fit in context, tools search for relevant files, read iteratively, summarize, or index the code graph or embeddings (RAG-style) before applying a patch and re-running tests. This is what Claude Code does, and SWE-bench targets it. CodeMonkeys (from Azalia's lab) targets similar ideas.

### Constitutional AI: Learning from AI Feedback [46:32–52:20]
- Goal: helpful and harmless. RLHF collects human rankings, trains a reward model, and optimizes against it, and larger models benefit more. But tens of thousands of labels are slow and tedious.
- Constitutional AI (Anthropic) uses human-written principles (the "constitution", 16 in the paper) so humans only write the rules. It works because models follow instructions and can answer truthfully about whether a response shows a behavior.
- **Supervised stage:** red-teaming prompt, then model output, then a critique request (e.g. harmful or unethical? gender bias? inappropriate for young children?), then a revision request (remove or rewrite). Fine-tune on the revised outputs. Harmlessness improves with more revisions while helpfulness declines, but the combination improves.
- **RL stage (RLAIF):** train a preference model from AI feedback under the constitution, then fine-tune the LLM to maximize it, replacing the human-feedback loop in RLHF.

### Constitutional AI Results, Q&A, and Follow-Ups [52:20–01:00:26]
- Updating the constitution: RLAIF is a late post-training stage (about 5% of compute), so it can be rerun fairly often. Making models forget old rules or knowledge is open (continual learning, interpretability-based unlearning, not proven).
- Scaling plots show helpfulness Elo and harmlessness Elo versus training sequences. Constitutional AI (with and without CoT) is similarly helpful or slightly less so, but far more harmless than helpful-only or helpful+harmless RLHF.
- Pareto plot: constitutional SL alone is still worse than RLHF, and **constitutional RL with chain of thought** gives the best frontier. Tension between helpfulness and harmlessness is general to conflicting instructions.
- SFT stage clarification: it is just fine-tuning on self-critiqued, self-revised traces. A small fine-tune biases the output distribution without destroying base capability. The preference model is validated against some human labels for consistency.
- Follow-ups: RLAIF vs. RLHF comparison, Self-Refine (iterative self-feedback), and teaching self-correction via RL. Self-critique can be hard because of overconfidence, so a consensus of other models can critique better.

### Recap and Closing Q&A [01:00:33–01:11:06]
- Recap: ReAct gives grounded, interpretable decisions. RLEF uses unit-test execution feedback to self-improve in code and reduces the sampling budget needed. Constitutional AI generalizes to any rule-following self-improvement loop.
- Parallels with human cognition are useful because we are in a reasoning-LLM regime. The deeper aim is to automate search in reasoning space, which is feasible only when the search space is well defined (games), not for open tasks.
- Are ReAct frameworks obsolete with RL post-training? Yes in the abstraction (tool calls are tokens trained with reward). No in practice, since the workflow for a finance or legal agent is domain specific. The agent is the workflow, and ReAct defines the reason/act sequence.
- Agent vs. LLM: this setup resembles an agent but lacks sessions and memory. Training data filtering restricts some behavior, but internet-scale training limits restriction.

## Notable Quotes
- "What differs in each of these techniques is where is the feedback coming from." [01:33]
- "What we are looking for is not so much knowing whether the model knows what it knows, but getting the model to use the right set of tools so that you have grounded knowledge." [13:34]
- "Hallucination with search results can be controlled much better than just depending on the internal state of the model." [15:38]
- "Humans don't need to be in the loop except to write that constitution." [48:09]
- "When the feedback loop has enough signal, then you have a way to improve the model beyond just what is the data it was trained on." [01:02:59]

## Concepts Introduced
- [[ReAct]] — interleaved thought, action, observation loop via prompting
- [[Grounding with Search]] — using tool observations to anchor reasoning in external facts
- [[RLEF]] — RL fine-tuning of code LLMs on execution feedback
- [[Execution Feedback]] — test pass/fail and error output from running generated code
- [[Two-Tier Test Strategy]] — public tests for iteration, private tests for reward
- [[Hybrid Token and Turn-Level Policy]] — token-level actions with turn-level value and reward
- [[PPO]] — policy-gradient algorithm used in RLEF
- [[Constitutional AI]] — human-written principles drive AI critique and revision
- [[Self-Critique and Revision]] — model critiques its output against a principle, then rewrites it
- [[Reinforcement Learning from AI Feedback]] — preference model trained from AI labels replaces human labels
- [[RLHF]] — human preference labels train a reward model for RL
- [[Helpfulness-Harmlessness Pareto Frontier]] — trade-off curve between the two objectives
- [[Chain of Thought]] — step-by-step reasoning baseline that is ungrounded
- [[Self-Consistency]] — majority voting over sampled reasoning chains
- [[Process Reward Model]] — step-level feedback, contrasted with outcome reward in the RLEF discussion
- [[Hallucination]] — ungrounded fabrication, the main CoT failure mode

## Connections to Other Lectures
- **Lecture 01 (Course Overview):** the agent definition and step-by-step reasoning are recalled here. ReAct is called the building block of an agent's workflow.
- **Lecture 02 (Test-Time Compute Scaling):** self-consistency and majority voting are reused to resolve contradictory observations and as ReAct baselines.
- **Lecture 03 (Robust Verification):** outcome vs. process reward models and validating AI feedback against humans connect directly.
- **Lecture 05 (Planning and Multi-Step Reasoning):** task decomposition and parallel thinking, raised in discussion, are developed further.
- **Lecture 06 (Train-Time Scaling and Scaling RL):** RL on ReAct-style tasks was deferred to this follow-on, and RLEF's PPO relates to sequence-level objectives such as GSPO.
- **Other courses:** cme295 lecture 06 (AI agents) covers tool calling and ReAct, and cs294-agentic-f25 and llm-agents-sp25 cover agent loops and code agents.

## Open Questions
- Is binary pass/fail reward enough for harder, repo-scale tasks, or do error traces and process-level rewards become necessary?
- Why does RLEF's two-tier test split matter, and what does an ablation without it show?
- How can a model be trained to know when to search, given poor calibration?
- What is the right reasoning-to-action ratio per task, and how do we stop overthinking?
- How can a constitution be amended without retraining from scratch or leaving old rules behind (continual learning and unlearning)?
- Can self-critique be made reliable, or is a consensus of other models required?
