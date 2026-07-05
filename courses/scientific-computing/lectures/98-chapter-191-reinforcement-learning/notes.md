---
type: Lecture Notes
title: "Reinforcement Learning: Agents, Rewards, and Policies"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "98"
video: https://youtube.com/watch?v=g3RP6rBlA9s
tags: [reinforcement-learning, agent-environment, reward-hypothesis, value-function, q-function, policy, discount-factor, cumulative-reward]
timestamp: 2026-07-05T00:00:00Z
---

# Reinforcement Learning: Agents, Rewards, and Policies

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=g3RP6rBlA9s)

## TL;DR
Reinforcement learning (RL) is a third machine-learning paradigm — distinct from supervised and unsupervised learning — in which an agent learns to act intelligently within an environment rather than merely finding patterns or making predictions. The agent takes observations of the environment's state, chooses actions, and receives rewards, with the goal of maximizing cumulative (discounted) reward over time. This lecture builds up the core RL machinery — the reward hypothesis, cumulative reward with a discount factor gamma, the value function, the Q function, and the policy — framing it as an intuitive, sequential model that increasingly resembles true artificial intelligence.

## Key Takeaways
- Reinforcement learning is a fundamentally different paradigm from supervised/unsupervised learning: instead of finding patterns or making predictions, it takes in data and takes actions in a system, aligning more with AI.
- The core architecture is a loop between an agent (imbued with intelligence via algorithms) and an environment with a state space; the agent takes observations (typically sensor readings, i.e., the data stream), chooses actions, and those actions may or may not change the environment.
- The reward hypothesis states that any goal can be formalized as the outcome of maximizing cumulative reward; rewards can be positive reinforcement or negative reinforcement (penalties), echoing childhood education.
- RL optimizes cumulative reward, not just the immediate next-step reward — the agent may take several unrewarded steps to reach a large future payoff (e.g., winning a video game at the end).
- A discount factor gamma (between 0 and 1) balances immediate versus long-term rewards; rewards far in the future decay by repeated multiplication of gamma, so gamma near 1 values the distant future while gamma near 0 is short-sighted.
- The value function V(s) is the expected cumulative reward given the current state; it has a recursive (Bellman-like) structure — the value equals the immediate reward plus the discounted value of the future state.
- The Q function extends the value function to depend on both state and action, giving the value of taking an action; the ultimate objective is to learn an optimal policy pi that maps states to actions to maximize expected reward.
- The agent generally does not control the state space — actions may control it directly, indirectly, or not at all (e.g., a chess opponent changes the state), so RL is inherently probabilistic.

## Detailed Notes

### RL as a Third Learning Paradigm [00:08-01:09]
The lecture pivots to the last major topic in the traditional machine-learning repertoire: reinforcement learning, complementing supervised and unsupervised learning [00:15]. RL is described as a very different paradigm that aligns more with AI, because we teach agents to act in an environment in a smart way [00:24]. Unlike previous methods that look for patterns in data, make classifications, or make predictions, reinforcement learning fundamentally takes in data and takes actions in a system [00:58].

### The Agent-Environment Architecture [01:09-02:24]
The RL paradigm centers on an agent — the thing we imbue with intelligence through algorithmic structure — that interacts with an environment in which it is embedded, such as a robot or self-driving car [01:22]. The environment has a state space, and the agent takes observations of that environment, typically sensor recordings that form the incoming data stream [01:42]. Upon receiving observations, the agent takes an action, which often changes the environment — sometimes it merely moves the agent to a new place, and sometimes it is aimed at manipulating the environment toward a goal [01:57]. Quantities are denoted sequentially as A(t), O(t), and S(t), where S(t) is the state of the environment at time t, and observations and actions are taken repeatedly as time marches forward [02:24].

