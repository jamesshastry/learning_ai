---
type: Lecture Notes
title: "Markov Decision Processes for Reinforcement Learning"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "99"
video: https://youtube.com/watch?v=JrQbgFEKSpA
tags: [markov-decision-process, reinforcement-learning, transition-matrix, value-function, bellman-equation, discount-factor, policy]
timestamp: 2026-07-05T00:00:00Z
---

# Markov Decision Processes for Reinforcement Learning

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=JrQbgFEKSpA)

## TL;DR
A Markov decision process (MDP) is the simplest, near-analytically-solvable model for reinforcement learning, built from a state space, a probability transition matrix, a reward structure, and a discount factor. By defining the value function recursively — the reward now plus the discounted value of future states — the whole problem collapses into a linear algebra relationship whose closed-form solution is `V = (I - γP)⁻¹ R`. The catch is that real systems have enormous state spaces, so computing the required matrix inverse (order n³) is usually computationally intractable, but for small games the MDP is an efficient way to derive a value function and policy.

## Key Takeaways
- A Markov model measures the transition probability of moving from a current state S to a next state S′; the Markov property means this depends only on the present state, though it can also be written over the full time history S1, S2, …, S_T.
- These transition probabilities are collected into an N×N probability transition matrix P, a "road map" of how likely you are to move from any one state to any other.
- Reinforcement learning is expensive because you must watch an agent interact with an environment for a long time to estimate these probabilities, and the state space (e.g., a self-driving car) can be massive.
- A discount factor gamma (γ < 1) shrinks future rewards toward zero, giving a finite reward horizon; γ near zero looks only a few steps ahead, γ near one looks far into the future, and it is a hyperparameter that must be tuned.
- The value function is the expectation of future discounted rewards given the current state, and it satisfies a recursion: value now = reward now + γ × (value one step into the future).
- Writing the recursion in matrix form, `V = R + γP V`, rearranges to the closed-form analytic solution `V = (I − γP)⁻¹ R`.
- Adding actions turns the model into a full MDP: a policy gives the probability of an action given the state, and the action-dependent transition matrix P(A) weights transitions by that policy, enriching the value function.
- The whole scheme reduces to linear algebra with an analytic solution, but inverting a huge matrix costs order n³, making large state spaces intractable while small games remain efficient.

## Detailed Notes

### The Markov Model and Transition Probability [00:08-01:53]
The lecture introduces a Markov decision process as roughly the simplest model for representing the reinforcement learning procedure in an analytically closed form [00:15]. A Markov model measures a transition probability: the probability that the state at time t+1 is S′ given that the current state is S — the probability of making the transition from S to S′ [00:41]. More broadly, one can ask for the probability of being in S′ given the entire time history where the system was first in S1, S2, all the way to S_T [01:11]. Markov models are widely used in statistics for modeling and are a powerful tool, and here they are embedded into a reinforcement learning framework [01:38].

### The Probability Transition Matrix [01:53-03:32]
From the transition probabilities one constructs a probability transition matrix P [01:53]. For a system with N states, this matrix tells you the probability of transitioning from, say, state one to state three, or state two to state ten — essentially a road map of how you might be in one state and move to another, with some transitions high-probability and some low [02:00]. These probabilities can be mapped out through gameplay or, for a robot, learned over time [02:33]. Reinforcement learning is typically very expensive because obtaining these probabilities requires watching an agent interact with an environment for a long time, and N can be extremely large [02:39]. For a self-driving car the state space is massive, so the transition matrix is huge and computing it is often computationally intractable — but the theory still shows how it could be done [03:08].

### Rewards and the Discount Factor [03:32-05:06]
The framework is built from four ingredients: the state space, the probability transition matrix, a reward structure, and a discount of the future [03:35]. The core quantity is the expectation of the reward at the next time step given the current step, extended to future rewards discounted by gamma [03:50]. As actions are taken into infinity, if gamma is less than one the reward eventually goes to zero, giving a finite horizon for collecting rewards [04:05]. Changing gamma changes the horizon: gamma close to zero looks only a couple of steps ahead, while gamma close to one collects rewards many steps into the future [04:23]. Gamma is a hyperparameter that must be tuned in practice, and the next lecture demonstrates a simple but powerful reinforcement learning game for exploring the impact of changing the discount [04:38].

### The Value Function and Bellman Recursion [05:06-07:01]
The value function is the expectation of the future rewards given the system is in the current state S [05:06]. Writing out the future reward explicitly with the discount sets up a recursion relationship: the value function equals the expectation of the reward one step into the future plus a discounted value function one step into the future [05:37]. This iteration scheme relates the value function to the probability transition matrix — the value function is the reward for the state plus gamma times the probability of transitioning into different states [05:56]. Once you transition to a state, the value of each state is different, so the term P_SS′ (the probability of transition from S to S′) generically captures both the current-state value and what happens when the system transitions to S′, evaluated via the Markov model [06:21].

### Closed-Form Linear Algebra Solution [07:01-08:45]
This recursion sets up a linear algebra relationship [07:01]. Forming a value vector — the value function of the different states — gives `V = R + γP V`, the matrix form of the earlier scalar relationship [07:08]. Bringing the P V term to the other side lets you solve for V as `(I − γP)⁻¹ R`, an analytic closed-form solution for the value function given the system's transition dynamics [07:32]. So if you can write down all the states and quantify the transitions between them, you can compute the reward/value function explicitly [08:05]. The only problem is that the state space is typically so large that this is impractical: inverting a massive matrix goes like order n³, which is infeasible for large state spaces [08:22].

### Adding Actions: The Full MDP and Policy [08:45-11:23]
The remaining step is to include the action itself, which plays a role within the policy [08:45]. The policy is not only about the reward given the state but also given the action: one wants the probability of an action A given the state of the system, finding a good policy that depends on the state [09:04]. This gives an action-dependent transition matrix P(A), explicitly building the Markov model as a function of the action from S to S′, with the policy of the action given the state multiplying the probability of transition from S to S′ [09:34]. This creates a richer value function because the transition probabilities now depend on the actions, yielding the value or Q function as the expectation given the action [10:04]. The Markov model assumes you can write down all the discrete states (possibly very large) and compute the transition probabilities between them; if you can, the whole thing reduces to linear algebra with an analytic solution [10:33]. For very large systems the MDP becomes computationally intractable, but for small games it is a fairly efficient strategy for developing a value function and a policy [11:02].
