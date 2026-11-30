---
type: Lecture Notes
title: "Offline RL 1"
course: CS234 Reinforcement Learning
university: Stanford
lecture_id: "08"
video: https://youtube.com/watch?v=IEbuJtjqtMU
slide_url: https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture8post.pdf
tags: [imitation-learning, inverse-reinforcement-learning, maximum-entropy, behavior-cloning, dagger, rlhf, preference-learning, bradley-terry, reward-model]
timestamp: 2024-04-24T00:00:00Z
---

# Offline RL 1

**Course:** CS234 Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=IEbuJtjqtMU)
**Slides:** [PDF](https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture8post.pdf)

> The video is titled "Offline RL 1", but the slide deck is "Lecture 8: Imitation Learning and RLHF" and that is what was taught. Offline RL proper appears in later lectures (see lecture 10).

## TL;DR
The lecture finishes imitation learning and then starts learning from human feedback, which leads into RLHF. Learning a reward from demonstrations is ambiguous, because many rewards explain the same behavior. Maximum entropy IRL (Ziebart et al., 2008) resolves this by choosing the trajectory distribution with the highest entropy that still matches the expert's feature expectations. A Lagrangian argument shows this distribution is exponential in reward, $P(\tau)\propto e^{R_\phi(\tau)}$. Fitting the reward then becomes maximum likelihood, and the gradient is expert features minus the learner's expected features, computed by alternating value iteration with a state-visitation dynamic program. The second half argues that pairwise preferences are a "sweet spot" of human effort between demonstrations and constant teaching. The Bradley-Terry model links latent rewards to noisy comparisons and is fit with a logistic (cross-entropy) loss. Applied to trajectory returns, it gives a learned reward model, which PPO then optimizes (Christiano et al. 2017; the ChatGPT pipeline).

## Key Takeaways
- **Reward ambiguity needs a tie-breaker.** Many reward functions (even $R=0$) are consistent with an optimal expert, so the reward is not identifiable. Max-entropy IRL picks the least committal trajectory distribution that matches the expert's features.
- **Max entropy gives an exponential family.** Setting the derivative of the Lagrangian to zero yields $P(\tau)\propto \exp(R_\phi(\tau))$, a classical result due to Jaynes (1957). Maximizing entropy subject to feature matching is therefore the same as maximizing the likelihood of the expert data under that family.
- **The IRL gradient is a feature-matching residual.** $\nabla_\phi J=\sum_{\tau\in D}\nabla_\phi R_\phi(\tau)-|D|\sum_\tau P(\tau|\phi)\nabla_\phi R_\phi(\tau)$. For linear rewards it is expert feature counts minus expected learner feature counts. The algorithm stops when the induced state-action distribution matches the expert's.
- **Original max-ent IRL needs known dynamics.** Computing the optimal policy (value iteration) and the state visitation frequencies (dynamic programming) both use the transition model. The gradient step does not. Behavior cloning needs no dynamics model. Finn et al. (2016) removed the requirement and allowed general reward functions.
- **Pairwise comparisons sit in a sweet spot of human effort.** Demonstrations are cheap but limited, and DAgger-style constant teaching is expensive. Comparing two behaviors is easier than writing a reward or giving scalar scores.
- **Bradley-Terry connects rewards to preferences.** $P(b_i\succ b_j)=\frac{e^{r(b_i)}}{e^{r(b_i)}+e^{r(b_j)}}$ is fit with a logistic-regression-style cross-entropy loss. For trajectories, plug in the summed reward.
- **RLHF is the pipeline built from these pieces.** Supervised learning on demonstrations (behavior cloning), then a reward model trained on comparisons, then PPO against that reward model. Christiano et al. needed about 900 bits of human feedback for a backflip.

## Detailed Notes

### Opening quiz and motivation [00:00–05:57]
The "Refresh Your Understanding" poll asked about monotonic improvement from a lower bound, whether behavior cloning needs the dynamics model, and whether DAgger needs further interaction. Answers: (a) true, (b) false, (c) false. Behavior cloning reduces RL to supervised learning on state-to-action pairs and needs no dynamics model. DAgger needs the expert to stay around and keep labeling the states the learner visits.

