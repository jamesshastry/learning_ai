---
type: Lecture Notes
title: "Policy Optimization in Reinforcement Learning"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "100"
video: https://youtube.com/watch?v=v-phO2V_7Kw
tags: [policy-optimization, reinforcement-learning, value-function, q-function, discount-factor, reward-structure, snake-game, hyperparameters]
timestamp: 2026-07-05T00:00:00Z
---

# Policy Optimization in Reinforcement Learning

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=v-phO2V_7Kw)

## TL;DR
With the reinforcement-learning infrastructure (rewards, actions, state spaces, observations) already in place, this lecture turns to the core goal: optimizing a policy — a probabilistic model for choosing an action given a state. The optimal policy is found by maximizing the expected return, computed via the value function (the expectation of discounted future reward). Rather than building optimization tools from scratch, the lecture introduces an interactive Snake Apple game where you tune hyperparameters like the discount factor and reward structure to learn a winning policy.

## Key Takeaways
- A policy is a probabilistic model giving the probability of an action given state S; probability is used because observations of the environment are never perfect.
- The optimal policy is found by maximizing the expected return, evaluated through the value function — the expectation of reward discounted into the future given state S.
- Modern optimization for policies leans on machine-learning tooling (PyTorch, JAX, deep learning), but this lecture deliberately does not build those tools.
- Policy improvement is iterative: take a policy and try to produce a better one than before, repeating to drive toward the maximum (targeting the Q function specifically).
- Discounting the future reward too heavily is harmful — the agent chases the immediate apple reward and crashes without a long-term strategy, so it never wins.
- Reward structure matters: a winning move (fill the last square) is worth ~1000 points while a losing move (hitting a wall or itself) is -2, and there are efficient-move rewards to tune.
- Learning a winning policy can require hundreds, thousands, or even millions of games with the right hyperparameters — the same idea that powers superhuman chess and Go engines that have played trillions of games.

## Detailed Notes

### Framing the Policy Optimization Problem [00:07-01:24]
Having already built the RL infrastructure of rewards, actions, state spaces, and observations, the lecture arrives at the central question: how do I optimize for a policy? [00:09] Optimization itself is sophisticated, especially with modern tools like PyTorch and JAX and other machine-learning frameworks that offer a huge variety of optimization methods, including deep-learning approaches for deep optimal optimization policies [00:25]. The instructor deliberately will not cover those specific tools [00:39]. The real objective is to come up with a policy for an action given the state S, expressed as a probability — the probability of the action working out well [00:53]. A probabilistic model is used because the environment and observations are never perfect [01:06].

### From Policy to Value Function and Expected Return [01:18-01:47]
With the policy defined as the probability of the action given state S, the goal is to find the optimal policy [01:18]. This is typically done by looking at the value function — the expectation of the reward with discounting into the future, given the state S [01:22]. Once actions are underway, you compute the value of those actions, and the aim is to find a policy that maximizes this expected return [01:38].

### The Snake Apple Game [01:48-02:29]
Instead of building many optimization tools, the lecture gives access to a Snake Apple game (built by Vincent, cloneable from his repo) as a hands-on playground [01:48]. You start as a snake of length one, move around the board, and grow one length longer each time you eat an apple [02:09]. The goal to win is for the snake to fill the entire grid, and you can adjust the grid size and watch the snake move [02:18].

### Discounting the Future Reward [02:29-03:16]
A key decision is how to discount the future reward [02:33]. If you discount future reward heavily, you never win: the agent gets so much reward from just eating the apple that it eventually crashes into the side or itself and dies, lacking a strategy to position itself for long-term goals [02:37]. The game's purpose is to take a policy and try to get a better one — figuring out how to update your policy so it is better than the previous one — and to optimize it toward the maximum [03:02]. Concretely, this means going after the Q function and trying to make it as big as possible [03:20].

### Tuning Reward Structures and Hyperparameters [03:28-04:33]
The code exposes many adjustable elements: box size, number of trials, and key parameters, including reward structures [03:28]. The reward structures cover a losing move, an efficient move, and a winning move [03:43]. The winning move — eating the apple in the last square to win the game — is worth a thousand points, while a losing move (going into a wall or into yourself) is minus two [03:57]. You can experiment with these to see the impact, for example giving little reward for the winning move, and try to learn how to win by toggling these hyperparameters [03:51].

### Interactive vs. Automated Play [04:33-05:24]
The game can be run interactively — you can play it yourself by moving the snake around — or you can have the computer play it, where it starts with a simple policy and updates that policy to try to win [04:33]. You control how the rewards are set up, and you can run many trials in the background under different reward functions to see whether you can get into a position to win [04:56]. Winning is achievable, but it takes a while to get the hyperparameters right so the system learns to win every time and collect the maximum number of points [05:14].

### Scaling Up: From Snake to Chess and Go [05:25-06:34]
The Snake game is a nice starting point for anyone new to reinforcement learning because it is simple and intuitive, playable by hand or by computer across thousands or tens of thousands of games [05:25]. With the right parameters it can take hundreds, thousands, or millions of games, but the agent will learn the best policy and then win every single time [05:51]. This is exactly the approach behind superhuman engines for chess and Go: policy optimization over trillions of games has produced computer methods no human can beat [06:02]. The Snake version is an interpretable, laptop-friendly version of the same idea, and the instructor encourages playing with it [06:26].
