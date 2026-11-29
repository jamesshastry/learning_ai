---
aliases: ["Decision Transformer", "DT"]
tags: [robot-learning, RL, transformer, offline-RL, sequence-modeling]
type: concept
first_seen: cs4756/25
sources:
  - course: cs4756
    lecture: "25"
    timestamps: []
---
# decision_transformer

An offline RL method (Chen and Lu et al., NeurIPS 2021) that recasts reinforcement learning as sequence modeling. Input sequence interleaves return-to-go R_hat_t, state s_t, and action a_t tokens with modality- specific linear embeddings and episodic positional encoding. A causal GPT-style transformer predicts actions autoregressively. At inference, the desired return-to-go conditions the quality of behavior.


## Key Points from Sources

- **cs4756 Lecture 25**

## Related Concepts

- [[Transformer Policy]] (is a)
- [[masking]] (uses)
- [[autoregressive_generation]] (uses)
- [[Positional Encoding]] (uses)
- [[chen2021]] (reference)