### The Reward Hypothesis [03:11-04:44]
The most important feature of RL is its reward structure, denoted R(t) [03:11]. When the agent interacts with the environment toward a goal, it earns rewards as it accomplishes tasks, and RL is framed around the reward hypothesis: any goal can be formalized as the outcome of maximizing cumulative reward [03:34]. Rewards are expressed as mathematical functions that the agent maximizes through its observations and actions [03:45]. Rewards can also be penalties — for a self-driving car, going off the road is negative reinforcement — so the structure supports both positive and negative reinforcement, echoing childhood education where good behavior is reinforced and bad behavior discouraged [04:12].

### Cumulative Reward and the Discount Factor [04:44-07:08]
Algorithmically, RL is a sequence model evolving in time: given an observation of the state at time t, collect the reward, decide on an action to maximize reward, then loop [04:44]. Crucially, the goal is the cumulative reward — the accumulation of rewards at t+1, t+2, t+3 and beyond — not just the next step, so the agent may take several unrewarded steps aiming for a massive later reward [05:19]. Because a reward too far in the future may not be worthwhile, a discount factor gamma (between 0 and 1, e.g., 0.9) is introduced: the next reward is valued highly, but rewards further out are discounted by repeated multiplication of gamma, producing a decay [06:22]. This is exactly how a video game is trained, with the biggest reward — winning the game — arriving at the very end [07:02].

### The Value Function [07:28-09:05]
Given the reward structure, a probabilistic value function V(s) is defined as the expectation of the cumulative reward from now into the future, given that the system is in state S [07:28]. The value function tells you probabilistically how much reward you will collect over the action space as you try to maximize reward [08:19]. There is a recursive relationship in the cumulative reward — the cumulative reward equals the reward one step further plus the cumulative reward from that time on — so the value function can be written as the immediate rewards plus the future value function given state S [08:32].

### From Value to the Q Function [09:05-10:14]
The value function alone contains no action, yet the goal is to derive a set of actions, or policy, that maximizes reward [09:05]. This motivates the Q function, which depends on both the state and the actions taken: the expectation of all future rewards given the state S and the action A — the value of an action [09:23]. The ultimate aim is to shape actions or come up with a policy, and the optimization seeks the policy to embed into the agent so its actions generate the maximum cumulative reward [09:47].

### RL as Intuitive Sequential Dynamics [10:14-13:02]
RL is intuitive because it mirrors normal life — e.g., going to college is a decision made for its long-term future value, connecting policies, actions, and cumulative rewards [10:14]. The agent-state dynamics form a sequential model: observe, act, collect reward, observe again, act, reward, and so on, marching forward in time [10:56]. Importantly, the agent does not fully control the state space — actions may control it directly, indirectly, or not at all [11:45]. In chess, for example, you make a move but your opponent changes the state space beyond your control [12:06]. The future state space is thus a complex function of the current state, the actions taken, the reward, and the observations [12:39].

### Policies and the Optimal Policy [13:02-15:24]
The key thing to engineer is the policy pi, which prescribes how to act for a given state space [13:04]. For a self-driving car cruising at 55 mph with nobody ahead, the policy continues forward; but if a car cuts in front, the policy hits the brakes — so the policy encodes actions based on the observed state [13:27]. Once actions come from a policy, the value function becomes V_pi(s), an expectation of future rewards based on both the state space and the value of the policy itself [14:09]. Engineering RL architectures ultimately means finding an optimal policy for the environment — self-driving car, drone, robot, or automated chess player — to maximize expected reward, and this remains probabilistic because the state space can be a random world [14:34].

### Summary and Connection to Modern AI [15:24-18:36]
The overall structure is a sequence model in which we write code for our agent's behavior inside an environment [15:24]. The agent assesses the environment only through observations, which are typically partial — you observe only what your sensors capture, while the true state space may involve many more variables [15:45]. The agent uses these observations to predict the future (probabilities of rewards or which actions to take) and executes a learned policy to move forward, repeating observe-predict-act [16:07]. The policy incorporates gamma to discount future rewards: gamma near 1 defers optimization too far (like saving a million dollars only at age 90), while gamma near 0 is dangerously short-sighted with no future strategy [16:33]. This elegant formalism increasingly looks like artificial intelligence rather than mere machine-learning tools, and RL is now used heavily both for agents interacting with environments and for fine-tuning large language models [17:40].
