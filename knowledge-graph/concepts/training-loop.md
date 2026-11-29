---
aliases: ["PyTorch Training Loop", "Optimization Loop"]
tags: [pytorch, training]
type: concept
first_seen: cs4756/04
sources:
  - course: cs4756
    lecture: "04"
    timestamps: []
---
# Training Loop

The canonical PyTorch pattern for training a neural network: for each minibatch, (1) zero_grad() — clear accumulated gradients, (2) compute forward pass and loss, (3) loss.backward() — run backpropagation, (4) optimizer.step() — update parameters. Gradients accumulate by default in PyTorch; zero_grad() must be called before each backward pass to prevent incorrect gradient accumulation across batches.

## Key Points from Sources

- **cs4756 Lecture 04**

## Related Concepts

- [[Backpropagation]] (uses) — loss.backward() in the training loop triggers backpropagation through autograd
- [[Stochastic Gradient Descent]] (implements) — The training loop iterates over minibatches, implementing minibatch SGD
- [[PyTorch]] (part of) — The training loop is the core operational pattern of a PyTorch training script
