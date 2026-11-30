---
type: Lecture Notes
title: "Q-Learning and Function Approximation"
course: CS234 Reinforcement Learning
university: Stanford
lecture_id: "04"
video: https://youtube.com/watch?v=b_wvosA70f8
slide_url: https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture4post.pdf
tags: [reinforcement-learning, model-free-control, q-learning, sarsa, glie, function-approximation, deadly-triad, dqn]
timestamp: 2024-04-10T00:00:00Z
---

# Q-Learning and Function Approximation

**Course:** CS234 Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=b_wvosA70f8)
**Slides:** [PDF](https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture4post.pdf)

## TL;DR
Last lecture covered model-free policy evaluation. This lecture turns it into model-free control: learning a good policy from experience without a dynamics or reward model. The instructor first fixes policy iteration so it works from data. A deterministic policy gives no data about other actions, so the policy must stay stochastic, for example $\epsilon$-greedy, and $\epsilon$-greedy policy improvement is still monotonic. Monte Carlo control, SARSA (on-policy TD control) and Q-learning (off-policy TD control) all follow, and each converges to $Q^*$ in the tabular case under GLIE and Robbins-Monro step-size conditions. The second half adds function approximation: the same updates become SGD on a squared error with a bootstrapped or Monte Carlo target. This can diverge, because function approximation, bootstrapping and off-policy learning together form the "deadly triad". DQN stabilizes Q-learning on Atari with experience replay and fixed target networks, and replay turns out to matter most.

