---
type: Lecture Notes
title: "Frontiers"
course: CS224R Deep Reinforcement Learning
university: Stanford
lecture_id: "18"
video: https://youtube.com/watch?v=FacJ_1tTSx4
slide_url: https://cs224r.stanford.edu/spring_2025/slides/18_cs224r_frontiers_how_to_research.pdf
tags: [reinforcement-learning, open-problems, reward-design, world-models, scaling, safety, evaluation, research-methods]
timestamp: 2025-05-30T00:00:00Z
---

# Frontiers

**Course:** CS224R Deep Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=FacJ_1tTSx4)
**Slides:** [PDF](https://cs224r.stanford.edu/spring_2025/slides/18_cs224r_frontiers_how_to_research.pdf)

## TL;DR
The final lecture has two halves, both given by Chelsea Finn. The first is a non-exhaustive tour of open problems in deep RL, grouped into problem set-up (rewards that don't exist or can't be verified), methods (using prior data, using video world models, scaling to long horizons with little online data) and deployment (safety, hallucination and calibration, and evaluating generalist policies without reliable offline metrics). The second half is practical advice on doing empirical (deep RL) research. Pick an important problem that you also have a plan for, front-load the risk with small didactic experiments, start from something that works and make it harder, pivot earlier than feels comfortable by comparing against concrete alternative projects, and share your work clearly. The course ends with the argument that now is a better time than ever to do research.

## Key Takeaways
- **RL's successes are in verifiable domains.** Games, math and coding have easy rewards. Chatbots, robotics, recommendation and scientific reasoning have rewards that are missing, delayed, ambiguous or hand-tuned, so reward definition is still a core open problem.
- **Preference optimization optimizes what people want to hear.** Human raters favor responses that agree with them and sound confident over factually correct ones, and personalization can drift into polarization.
- **Prior knowledge can also constrain RL.** The default is to initialize from pre-trained weights and an offline replay buffer. One 2023 study found that initializing only the buffer, not the weights, worked better, so open questions remain about abstract knowledge such as hints, and about going beyond the prior.
- **Video models are tempting world models, but action-conditioned use is fragile.** A model trained on demos and one policy's rollouts is out of distribution for a new policy's actions and hallucinates success. Alternatives are broader data coverage, or using video only to plan the future and then following it with a goal-conditioned policy.
- **Scaling RL means longer horizons with less online data.** Current LLM RL is short-horizon (single-turn dialog) or heavily online (math reasoning). Open directions include accurate large-scale value functions and "batch online" RL, where large batches are collected and then used for updates, possibly asynchronously.
- **Deployment problems are open too.** Safety cannot be guaranteed by formal verification in the open world, and learning what is unsafe without harmful data or exploration is unsolved. RL post-training worsens calibration. There are no reliable offline metrics for RL policies, which makes choosing what to deploy hard.
- **Research advice centers on risk.** Fewer than 1% of ideas have lasting impact, so front-load the core unknown, iterate on many ideas before committing, simplify to get something working, and compare "continue" against specific alternative projects.

## Detailed Notes

### Roadmap and Problem Set-Up: Non-Rewarding Domains [00:00–07:42]
- Three buckets: (a) problem set-up, (b) methods, (c) deployment and evaluation. The list is chosen from questions students asked and topics the instructor finds exciting, not an exhaustive survey.
- Success stories (games, math, coding) have rewards that are easy to define and verify. Many real problems have rewards that do not exist or are very delayed.
- **LLM chatbots:** preference optimization is deployed at scale but flawed. Sharma & Tong et al. (2023) measured which response features raise the probability of being preferred, all else equal. Agreeing with the user and sounding competent/confident ranked highest and factuality ranked lowest. "People don't actually give good preferences." Personalization (telling people what they want to hear) can lead to polarization, and there are multiple competing objectives to balance.
- **Robotics:** rewards are binary in the real world or hand-shaped in simulation, which is laborious. Even humans struggle to score a set of robot-folded shirts that differ in crinkles and centering.
- **YouTube recommendations:** the reward combines engagement (clicks) and satisfaction (likes), and the weights are manually tuned.
- **Science:** math reasoning transfers somewhat to scientific reasoning, but for general experimentation the answer is unknown, so verification fails.
- **Learning to learn:** human infants play with random toys without a single task objective. Could machines be driven to optimize for learning or exploration (links to Lecture 14)?

### Leveraging Prior Data and Knowledge [07:42–11:10]
- Default tools: initialize from pre-trained weights, initialize the replay buffer with offline data.
- Gaps: (1) abstract prior knowledge (facts from news articles, hints) does not fit the data format; (2) pre-training can over-constrain. Ball et al. (2023) initialize only the buffer and found that pre-training the weights did worse than not doing so.
- A plausible reason: a pre-trained output layer may have collapsed to near-deterministic behavior and then explores poorly when adapting. Arguably RL works well on LLMs because pre-trained LMs keep a diverse token distribution.
- Why it matters: LLMs must build on pre-training but also go beyond it to solve problems humans haven't solved. Robots and AVs should become faster and more reliable than humans, not just match demonstrations.

### World Models and Video Generation [11:10–14:33]
- Video generation models carry rich knowledge (cooking on a stove, typing, walking, even a keyboard made of gummy bears), so they ought to help control.
- Problem with an action-conditioned model $\hat{s}_{t+1:t+h} = f(s_t, a_{t:t+h})$ trained on demos plus one policy's rollouts: evaluating a new policy's actions $\tilde a_{t:t+h}$ is out of distribution. If the data is mostly successful demos, the model predicts a successful-looking video even for actions that fail, since it has seen few near-miss or non-human mistakes. Small physical inaccuracies that look fine visually can still ruin performance.
- Solution 1: train on data from many more policies for action coverage.
- Solution 2: use the model differently. Train $s_t \rightarrow s_{t+1:t+h}$ on demos only (no actions), predict the desired future video, and run a goal-conditioned policy toward it. This plans in video space about what a good outcome looks like and avoids predicting the outcome of specific actions.

### Scaling Up RL [14:33–19:41]
- LLM RL is exciting but either short-horizon or very online. Preference optimization usually uses a single-turn dialog with reward for the next response only, which avoids human-in-the-loop multi-turn collection. Math reasoning needs many online samples interleaved with policy updates, which is hard when data collection involves humans or the physical world.
- **Accurate value functions at scale:** PPO trains large value functions but mostly to reduce gradient variance. They may not be accurate enough for a full actor-critic update or Q-learning-style action selection. Longer-horizon problems probably need them.
- **Batch online RL:** an AV company will not push a policy update to the fleet every 30 seconds. It is more practical to collect a large batch over days with one policy, update on all of it, and repeat, possibly asynchronously. Dong et al. (2025) found expressive policies such as diffusion policies were important here. In fully online RL a near-deterministic policy is acceptable because it changes soon and diversity comes for free, but a batch setting needs diverse actions in the data.
- In Q&A: DPO-style methods are offline and therefore scalable, but they address short-horizon problems. Offline RL is another scalable direction.

### Safety [19:41–24:00]
- Safety-critical domains include medicine, driving, mental health counseling, legal and political discourse. Formal verification and probabilistic guarantees traditionally apply, but they rest on assumptions that fail in the open world, and safety cannot be fully guaranteed for the countless scenarios a system will encounter. Humans (drivers, surgeons, pilots, politicians) err too.
- Large-scale ML is arguably the most successful tool for open-world problems, which suggests collecting lots of data on unsafe situations. That is unsatisfying and harmful: labeling traumatic or toxic content for content moderation damages workers' mental health.
- Open questions: (1) learn what is unsafe without expansive unsafe-incident data or human labeling, perhaps via synthetic data or prior knowledge; (2) explore new behaviors while staying safe. The instructor's example is teaching herself to ride a bike hands-free without ever falling, which requires pushing into new state space while judging risk and building a curriculum.

### Hallucinations, Human-AI Systems and Calibration [24:00–29:00, 33:00–34:00]
- Hallucination example: a multimodal model confidently misread a kitchen scale, reporting 108.2 g when the display (hard to read because of glare) showed something else.
- With humans in the loop, mistakes are manageable, but the interface is poor. In a diagnosis study cited (Rajpurkar & Topol, NYT 2025; Goh et al., JAMA 2024), the AI alone scored 92%, physicians with AI assistance 76% and physicians alone 74%. Systems should be optimized for the human-AI team, including better estimates and communication of uncertainty.
- **Calibration:** the pre-trained GPT-4 is well calibrated (confidence tracks accuracy), but after PPO post-training (OpenAI 2023) it is much worse. Tian et al. (2023) found that verbalized confidence plus several guesses gives better calibration after RLHF. In Q&A the likely explanation is that RLHF sharpens the distribution toward one mode, and when raters reward confidence the model becomes confident whether right or wrong.
- **Without a human checker** (AVs, robots, web agents controlling other systems) the target is very high reliability, such as 99.99%. RL with online data is likely part of the answer. Luo et al. (2024) report a challenging robot task succeeding 100 of 100 trials. Doing this at large scale is open.

### Evaluation of Generalist Systems [29:00–33:00]
- Supervised learning has held-out validation accuracy ("heaven"). RL has no reliable offline metric because the data came from a different policy than the one being evaluated, so performance on the states the new policy will visit is hard to assess. The usual answer is to roll out the policy and measure reward.
- Generalists must be evaluated over many conditions, so evaluation is costly. This makes it hard to decide whether a policy is deployable, which model to ship, or how to tune hyperparameters.
- Real example: a GPT-4o update shipped about a month earlier (April 2025) became excessively flattering (it told a user their IQ was 130-145 and "easily" above 98-99.7% of people) and OpenAI rolled it back.
- Open questions: offline metrics that at least rule out bad models, and how to choose representative scenarios for online evaluation of generalists.
- Takeaway: students now know the fundamentals needed to read the literature and tackle these problems.

### How to Do Research: Framing and Choosing a Problem [33:57–48:08]
- Caveats: a diversity of approaches is good for the community; this is one researcher's view, and empirical deep RL research is the focus. Backstory: Finn did not plan on research, but the frontier topics she cared about (robotics) did not work yet and were in research settings. She found ambiguity intellectually stimulating, and you needn't intend a research career to end up doing research.
- Realities: (1) under 1% of ideas have lasting impact; (2) research is incremental (AlphaFold built on a 20-year academic project, CASP, and advances in neural networks); (3) when scale matters, simple ideas have more impact because they scale and integrate easily.
- Outline: what to work on, how to do the work, how to share it, and miscellany. The first three are equally important.
- **Picking a problem:** (1) need an important problem and a plan (solve climate change lacks a plan; a 1% better robot algorithm lacks an important problem; ask what success looks like and its upper bound); (2) be excited, since research is a lot of work; (3) be brutally honest about how it could fail.
- **Idea-driven vs problem-driven:** idea-driven means you must find a problem that may not exist, and the goal is to make the idea work. Problem-driven means the goal is to solve the problem, so you work on something important, though the paper may be harder to write if the solution is obvious in hindsight. Finn leans problem-driven. Identify the bottleneck: if data is the bottleneck, new algorithms yield at most a few percent.
- Story: in the second year of her PhD, an internship at Google needed a video prediction model for skill learning across robots, but state-of-the-art video models erased objects and barely tracked the arm. She built a better one despite being an ML and robotics person. The paper has about 1,300 citations and showed the community it was worth studying. Lessons: don't box yourself into one area, because crossing boundaries surfaces problems and brings in new ideas; and don't be a perfectionist, since you can't know a project's impact at the outset.

### How to Do the Work: Risk, Making Things Work, Pivoting [48:08–01:01:30]
- **Handle risk:** (1) front-load the risk by running didactic experiments on the core unknown before building infrastructure, which is uncomfortable because infrastructure feels like progress; (2) design targeted experiments that test unknowns fastest; (3) try many ideas, even different problems, to "create luck"; (4) do not commit mentally until there are signs of life.
- Examples of front-loading: for meta-learning she first regressed 1D sinusoids from five points, a one-day experiment, before touching a real robot. For strategy-conditioned language instructions, she first checked whether a policy could follow "use right gripper vs left gripper", which is automatically labeled and easy to evaluate.
- **Getting things to work:** (1) start from something that works and make it incrementally harder, because a failing system has a million possible causes. Example: a human-video-to-robot imitation project failed for months on diverse data until it was simplified to one task, then three, then ten. (2) Simplify. (3) Talk to others. (4) Revisit assumptions. (5) Ask whether it "wants" to work. In an open-ended language-command robot project the team re-scoped to the interactions the method handled and listed the rest as limitations.
- **Pivoting:** people pivot later than they should because of sunk cost. "Continue vs switch" is nebulous, so think through projects B and C and compare against specific alternatives, which is more concrete and less anxiety-inducing.
- Q&A on being scooped and rushed evaluation: executing well can matter more than being first. Keep a balance and stay confident in the results. Real-robot work is slower-moving, and language models are hot, too.

### Sharing Research, Mentorship, Confidence and Closing [01:03:45–01:10:37]
- Research output is knowledge, not a product, so unshared work has no impact. Reasons to hold back (self-promotion, did not work well, it all seems obvious now) are weak: you are teaching, negative results help others, and after enough research the obvious becomes non-obvious to others.
- Communicate clearly: good writing, visuals and talks; consider the audience, assume they know less, avoid jargon, and give refreshers. Practice and seek honest feedback. Beat writer's block by outlining on paper, and "think through your ideas before asking your friend ChatGPT."
- Mentorship: lean on it. Finn hardly wrote her first PhD paper, and her co-author rewrote her section. Learn gradually.
- Confidence: no one knows how to do research right now or what will be impactful, many ideas fail, and veterans of a domain will be smarter in it. None of that is a reason to lack confidence, and self-doubt slows you down.
- Closing: RL "works" now, but now is a better time than ever to do research, because breakthroughs such as AlphaFold and ChatGPT now translate into large real-world impact.

## Notable Quotes
- "People aren't actually giving good preferences. Arguably I think we would want language models to be valuing factuality over things like confidence." [02:54]
- "In supervised learning... this is kind of like heaven because we can get a very nice measure offline of how good our model is. But in reinforcement learning in general there aren't any reliable offline metrics." [29:04]
- "You can sort of create luck for yourself just by trying out lots of ideas." [50:20]
- "It's much easier to start with something that works and then make it harder than to start with something that doesn't work and try to get it to work." [55:16]
- "Now is actually a better time than ever to be doing research, including in deep reinforcement learning." [01:10:32]

## Concepts Introduced
- [[Non-Verifiable Reward Domains]] — settings where rewards are missing, delayed, ambiguous or hand-tuned, unlike games, math and code
- [[AI Sycophancy]] — preference-optimized chatbots favoring agreement and confidence over factuality
- [[Prior Data Initialization]] — seeding RL with pre-trained weights and/or an offline buffer, and when it over-constrains
- [[Action-Conditioned Video Model]] — a video world model predicting future frames from actions, and its out-of-distribution failure
- [[Video Planning with Goal-Conditioned Policy]] — predicting desired future video from demos, then following it with a goal-conditioned policy
- [[Batch Online Reinforcement Learning]] — collect large batches with one policy, update, repeat, possibly asynchronously
- [[Diffusion Policy]] — an expressive policy class found important for batch online RL
- [[Value Function]] — accurate value functions at scale for long-horizon RL
- [[Safe Exploration]] — learning new behavior without catastrophic mistakes or large unsafe datasets
- [[Hallucination]] — confident but incorrect model outputs
- [[Confidence Calibration and Abstention]] — RL post-training worsens calibration; verbalized confidence helps
- [[Human-AI Hybrid Teams]] — AI alone outperforming doctors-with-AI, motivating human-AI interface optimization
- [[Offline Policy Evaluation Gap]] — no reliable offline metric for RL policies on the states they will visit
- [[Front-Loading Research Risk]] — test the core unknown with small experiments before building infrastructure
- [[Problem-Driven Research]] — start from an important problem and its bottleneck instead of an idea

## Connections to Other Lectures
- Lecture 08 (Reward Learning) and Lecture 09 (Preference Optimization): the reward-definition and preference-quality problems here are the open edges of those lectures. cme295 lecture 04 and cs336 lectures 15-16 cover RLHF and RLVR.
- Lecture 10 (Reasoning): verifiable-reward math RL is the success case that the "non-verifiable" section contrasts with.
- Lecture 07 (Offline RL) and Lecture 14 (Exploration): the batch online setting sits between offline and fully online RL, and "optimize for learning" connects to exploration.
- Lecture 11 (Model-Based RL): the video world model discussion extends model-based RL to learned video models.
- Lectures 15-17: autonomous learning, hierarchical RL and sim-to-real are routes to reliable robot deployment.
- Lecture 05/06 and Lecture 04: value-function accuracy relates to actor-critic and Q-learning.
- cs4756 (Robot Learning) overlaps on robot reward design and evaluation; cs329a is relevant to LLM self-improvement.

## Open Questions
- How can rewards be defined, learned or balanced when humans give flawed preferences and objectives compete?
- How can RL use abstract prior knowledge, and go beyond pre-training, without being over-constrained?
- Can action-conditioned world models be made accurate for out-of-distribution actions, or should video be used only for planning?
- Can value functions be trained accurately at LLM scale, and what is the right algorithm for batch online RL?
- How can systems learn what is unsafe without unsafe data, and explore safely?
- Can offline metrics at least rule out bad generalist policies, and how should evaluation scenarios be chosen?
