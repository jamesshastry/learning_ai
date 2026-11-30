---
type: Lecture Notes
title: "Value Alignment"
course: CS234 Reinforcement Learning
university: Stanford
lecture_id: "16"
video: https://youtube.com/watch?v=eenJzay5aLo
slide_url: https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture_last_pre.pdf
tags: [reinforcement-learning, course-review, quiz-recap, ppo, value-alignment, mcts, offline-rl, open-challenges]
timestamp: 2024-06-03T00:00:00Z
---

# Value Alignment

**Course:** CS234 Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=eenJzay5aLo)
**Slides:** [PDF](https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture_last_pre.pdf)

## TL;DR
Despite the YouTube title "Value Alignment", this is the final lecture of CS234, and the slide deck is titled "Review and Wrap Up". The session has three parts. First, a recap of the comprehensive quiz: a PPO question (the first step is on-policy, later steps are off-policy, and importance sampling is only over actions), a short revisit of Dan Webber's value-alignment guest lecture from lecture 15 (individual preferences versus broader moral theories, autonomy, paternalism), and questions on Monte Carlo Tree Search and PAC / regret guarantees. Second, a revisit of the motivating domains from lecture 1 (AlphaTensor, plasma control for fusion, COVID-19 border testing, ChatGPT), asking how each would be formulated as an RL problem. Third, a synthesis of the course's core ideas (actions change the data distribution, function approximation plus off-policy learning is hard, models vs values vs policies, computation vs data efficiency), a list of open challenges, and pointers to further courses.

## Key Takeaways
- **PPO's first step is on-policy, later steps are off-policy.** After collecting a batch, the first gradient step is a plain on-policy policy-gradient step. Every further step on the same batch uses data from an older policy. PPO only importance-samples over actions and does not correct the state-distribution mismatch. It hopes a close-enough policy visits similar states. GAE is one advantage estimator, not the only one.
- **Alignment needs more than individual preferences.** The revisited guest-lecture question stresses that preference data captures individual utility, while moral theories give ways to reason about benefits to groups and society. Respecting autonomy can mean supporting a user's suboptimal choice, and overriding it is a form of paternalism.
- **PAC does not imply optimal, and does not imply sublinear regret.** A PAC algorithm is epsilon-optimal on all but a polynomial number of steps. If it stays epsilon-suboptimal forever, regret is about $\epsilon T$, which is linear. Minimizing regret and maximizing cumulative reward are the same objective.
- **Problem formulation is the first skill.** The same toolkit covers a multi-step search problem with MCTS (AlphaTensor), a real-valued control problem trained offline in simulation (plasma), and a delayed-feedback batch bandit (COVID testing). Deciding bandit vs MDP and online vs offline comes before choosing an algorithm.
- **The defining feature of RL is that actions affect the data distribution.** The rewards seen and often the states reached depend on the policy, unlike supervised learning. This is both the opportunity and the source of distribution shift.
- **Function approximation plus off-policy learning is the recurring hard problem.** PPO limits step size by clipping, DAgger gets more expert labels, and pessimistic Q-learning, CQL and MOPO add pessimism offline. All guard against extrapolation errors, and none solves the problem.
- **Models, values and policies each earn their place, and compute can trade for data.** Models make uncertainty easier to represent. Q-functions summarize performance and imply a policy. Policies are the deployed object. In simulators computation and data are interchangeable, while in data-limited domains one spends compute to squeeze the data.

## Detailed Notes

### Logistics and Quiz Recap Framing [00:00–01:45]
The Instructor frames the day as a quiz recap followed by a review and look forward. The quiz was comprehensive over the whole course, and grading was still in progress. One clarification: a "justification" answer should give a rationale distinct from the choice itself. Question 2 was identical to the midterm. Course logistics (poster session Wednesday, report due June 11) appear on the slides.

### PPO Question [01:45–03:40]
The key conceptual points of the PPO question:
- PPO lets us use a batch for **multiple gradient steps**. The first step on freshly collected data is on-policy. Later steps are off-policy because the data came from the previous iterate (the Instructor sketches this with a one-dimensional policy).
- There is no guarantee on one of the options (the monotonic-improvement-style claim). The Instructor says "we do not have any guarantees" there.
- Importance sampling is applied **only over actions**: with ratio $r_t(\theta)=\pi_\theta(a_t|s_t)/\pi_{\theta_{old}}(a_t|s_t)$. PPO and the methods that inspired it (TRPO, natural gradient style) do not directly fix the **state-distribution mismatch**. They keep the new policy close so that the states visited change only slightly.
- Advantage estimation is flexible. GAE is one option but not required, so the option claiming otherwise is false.

