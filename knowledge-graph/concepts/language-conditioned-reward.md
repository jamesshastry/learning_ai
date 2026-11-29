---
aliases: ["CLIP reward", "VLM reward", "MineCLIP"]
tags: [reward-learning, language, clip, vlm, multimodal]
type: concept
first_seen: cs4756/13
sources:
  - course: cs4756
    lecture: "13"
    timestamps: []
---
# Language-Conditioned Reward

A reward function defined as the dot product between visual and text feature embeddings: R = phi_V(image)^T phi_G(text). Used in MINEDOJO/ MineCLIP (Fan et al., NeurIPS 2022): a CLIP-style model fine-tuned on Minecraft gameplay with subtitles achieves 0.95 correlation with human reward judgments. Enables open-vocabulary reward specification.

## Key Points from Sources

- **cs4756 Lecture 13**

## Related Concepts

- [[Supervised Reward Learning]] (related to) — VLM reward is a form of learned reward using multimodal pretraining
- [[Keypoint-Based Reward]] (related to) — Both replace manually designed rewards with learned representations
- [[Inverse Reinforcement Learning]] (contrasts with) — Language reward uses pretrained VLM rather than expert demonstrations