The Instructor motivates the lecture by noting that a chatbot can now write a toy RLHF program in seconds, something that was not possible when the class started in 2017. The plan is to finish imitation learning with max-ent IRL, then start RLHF. Next lecture is a guest lecture by an author of Direct Preference Optimization (DPO), a NeurIPS best-paper runner-up. Imitation learning is framed as one form of human feedback, and RLHF as another.

### Recap of imitation learning [05:57–12:25]
Demonstrations are sequences of states and actions, with no rewards. They can be explicit (show a robot how to grasp a cup) or natural traces (electronic medical records). Imitation helps when the demonstrator can show the behavior more easily than specify a reward or a policy. Three problems from the slide:
- **Behavior cloning:** learn $\pi$ directly with supervised learning.
- **Inverse RL:** recover $R$.
- **Apprenticeship learning via IRL:** use the recovered $R$ to produce a good policy.

DAgger fixes the distribution mismatch of behavior cloning (the race-car-leaves-the-track example) by having an expert relabel the states the learner visits. The Instructor compares this to a coach replaying a hockey game.

Feature matching (Abbeel and Ng, 2004): with reward $r=w^\top\mu(s)$ and $\|w\|_1\le 1$, if $\|\mu(\pi)-\mu(\pi^*)\|_\infty\le\epsilon$ then by Holder's inequality $|w^\top\mu(\pi)-w^\top\mu(\pi^*)|\le\epsilon$. Matching features implies matching reward. A student asks whether features are hand-designed. The Instructor answers that historically they were. Deep learning pushes toward sensor-level inputs, but domains like online marketing still enumerate features such as purchases and queries.

The problem is ambiguity. Infinitely many rewards have the same optimal policy, including $R=0$ for which every policy is optimal. Infinitely many stochastic policies can also match feature counts. Max entropy is one way to choose among them. GAIL (Ho and Ermon, 2016) is the other key paper mentioned.

### The principle of maximum entropy [12:25–19:30]
Max-ent IRL (Ziebart et al., AAAI 2008) was motivated by modeling Pittsburgh taxi drivers' route choices (distance, traffic, tolls) and by driving as well as good drivers. Entropy of a discrete distribution is $H(p)=-\sum_s p(s)\log p(s)$. The principle of maximum entropy says the distribution that best represents the current knowledge is the one with the highest entropy among those consistent with the stated data.

For IRL with linear rewards, the problem is over distributions on trajectories:
$$\max_P -\sum_\tau P(\tau)\log P(\tau)\quad\text{s.t.}\quad \sum_\tau P(\tau)\mu(\tau)=\frac{1}{|D|}\sum_{i\in D}\mu(\tau_i),\ \ \sum_\tau P(\tau)=1.$$
A student asks why distill an expert when you already have one. The Instructor's answer is that you only have observed trajectories, not the expert's policy. The goal is an explicit parameterized policy, for example a robot that imitates a surgeon. A distribution over trajectories is "isomorphic" to a policy-plus-dynamics view.

For a general reward $R_\phi$, the constraint becomes matching expected reward: $\sum_\tau P(\tau)R_\phi(\tau)=\sum_\tau \hat P(\tau)R_\phi(\tau)$, where $\hat P$ is the expert distribution. The overall plan is to loop over three steps: compute a reward, learn an optimal policy for it, then update the state and trajectory frequencies to update the reward. The original paper assumes known dynamics.

### Deriving the exponential form [19:30–31:30]
Write the Lagrangian with multipliers $\lambda_1$ (for reward matching) and $\lambda_0$ (for normalization). Take the derivative with respect to one trajectory's probability $P(\tau)$. The entropy term gives $\log P(\tau)+1$, and the expert term $\hat P$ drops out because it does not depend on $P(\tau)$. Setting the derivative to zero and exponentiating gives
$$P(\tau)\propto \exp\big(R_\phi(\tau)\big),$$
a member of the exponential family, so higher-reward trajectories get exponentially more weight. The sign convention is not consistent in the lecture. The slides use $+R$ and the spoken derivation briefly says $-R$. The notes use $+R$, which is the form that makes high reward more likely.