### Value Alignment Question [03:40–08:35]
This was Dan Webber's topic from lecture 15. The true statements the Instructor walks through:
- Alignment based on stated preferences ("I prefer option 1 over option 2") focuses on utility to an individual, whereas **moral theories** offer ways to reason about benefits for society and collections of people.
- **Autonomy** is a core principle. An aligned AI that respects autonomy may still support a decision that is suboptimal for the person.
- Refusing to say where to buy cigarettes because smoking causes lung cancer is **paternalism** and undermines user autonomy.

A student objects that "best interest" and "suboptimal" look contradictory. The Instructor's answer is that the reward function has multiple parts: health may mark smoking as suboptimal, while a separate term values autonomy, and if autonomy is weighted higher then supplying the information is in the user's interest. Webber's premise was that everyone needs some autonomy, which includes the freedom to make bad decisions. The Instructor notes this premise can be disputed (children get less autonomy than adults). A second student questions whether a single user's best interest can be generalized at all, and the Instructor points back to this premise.

### Monte Carlo Tree Search and Theory Questions [08:35–16:40]
- **MCTS**: the "M" stands for Monte (Carlo), not Markov. MCTS needs only the ability to sample next states from a dynamics model, so it works even if the model depends on the whole history. Sampling avoids enumerating all successor states while still giving an accurate expectation estimate.
- The statement that UCB is useless because the reward model is known is false. In AlphaGo the reward is known, yet upper confidence bounds still prioritize which actions to expand, because the tree needs maxes over actions. Upper confidence trees (UCT) are a type of MCTS, so MCTS is a superset.
- **AlphaZero** uses MCTS with self-play to train a network predicting values and action probabilities (a student's confusion about whether it used a different search variant is resolved this way).
- True statements: ChatGPT learned rewards from human preference rankings and used PPO. Forward search is expensive for long horizons and huge action spaces, so AlphaZero-style partial trees help. PAC methods give an epsilon-optimal policy with a possibly non-zero epsilon (the "slightly messy kitchen" example). Offline RL suits healthcare and other high-stakes settings.
- Theory question: REINFORCE has no such guarantee, and a PAC algorithm is epsilon-optimal, not optimal. It is **not** guaranteed sublinear regret, since epsilon errors for all time give $\epsilon T$ regret. Regret minimization and cumulative-reward maximization are equivalent (subtract one from the other). An algorithm that converges to the optimal policy is not necessarily PAC, since PAC needs a polynomial bound on mistakes and convergence alone may take arbitrarily long.
- A student asks whether PAC allows a total mistake budget. The Instructor says it means finitely many epsilon-suboptimal steps, with that number polynomial in $1/\epsilon$, state and action space sizes, and so on. The mistakes may occur at the start or later. Some of the Instructor's work makes the algorithm work for multiple epsilons.

### Revisiting the Course Goals and Motivating Domains [17:03–27:00]
The learning goals: define the key features of RL (versus supervised, unsupervised learning and AI planning), decide whether and how to use RL for an application, implement common algorithms, compare algorithms on regret, sample complexity, computational complexity, empirical performance and convergence, and understand exploration versus exploitation.

The three domains from lecture 1 are re-presented: AlphaTensor (RL to discover matrix-multiplication algorithms), plasma control for fusion, and COVID-19 border testing in Greece. Students answer a poll: which domain, bandit or multi-step, online or offline, what state, action and reward, and which algorithms. The Instructor prompts them to consider distribution shift, conservatism and unsafe states. Group discussion follows (the transcript of this part is mostly inaudible).

### AlphaTensor: Multi-Step Search with Policy and Value Networks [34:18–40:40]
- A multi-step RL problem. The state is the set of operations performed so far on the input tensors, the actions are algorithmic steps (products and sums), and the reward is the number of computations used.
- The key idea is a formulation that **searches only over correct algorithms**, so only length needs to be optimized.
- It resembles AlphaZero: a shared network with policy and value heads, plus MCTS. Unlike AlphaGo there is no search at runtime, because the output is the algorithm itself.
- Because every searched algorithm is correct, there is no distribution-shift worry on new matrices. A found algorithm might not be the shortest, and the Instructor does not recall a proven lower bound. The search rediscovered known algorithms and found some new ones.

### Plasma Control: Offline Simulator, Complex Critic and Simple Actor [40:40–47:45]
- A multi-step control problem with real-valued actions. Epsilon-greedy on a real plasma is unacceptable, so training is offline in a high-fidelity but imperfect **simulator** built from physics (model-based in the sense of having a model).
- The method is actor-critic (MPO, related to but not the same as methods seen in class). The **actor must be small** to run on the tokamak controller with real-time guarantees, while the **critic is unrestricted** and can be very complex because training is offline. This is an asymmetry between offline affordances and online computational limits.
- To handle sim-to-real risk, they put **penalties in the reward** for regions that could be unsafe or where the simulator is untrusted. This is similar in spirit to pessimism over uncertain regions.
- In answer to a student on reward hacking and double-checking, the Instructor guesses this makes the policy conservative. One can check constraint violations in simulation, but whether this transfers to the real system is open, which raises verification as a separate topic.

### COVID-19 Border Testing: Batched Bandit with Delayed Outcomes [47:47–51:50]
- Although it is "via RL", it is a **repeated bandit**. Who is tested today does not change who arrives tomorrow. It is a batch bandit with outcomes delayed by about 24 hours, so Thompson sampling is helpful.
- There are constraints on test budget, site capacity and possibly fairness. These restrict the policy class and couple outcomes (one test given to one person cannot go to another).
- Reward design: downstream COVID outcomes are what matters, but they are observed too late to optimize, so a short-term proxy is needed. The paper argued that using lagged information leads to worse decisions. The same short-term vs long-term tension appears in advertising and for companies like Netflix and Spotify.

### ChatGPT Pipeline [51:55–52:30]
Students can now describe the whole pipeline: supervised policy (behavior cloning), preference collection over pairs, then PPO, plus the DPO alternative. They have not done it with LLMs, but they understand the process.

### Core Ideas of the Course [52:30–01:02:50]
- RL is learning from data to make good decisions, covering optimization, delayed consequences, exploration and generalization. Actions change the data distribution, so distribution shift is central.
- Settings: bandits versus general decision processes (Markov or history-dependent), and online versus offline. Real problems often lie between these, such as a large offline dataset plus a small online batch, which she calls experimental design.
- **Function approximation plus off-policy learning.** Off-policy means using data from one policy to evaluate another, whether for gradient steps or fully offline learning. A new policy produces a new distribution over state, action and reward. Offline data is wanted for data efficiency, since even online, PPO-style theory forces conservatism. Combining the two means extrapolation, and predicted values may not match actual performance. Mitigations seen: clipping in PPO, more expert labels in DAgger, and pessimism in pessimistic Q-learning, CQL and MOPO. The Instructor says these are not the only ways and the problem is unsolved.
- **Models, values, policies.** Models are an easier place to represent uncertainty. A policy's or Q-function's uncertainty mixes uncertainty about the world with uncertainty about the best action (a student's point). A model is a prediction problem, so supervised-learning and statistics tools apply, and models also support MCTS and simulators for risky domains. There is no free lunch, since uncertainty must still be propagated to values and policies. The Q-function summarizes policy performance and implies actions through the argmax. The policy is the final deliverable.
- **Computation vs data.** In simulators data equals compute (10x more compute per sample or 10x more samples). With scarce data (finite patients), one uses heavier methods to squeeze it. Real-time settings (plasma, self-driving, robotics) have a hidden default action when computation is slow.

### Open Challenges and Learning More [01:02:50–01:09:35]
- **Practical, robust RL.** Off-the-shelf methods are needed. Hyperparameters and model selection cannot be tuned when there is a single real deployment trajectory (healthcare, customers). We need guarantees against a sudden bad run and tunable trade-offs between data and computation (Pareto frontiers). Hybrid offline-online methods are important.
- **Framing.** The MDP (from Bellman in the 1950s) is one framework, not necessarily the right one, just as one could model a bandit as a complicated MDP. Open directions: multi-task learning, richer feedback than scalar rewards (thumbs up/down, preferences, language as reward), adversarial or cooperative multi-agent settings, and system identification followed by planning instead of integrated learning and planning.
- **Impact.** The Instructor wants more data-driven decision making in domains that could benefit.
- Other Stanford courses: Deep RL (Chelsea Finn), Decision Making under Uncertainty (Mykel Kochenderfer), advanced decision-making courses, and Ben Van Roy's bandit/RL class. Posters are Wednesday.

## Notable Quotes
- "The M in the Monte Carlo Tree Search stands for Monty, not for Markov." [09:01]
- "If you just get an epsilon optimal policy, you might make epsilon mistakes for the rest of time. So like epsilon times T, which would still give you a linear regret." [13:35]
- "If you don't remember anything else from this class, is that one of the big differences of reinforcement learning is that in general, the actions impact the data distribution." [52:48]
- "They have a very complicated critic and they have a very simple actor." [44:18]
- "It's just a prediction problem. There's no planning or decision making yet." [59:46]

## Concepts Introduced
- [[PPO]] — first step on a batch is on-policy, later steps off-policy, clipping limits step size
- [[Importance Sampling Ratio]] — applied only over actions in PPO, not over state distributions
- [[Value Alignment]] — aligning agents with individual preferences and broader moral considerations
- [[Autonomy and Paternalism]] — respecting a user's choices versus overriding them for their own good
- [[Monte Carlo Tree Search]] — sampling-based forward search that needs only a sampleable dynamics model
- [[Upper Confidence Trees]] — UCB applied to decide which tree actions to expand
- [[AlphaZero]] — MCTS with self-play training a network for values and action probabilities
- [[AlphaTensor]] — RL with MCTS and policy-value networks to find short matrix-multiplication algorithms
- [[Probably Approximately Correct RL]] — polynomially many epsilon-suboptimal steps, but not optimal or sublinear regret
- [[Cumulative Regret]] — equivalent view to maximizing cumulative reward
- [[Distribution Shift]] — actions change the data distribution, hence off-policy extrapolation risk
- [[Pessimism in Offline RL]] — CQL, MOPO and pessimistic Q-learning limit optimistic extrapolation
- [[Asymmetric Actor-Critic Deployment]] — complex critic offline, small fast actor deployed in real time
- [[Batch Bandit with Delayed Outcomes]] — COVID testing formulation with Thompson sampling
- [[Models vs Values vs Policies]] — three core objects, with models easiest for representing uncertainty

## Connections to Other Lectures
- **Lecture 15 (Rewards in RL and Value Alignment):** the quiz question on autonomy, paternalism and moral theories comes directly from Dan Webber's portion.
- **Lectures 5-7 (Policy Search 1-3):** PPO, importance sampling, GAE and clipping. cs224r 03 (policy gradients) covers similar ground.
- **Lecture 8 and 10 (Offline RL):** DAgger, pessimism, CQL and MOPO as defenses against distribution shift. cs224r 07 covers offline RL.
- **Lectures 11-13 (Exploration):** PAC, regret, UCB, Thompson sampling, and the COVID bandit.
- **Lecture 9 and cme295 lecture 04:** RLHF and DPO pipeline in ChatGPT. See also cs224r 09 and cs336 (SFT/RLHF).
- **Lecture 14 (Multi-Agent Game Playing):** MCTS, UCT, AlphaZero, which AlphaTensor builds on.
- **Lecture 1:** the motivating domains and learning goals are revisited here.
- **cs4756 and cs224r 11 (model-based RL):** simulators and model-based reasoning for risky domains.

## Open Questions
- How can a deployed policy be verified safe, beyond penalties in the reward that only constrain the simulator?
- How should short-term proxy rewards be chosen when the outcome that matters is observed with a long lag?
- How can one tune hyperparameters and select models when there is only one real deployment trajectory?
- Are there better formulations than the MDP, such as multi-task, richer feedback (language rewards), or adversarial and cooperative settings?
- Can methods expose a Pareto frontier between data efficiency and computation so practitioners can choose their trade-off?
- Is a principled way to weigh autonomy against wellbeing in an aligned agent's reward function available?
