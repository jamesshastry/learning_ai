---
aliases: ["action-effect model", "learned dynamics model", "world model", "dynamics model", "world models", "simulator of experience", "high-throughput reactive world model", "action-conditioned world model", "generative world model", "Omni Dreams", "interactive world model", "WWM", "Dynamics Learning", "Reactive World Model", "Waymo World Model"]
tags: [world-models, planning, agents, reinforcement-learning, model-based, algorithm, dynamics, foundation-models, multimodal, model-based-rl, simulation, closed-loop-training, embodied-ai, prediction, generative-simulation, video-generation, generative-video, lidar, evaluation]
type: concept
first_seen: cmu-agents-f26/21
sources:
  - course: cmu-agents-f26
    lecture: "21"
    timestamps: ["35:45", "39:15", "42:57"]
  - course: cs221
    lecture: "08"
    timestamps: ["01:02:40", "01:03:11"]
  - course: cs4756
    lecture: "01"
    timestamps: []
  - course: scientific-computing
    lecture: "116"
    timestamps: ["03:02", "03:09"]
  - course: agentic-ai-summit-2026
    lecture: "24"
    timestamps: ["02:07", "09:11"]
  - course: agentic-ai-summit-2026
    lecture: "25"
    timestamps: ["01:38", "02:07", "06:27"]
  - course: agentic-ai-summit-2026
    lecture: "26"
    timestamps: ["00:40", "01:58"]
  - course: agentic-ai-summit-2026
    lecture: "59"
    timestamps: ["07:16", "08:40"]
  - course: agentic-ai-summit-2026
    lecture: "78"
    timestamps: ["07:48", "08:22"]
---
# World Model

Learning a predictive model of how the environment transitions in response to robot actions: T_theta(s'|s,a). The learned dynamics model can then be used for planning (e.g., MPC), data augmentation, or policy optimization. Particularly valuable in robotics where physical dynamics are complex and hard to model analytically (contact, friction, deformable materials). Also called a "world model" in the model-based RL literature (e.g., Ha & Schmidhuber's World Models: VAE + MDN-RNN).

## Key Points from Sources

- **cmu-agents-f26 Lecture 21**
- **cs221 Lecture 08**
- **cs4756 Lecture 01**
- **scientific-computing Lecture 116**
- **agentic-ai-summit-2026 Lecture 24**
- **agentic-ai-summit-2026 Lecture 25**
- **agentic-ai-summit-2026 Lecture 26**
- **agentic-ai-summit-2026 Lecture 59**
- **agentic-ai-summit-2026 Lecture 78**

## Related Concepts

- [[Environment-Grounded Search]] (enables) — Predicted states let the agent search before it changes the real environment.
- [[Model-Based Reinforcement Learning]] (related to) — Modern take on model-based RL
- [[Model Predictive Control]] (enables) — A learned dynamics model is the core component that MPC plans over
- [[Complex Dynamics]] (related to) — Dynamics learning is a key approach to the complex dynamics challenge in dexterity
- [[Reinforcement Learning]] (related to) — Model-based RL uses learned dynamics models to reduce sample complexity
- [[Foundation Model]] (extends) — Generalizes single-domain foundation models to all data streams at once.
- [[Next-Frame Prediction]] (enabled by) — Runway bootstraps its world models by training on pixel frame prediction at scale.
- [[Learned Simulator]] (instance of) — A video world model is a learned rather than hand-authored simulator.
- [[AV 3.0 Closed-Loop Scaling]] (component of) — Throughput of the world model is called the decisive factor for the paradigm.
- [[Neural Simulator]] (enables) — An action-conditioned world model can be run as an RL environment.
- [[Counterfactual Physics Fidelity]] (benchmark for) — The panel's proposed test of whether a world model really models physics.
- [[Closed-Loop Simulation]] (enables) — supplies the generated environment the policy is rolled out in
- [[Gaussian Splatting Reconstruction]] (contrasts with) — hallucinates unseen scenarios instead of being bounded by a recording
- [[Counterfactual Scene Generation]] (component of) — controllability over actions and scene attributes is a required ingredient of the world model
- [[Compounding Error]] (enabled by) — built specifically to escape single-step optimization failures