Maximizing entropy under the constraints is therefore equivalent to maximum likelihood of the observed data under
$$P(\tau_i|\phi)=\frac{1}{Z(\phi)}\exp\big(R_\phi(\tau_i)\big),\qquad Z(\phi)=\sum_\tau e^{R_\phi(\tau)},$$
and the reward can be written as a sum over states, $R_\phi(\tau)=\sum_{s\in\tau}R_\phi(s)$. The Instructor credits Jaynes (1957) and notes a thematic link to DPO next week: reparameterizing an objective so a nuisance parameter disappears.

### Max-ent IRL objective, gradient, and state densities [31:30–44:30]
The likelihood objective is
$$J(\phi)=\sum_{\tau^*\in D}R_\phi(\tau^*)-|D|\log\sum_\tau e^{R_\phi(\tau)}.$$
The log of a product becomes a sum of logs. The exponential and log cancel for the first term, and the normalizer does not depend on the particular demonstrated trajectory $\tau^*$, so it comes out as $|D|$ copies. Differentiating, the derivative of the log-sum-exp is exactly $P(\tau|\phi)$:
$$\nabla_\phi J=\sum_{\tau^*\in D}\nabla_\phi R_\phi(\tau^*)-|D|\sum_\tau P(\tau|\phi)\nabla_\phi R_\phi(\tau).$$
Because trajectory probability factorizes as $\prod_t \pi(a_t|s_t)P(s_{t+1}|s_t,a_t)$ and the reward is additive over states, the second term becomes an expectation over state visitation:
$$\nabla_\phi J=\sum_{\tau^*\in D}\sum_{s\in\tau^*}\nabla_\phi R_\phi(s)-|D|\sum_s p(s|\phi,T)\,\nabla_\phi R_\phi(s).$$
This is a match between the state distribution in the data and the one induced by the learned reward.

State visitation frequencies come from dynamic programming when the model is tabular and known and the policy is given: $\mu_1(s)=p(s)$, then for $t=1,\dots,T-1$
$$\mu_{t+1}(s')=\sum_s\sum_a \mu_t(s)\,\pi(a|s)\,P(s'|s,a),$$
and $p(s|\phi,T)=\sum_t\mu_t(s)$. With a linear reward $R_\phi(s)=\phi^\top f(s)$, $\nabla_\phi R_\phi(s)=f(s)$. The gradient is then expert feature counts minus expected feature counts under the learner's visitation distribution.

### The full max-ent IRL algorithm and check-in [44:30–53:00]
Algorithm (known dynamics, linear rewards):
1. Input expert demonstrations $D$ and initialize $\phi$.
2. Compute the optimal policy $\pi(a|s)$ for the current reward (for example value iteration).
3. Compute state visitation frequencies $p(s|\phi,T)$.
4. Compute the gradient $\nabla_\phi J$.
5. Take one gradient step on $\phi$ and go to step 2.

Check-in question: which steps use the dynamics model? Answer: steps 2 and 3 (value iteration and the visitation dynamic program). The gradient does not need it once the frequencies are in hand. This is a strong assumption in domains like surgery, although MuJoCo gives it for free. Behavior cloning, by contrast, did not need dynamics.

Follow-up: Finn et al. 2016 (Guided cost learning) used general neural reward or cost functions and removed the known-dynamics requirement. The Instructor stresses that the learned reward is the one compatible with the demonstrations that has maximum entropy, not a claim about the human's actual reward. Imitation learning can greatly reduce data needs, and combining it with online RL is an active area. The slides point to Sun et al. (ICML 2017) for theory.