## Key Takeaways
- **Model-free control needs exploration built into the policy.** If $\pi_{i+1}(s)=\arg\max_a Q^{\pi_i}(s,a)$ is deterministic, rollouts under it give no data about $Q(s,a)$ for $a\neq\pi(s)$. Stochastic policies such as $\epsilon$-greedy fix this, and the policy improvement theorem still holds for them ($V^{\pi_{i+1}}\ge V^{\pi_i}$).
- **Tabular control converges under GLIE.** Greedy in the Limit of Infinite Exploration requires every $(s,a)$ to be visited infinitely often and the behavior policy to converge to greedy. Decaying $\epsilon_i=1/i$ achieves this, and GLIE Monte Carlo control and SARSA (with Robbins-Monro step sizes) then converge to $Q^*$.
- **SARSA is on-policy, Q-learning is off-policy.** SARSA bootstraps from the action actually taken next, $r+\gamma Q(s',a')$. Q-learning bootstraps from the best next action, $r+\gamma\max_{a'}Q(s',a')$. So Q-learning estimates $Q^*$ while acting with any behavior policy, and it does not need GLIE to learn $Q^*$ (only infinite visitation). GLIE is needed only to make the behavior itself optimal.
- **Function approximation turns value learning into supervised learning with a moving target.** Replace the unknown $Q^\pi$ by $G_t$ (Monte Carlo, unbiased but noisy) or $r+\gamma\hat Q(s',a';w)$ (TD, biased but lower variance). Then take SGD steps on the squared error.
- **The deadly triad can break convergence.** Bootstrapping, function approximation and off-policy learning together can oscillate or diverge. Intuition: the Bellman operator is a contraction but fitting an approximator can be an expansion, so alternating the two has no guaranteed fixed point.
- **DQN made deep Q-learning work with two fixes.** Experience replay breaks sample correlation and reuses data. Fixed Q-targets (a separate target weight vector $w^-$) keep regression targets stable. In the ablation table, replay mattered far more than fixed targets, and a deep network alone sometimes did worse than a linear one.
- **Theory is a guide, not a veto.** The 1990s negative results made people wary of function approximation in RL. DeepMind showed practical fixes exist, so worst-case counterexamples should not stop you from trying methods.

## Detailed Notes

### Motivation and Check Your Understanding [00:00-07:30]
- Motivation: DQN (NeurIPS demo, roughly 2014) learned Atari games from raw pixels, one of the most impressive early RL successes. The lecture builds toward it.
- Poll (Ed): after $\arg\max$ policy improvement the new policy is deterministic (assuming a unique max per state), but you cannot compute $Q^{\pi_{i+1}}(s,a)$ for all $(s,a)$ by rolling out $\pi_{i+1}$, because only $a=\pi_{i+1}(s)$ is ever tried. A model of dynamics and reward would allow it, but we have none here.
- Today: (1) learn an optimal policy from experience without a model, (2) value function approximation, culminating in Q-learning with deep networks (DQN). Policy gradients start next week.

### Generalized Policy Improvement and Epsilon-Greedy [07:30-15:30]
- Model-free policy iteration: alternate policy evaluation (estimate $Q^\pi$ from data) and policy improvement (extract $\arg\max$ or something softer). Improvement now uses an estimated $Q$.
- Exploration versus exploitation: you only learn about actions you try (like not knowing what your life would be had you gone to a different cafe). Always acting randomly teaches a lot but earns little reward. How to quantify uncertainty and value information is "a really active area of research", with more later in the course.
- **$\epsilon$-greedy** over $|A|$ actions:
$$\pi(a|s)=\begin{cases}1-\epsilon+\epsilon/|A| & a=\arg\max_{a'}Q(s,a')\\ \epsilon/|A| & \text{otherwise}\end{cases}$$
  Analogy: try a random dish at your restaurant once a week and your favorite the other six days. No notion of uncertainty, but effective.
- **Monotonic improvement for $\epsilon$-greedy** (slide proof, deferred to the end): if $\pi_i$ is $\epsilon$-greedy and $\pi_{i+1}$ is $\epsilon$-greedy w.r.t. $Q^{\pi_i}$, then $V^{\pi_{i+1}}\ge V^{\pi_i}$. The proof writes $Q^{\pi_i}(s,\pi_{i+1}(s))=\frac{\epsilon}{|A|}\sum_a Q^{\pi_i}(s,a)+(1-\epsilon)\max_a Q^{\pi_i}(s,a)$, then lower-bounds the max by the weighted average with weights $\frac{\pi_i(a|s)-\epsilon/|A|}{1-\epsilon}$ (which sum to 1). The result is $\sum_a\pi_i(a|s)Q^{\pi_i}(s,a)=V^{\pi_i}(s)$. This extends the deterministic-policy proof from lecture 2.
- Mars rover view: with only 7 states, an $\epsilon$-greedy policy reaches the same states repeatedly but tries different actions each time, so data accumulates to estimate $Q$ for the whole policy.

### Monte Carlo Control [15:30-36:00]
- Recall first-visit MC evaluation of $Q$: sample episode $k$, compute $G_{k,t}$, and for the first visit to $(s,a)$ update $Q\leftarrow Q+\frac{1}{N(s,a)}(G_{k,t}-Q)$. The return is an unbiased sample of $Q^\pi(s,a)$.
- **Online MC control:** after each episode, update $Q$, then set $\epsilon=1/k$ and $\pi_{k}=\epsilon\text{-greedy}(Q)$. Initial $Q=0$ makes all actions tie, so the first policy is random ("motor babbling"). An episode is one full game (until win/lose/terminate), possibly very short early on.
- Student questions: off-policy data could be used (answered "in a couple slides"); the loop variable is the episode index $k$.
- Poll L4N2: is $Q$ an estimate of $Q^{\pi_k}$? The instructor says no, and stresses that "it should be sort of shocking that reinforcement learning works". $Q$ is a weighted average over the changing sequence of policies, each evaluated from a single rollout (like judging the drive to SF from one trip with no traffic). It is not obvious that it converges to $Q^*$ as $\epsilon\to0$.
- **GLIE (Greedy in the Limit of Infinite Exploration):** (1) $\lim_{i\to\infty}N_i(s,a)=\infty$ for all $(s,a)$, and (2) the behavior policy converges to greedy, $\pi(a|s)\to\arg\max_a Q(s,a)$ with probability 1. A simple GLIE schedule is $\epsilon_i=1/i$.
- **Theorem:** GLIE Monte Carlo control with tabular representation converges to $Q^*$. The behavior policy (the policy used to act) is introduced here because it will soon differ from the policy being evaluated.

### SARSA: On-Policy TD Control [36:00-46:40]
- TD control: policy evaluation with TD updates under an $\epsilon$-greedy policy, followed by $\epsilon$-greedy improvement. The name SARSA comes from the tuple $(s_t,a_t,r_t,s_{t+1},a_{t+1})$ required for an update.
- Update:
$$Q(s_t,a_t)\leftarrow Q(s_t,a_t)+\alpha\big(r_t+\gamma Q(s_{t+1},a_{t+1})-Q(s_t,a_t)\big)$$
  followed by $\pi(s_t)=\arg\max_aQ(s_t,a)$ w.p. $1-\epsilon$, else random. The policy is stochastic. It is on-policy because the target uses the action the current policy actually takes next, so $Q$ estimates the acting policy.
- Terminal states: reset the episode by sampling a new initial state; the process is treated as continuing.
- Cost: each update touches one $(s,a)$ entry, so per-step cost does not depend on the number of states.
- **Convergence theorem** (finite MDP): $Q\to Q^*$ if (1) the policy sequence is GLIE and (2) step sizes satisfy Robbins-Monro, $\sum_t\alpha_t=\infty$ and $\sum_t\alpha_t^2<\infty$ (e.g. $\alpha_t=1/t$). The proof relies on stochastic approximation theory (1990s papers), the Bellman contraction, and bounded rewards and values. Quote: it should not be clear why it works since "our policy is changing, our estimates are changing". Initialization of $Q$ matters early but not asymptotically.

### Q-Learning: Off-Policy TD Control [46:40-52:00]
- Off-policy learning: estimate and evaluate a policy from experience gathered by a different one. MC and SARSA estimate the value of the most recent behavior policy. Q-learning estimates $\pi^*$ directly while following $\pi_b$.
- Update: replace the actual next action by the best one.
$$Q(s_t,a_t)\leftarrow Q(s_t,a_t)+\alpha\big(r_t+\gamma\max_{a'}Q(s_{t+1},a')-Q(s_t,a_t)\big)$$
  The $\max$ approximates the Bellman optimality backup $\sum_{s'}p(s'|s,a)V^*(s')$ by one sampled next state. MC, SARSA and Q-learning all interleave acting with an $\epsilon$-greedy policy and a weighted-average update of $Q$ toward a target.
- Conditions for tabular Q-learning to converge to $Q^*$: visit all $(s,a)$ infinitely often and Robbins-Monro step sizes. GLIE is not required, since even uniformly random behavior learns $Q^*$ because of the $\max$. To also act well, decay $\epsilon$ so the behavior becomes greedy (GLIE gives $\pi^*$).
- Mars rover worked example (slides): initial $Q(\cdot,a_1)=[1,0,0,0,0,0,10]$, $Q(\cdot,a_2)=[1,0,0,0,0,0,5]$, $\alpha=0.5$, $\gamma=1$, tuple $(s_6,a_1,0,s_7,a_2,5,s_7)$. SARSA gives $Q(s_6,a_1)=0.5\cdot0+0.5\cdot Q(s_7,a_2)=2.5$. Q-learning gives $0.5\cdot\max_{a'}Q(s_7,a')=5$. With $\epsilon=0$, SARSA and Q-learning updates coincide.
- Q&A: with a unique best action per state, the limit policy is deterministic. With ties, there are infinitely many optimal policies and ties are broken arbitrarily.

### Function Approximation and SGD [52:00-1:01:50]
- Motivation: tables are infeasible for pixels. Compact representations (neural networks) cut memory and computation and can cut experience through generalization (nearby images should get similar actions).
- Oracle setting: if we were given $(s,a,Q^\pi(s,a))$ pairs, this is supervised regression. Objective $J(w)=\mathbb{E}_\pi[(Q^\pi(s,a)-\hat Q(s,a;w))^2]$, with $\nabla_wJ=-2\,\mathbb{E}[(Q^\pi-\hat Q)\nabla_w\hat Q]$ and update $\Delta w=-\tfrac12\alpha\nabla_wJ$. SGD uses one sampled term, and its expectation equals the full gradient. Autodiff handles $\nabla_w\hat Q$.
- Without an oracle, substitute a target for $Q^\pi$:
  - **MC VFA:** $\Delta w=\alpha(G_t-\hat Q(s_t,a_t;w))\nabla_w\hat Q$. $G_t$ is unbiased but noisy.
  - **TD(0) VFA** (state values): target $r+\gamma\hat V(s';w)$, giving $\Delta w=\alpha(r+\gamma\hat V(s';w)-\hat V(s;w))\nabla_w\hat V(s;w)$. There are three layered approximations: sampling the next state, bootstrapping, and function approximation.
  - **Control:** SARSA target $r+\gamma\hat Q(s',a';w)$; Q-learning target $r+\gamma\max_{a'}\hat Q(s',a';w)$. The gradient treats the target as a constant.
- The structure is the same across tabular and approximate cases: sample an episode or tuple, update the estimate (optionally refit the approximator), then act.

### The Deadly Triad [1:02:50-1:06:00]
- Sutton and Barto's **deadly triad**: bootstrapping + function approximation + off-policy learning (e.g. Q-learning) can oscillate, fail to converge, and certainly gives no guarantee of reaching $Q^*$. Slides point to the Baird example in Sutton and Barto (2018).
- Intuition: the Bellman backup is a contraction (distances shrink), but projecting onto a function class can be an expansion (distances grow, illustrated by a 1995 paper by Gordon). Alternating them can break the fixed-point argument.
- History: 1990s work showed divergence even for linear approximators, making people cautious. DeepMind showed practical remedies. "We shouldn't let ... negative examples limit us from considering what might work in some other scenarios."

### DQN: Experience Replay and Fixed Q-Targets [1:06:00-1:17:00]
- Two issues in Q-learning with approximation: samples are correlated (not i.i.d.) and targets are non-stationary (the target depends on $w$ and changes after each update).
- **Experience replay:** store tuples $(s,a,r,s')$ in a buffer $D$ (e.g. the last million), sample random minibatches, compute targets, and take SGD steps. It decorrelates updates and reuses data (as in batch evaluation last lecture).
- **Fixed Q-targets:** keep a separate target-weight vector $w^-$ and use $y=r+\gamma\max_{a'}\hat Q(s',a';w^-)$ (or $y=r$ at termination). Update $\Delta w=\alpha(y-\hat Q(s,a;w))\nabla_w\hat Q(s,a;w)$, and copy $w^-\leftarrow w$ every $C$ steps. This makes it more like supervised learning with a fixed label.
- Pseudocode: act $\epsilon$-greedily with $\hat Q(\cdot;w)$, store the transition, sample a minibatch, compute $y_i$, do a gradient step, and periodically sync $w^-$. Design choices: architecture, learning rate, target-update period, buffer size and how to fill it.
- Poll L4N3: separate target weights double memory, not computation.
- Atari setup (slides): input is a stack of the last 4 raw frames, output is $Q(s,a)$ for 18 joystick/button actions, reward is the score change, a CNN is used, and the architecture and hyperparameters are fixed across all games (one policy per game). The source is Mnih et al. 2015, "Human-level control through deep reinforcement learning".
- Ablation (selected games, Breakout / Enduro / River Raid / Seaquest / Space Invaders). Linear: 3/62/2345/656/301. Deep net: 3/29/1453/275/302 (deep net alone does not help). Fixed Q only: 10/141/2868/1003/373. Replay only: 241/831/4102/823/826. Replay + fixed Q: 317/1006/7447/2894/1089. Replay was "enormously helpful", and the combination was best.
- Follow-ups mentioned: Double DQN (addresses maximization bias), Prioritized Replay, Dueling DQN.
- Learning goals: implement MC control, SARSA and Q-learning (tabular); explain the three sources of instability; know why replay and fixed targets were critical.

## Notable Quotes
- "It should be sort of shocking that reinforcement learning works." [00:30:28]
- "Q is not an estimate of Q pi k ... it's this weird weighted average of all the previous data and all the policies you've done before." [00:30:44]
- "You couldn't estimate Q star without being GLIE, which is different than SARSA because you're always doing this max." [00:49:57]
- "We shouldn't let some of the negative examples limit us from considering what might work in some other scenarios." [01:05:48]
- "If you could only pick one, the replay buffer was just enormously helpful." [01:16:47]

## Concepts Introduced
- [[Generalized Policy Improvement]] — alternating approximate evaluation and improvement with stochastic policies and estimated $Q$
- [[Epsilon-Greedy Exploration]] — greedy with prob. $1-\epsilon$, uniformly random otherwise
- [[Monotonic Policy Improvement]] — $\epsilon$-greedy improvement w.r.t. $Q^{\pi_i}$ still satisfies $V^{\pi_{i+1}}\ge V^{\pi_i}$
- [[Monte Carlo Control]] — episodic $Q$ updates with $\epsilon$-greedy improvement after each episode
- [[Greedy in the Limit of Infinite Exploration]] — infinite visitation plus a behavior policy that becomes greedy
- [[SARSA]] — on-policy TD control using the next action actually taken
- [[Learning Rate Convergence Conditions]] — Robbins-Monro: $\sum\alpha_t=\infty$, $\sum\alpha_t^2<\infty$
- [[Q-Learning]] — off-policy TD control bootstrapping from $\max_{a'}Q(s',a')$
- [[On-Policy vs Off-Policy]] — evaluating the acting policy versus a different one
- [[Behavior Policy]] — the policy actually used to collect experience
- [[Value Function Approximation]] — parameterized $\hat Q(s,a;w)$ fit by SGD toward MC or TD targets
- [[Stochastic Gradient Descent]] — sampled-gradient minimization of squared value error
- [[Deadly Triad]] — bootstrapping, function approximation and off-policy learning together can diverge
- [[Bellman Contraction]] — Bellman backup shrinks distances while approximation fitting can expand them
- [[Deep Q-Network]] — Q-learning with a CNN, replay and fixed targets for Atari
- [[Replay Buffer]] — stored transitions sampled at random to decorrelate and reuse data
- [[Target Network]] — frozen weights $w^-$ used in the bootstrapped target
- [[Double Q-Learning]] — Double DQN, a small change that targets maximization bias

## Connections to Other Lectures
- **CS234 03 (Policy Evaluation):** MC and TD(0) evaluation become control here, with $Q$ in place of $V$ and $\epsilon$-greedy in the loop.
- **CS234 02 (Tabular MDP Planning):** the monotonic policy improvement proof and the Bellman contraction argument are reused (and extended to $\epsilon$-greedy).
- **CS234 05-07 (Policy Search):** next lecture starts policy gradients, a different route that works with the policy directly. Both build on policy iteration ideas.
- **CS234 08, 10 (Offline RL):** off-policy learning from fixed data inherits the deadly triad and distribution mismatch.
- **CS234 11-13 (Exploration):** $\epsilon$-greedy is the simplest exploration strategy and the lecture explicitly defers uncertainty-based methods.
- **CS224R 06 (Q-learning):** heavy overlap on Q-learning, DQN, replay and target networks.
- **CS224R 07 (Offline RL):** off-policy value learning with function approximation and its instabilities.
- **CS4756:** model-free RL for robot learning builds on the same Q-learning machinery.

## Open Questions
- Why does replaying data help so much beyond decorrelating samples (the instructor poses this and leaves it open)?
- When does the deadly triad actually cause divergence in practice, and what weaker conditions give guarantees?
- How should $\epsilon$ and the target-update period $C$ be chosen, and how large should the replay buffer be?
- How can exploration use uncertainty rather than blind randomness?
- What is the maximization bias that Double DQN corrects (only mentioned briefly)?