### Human feedback beyond demonstrations [53:00–57:30]
Humans can help train agents in many ways, whether the aim is matching human performance on one task or aligning a general model to human values. Examples:
- Sophie's Kitchen (Thomaz and Breazeal): a robot learns a recipe from both environment signals and human feedback, which is DAgger-like with a human coaching throughout.
- TAMER (Knox and Stone): human feedback on Tetris is used to learn an explicit reward model, which learns much faster than competing algorithms early on. The weakness is that people will not stay for thousands of games, so it may not reach the asymptotic performance of long training.

### Pairwise comparisons as a sweet spot [57:30–1:01:00]
Human effort can be pictured as a spectrum, from demonstrations only (cheapest) to DAgger or constant teaching (most work). Pairwise preferences sit in between. Two applications:
- Dueling bandits for ranking (Yue and Joachims): ask which of two retrieval functions returned a better ranking. Giving a scalar score like "17.3 or minus 7 million" is hard.
- Active preference learning for driving (Sadigh, Dragan et al.): people can say which of two trajectories is safer even when writing the objective is hard. A related concern is choosing which pairs to show to minimize human effort.

Pairwise comparisons are easier than writing a reward and far less work than DAgger.

### Bradley-Terry model and winner concepts [1:01:00–1:08:30]
The assumption is that a person has a latent reward and produces noisy preferences consistent with it. For $K$ actions with no state (a $K$-armed bandit):
$$P(b_i\succ b_j)=\frac{\exp(r(b_i))}{\exp(r(b_i))+\exp(r(b_j))}=p_{ij}.$$
If the two rewards are equal this is 0.5. If rewards are 100 vs 10 it is near 1 (the Instructor's pizza example gives roughly 0.9-0.95 for a strong preference). The model is transitive: $p_{ik}$ is determined by $p_{ij}$ and $p_{jk}$. It dates to 1952, and the RLHF paper adds further assumptions about how people produce pairs.

Notions of "best" item, which the Instructor ties to later work linking RLHF to social choice:
- **Condorcet winner:** $P(b_i\succ b_j)>0.5$ for every other $j$. A high bar, since it may not exist.
- **Copeland winner:** the most pairwise victories (items beaten minus items lost to).
- **Borda winner:** maximizes the expected score, with 1 for a win, 0.5 for a tie and 0 for a loss. Bandit algorithms historically target Copeland winners.

Fitting: given $N$ tuples $(b_i,b_j,\mu)$ with $\mu=1$ if $b_i$ is preferred, $0.5$ for a tie, $0$ if $b_j$ is preferred, maximize likelihood with the cross-entropy loss
$$\text{loss}=-\sum_{(b_i,b_j,\mu)\in D}\big[\mu(1)\log P(b_i\succ b_j)+\mu(2)\log P(b_j\succ b_i)\big].$$
This is logistic regression, and $r$ can be linear or a deep network.

### From preferences to RLHF [1:08:30–1:13:51]
For RL, compare two trajectories $\tau^1,\tau^2$ with latent returns $R^1=\sum_t r^1_t$ and $R^2=\sum_t r^2_t$:
$$\hat P(\tau^1\succ\tau^2)=\frac{\exp(\sum_t r^1_t)}{\exp(\sum_t r^1_t)+\exp(\sum_t r^2_t)}.$$
Ask people to compare trajectories, learn the reward model, then optimize a policy against it with PPO or similar.

Example: Christiano et al. 2017 (Deep RL from Human Preferences). Annotators watch pairs of short clips and click left or right for the better backflip. About 900 bits of feedback sufficed, compared with the millions of frames in DQN on Atari. Homework 3 will include RLHF and DPO on a provided preference dataset.

The ChatGPT pipeline (slides from Tatsu Hashimoto's CS224N lecture) has three stages: demonstrations and supervised learning (behavior cloning), comparison data (possibly ranking about four outputs) used to train a reward model, then PPO on the language model. The Instructor calls this a multitask or "meta-RL" setting, since the reward model must generalize to new prompts such as "write a story about frogs". RLHF details continue in the next session.

## Notable Quotes
- "The probability distribution which best represents the current state of knowledge is the one with the largest entropy, given the constraints of precisely stated prior data." [13:46, restating the slide's principle]
- "There's too many rewards that are compatible." [12:12]
- "They are not claiming that that is actually the reward model used by people. It is the reward model that is compatible with people's demonstrations that maximizes entropy." [52:05]
- "It's often easier than writing down a reward function and it's much less work than DAgger and having to constantly say..." [1:00:36]
- "They're just saying, I don't know, if this one looks closer to a backflip, you know, better." [1:10:28]

## Concepts Introduced
- [[Imitation Learning]] — learn behavior from expert state-action demonstrations without a reward signal
- [[Behavior Cloning]] — treat demonstrations as supervised data for state-to-action mapping; needs no dynamics model
- [[DAgger]] — expert keeps relabeling states visited by the learner; requires continued human effort
- [[Inverse Reinforcement Learning]] — recover a reward function from demonstrations
- [[Feature Expectation Matching]] — matching discounted feature counts guarantees matching reward for bounded linear weights
- [[Reward Ambiguity]] — many rewards, including zero, explain the same optimal behavior
- [[Principle of Maximum Entropy]] — pick the highest-entropy distribution consistent with the data
- [[Maximum Entropy Inverse Reinforcement Learning]] — Ziebart et al. 2008; reward learning as max likelihood under an exponential-family trajectory distribution
- [[Maximum Entropy Trajectory Distribution]] — $P(\tau)\propto e^{R_\phi(\tau)}$, derived with Lagrange multipliers
- [[State Visitation Frequencies]] — state occupancy computed by dynamic programming, needed for the IRL gradient
- [[Value Iteration]] — used as the inner loop to compute the optimal policy for each reward guess
- [[Preference-Based Reward Learning]] — learn a reward from human comparisons instead of scalar scores
- [[Bradley-Terry / Elo Rating]] — logistic model of pairwise preference from latent rewards
- [[Condorcet, Copeland and Borda Winners]] — notions of the best item under pairwise preferences
- [[TAMER Framework]] — learn an explicit reward model from live human feedback
- [[Reward Model]] — learned reward network trained on comparisons and used to optimize a policy
- [[RLHF]] — behavior cloning, reward model from comparisons, then PPO
- [[PPO]] — the policy optimizer applied to the learned reward model

## Connections to Other Lectures
- **CS234 lecture 07 (Policy Search 3):** PPO is the optimizer used in the final RLHF stage here. Lecture 02's value iteration is the inner loop of max-ent IRL, and lecture 09's DPO removes the explicit reward model and PPO step.
- **CS234 lecture 09 (DPO guest lecture):** continues directly. The reparameterization theme foreshadowed here (eliminating a nuisance parameter) is the core of DPO.
- **CS234 lecture 10 (Offline RL 3):** learning from fixed datasets, the setting the video title refers to.
- **CS234 lectures 11-13 (Exploration):** bandits and dueling bandits are revisited there.
- **CS234 lectures 15-16 (Rewards and Value Alignment):** the reward-ambiguity and "is this the human's real reward" questions return.
- **cs224r:** lecture 08 (reward learning) and lecture 09 (preference optimization/DPO) cover the same ground in more depth, and cs224r 07 covers offline RL.
- **cs4756 (Cornell Robot Learning):** imitation learning, DAgger and IRL.
- **cme295 lecture 04 and cs336:** RLHF for language models, SFT then reward model then PPO.

## Open Questions
- Max-ent IRL requires known dynamics and a tractable state space. How well do sampling-based methods like guided cost learning keep the same likelihood interpretation?
- If the learned reward is only "compatible" with demonstrations, how safe is it to optimize hard against it?
- Bradley-Terry assumes a single transitive latent reward. How do real, inconsistent or heterogeneous annotators break this, and what does that imply for RLHF at scale?
- Which winner notion (Condorcet, Copeland, Borda) is the right target when ranking LLM responses?
- Is the "900 bits" efficiency of preference learning general, or special to simple tasks like backflips?
