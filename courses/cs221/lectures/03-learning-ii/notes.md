---
type: Lecture Notes
title: "Learning II"
course: CS221 Artificial Intelligence
university: Stanford
lecture_id: "03"
video: https://youtube.com/watch?v=Mbe5ICIUw5Q
slide_url: https://stanford-cs221.github.io/autumn2025-lectures/?trace=linear_classification
tags: [linear-classification, logistic-regression, loss-functions, zero-one-loss, softmax, cross-entropy, maximum-likelihood, tokenization, bag-of-words]
timestamp: 2025-09-29T00:00:00Z
---

# Learning II

**Course:** CS221 Artificial Intelligence: Principles and Techniques (Autumn 2025)
**Video:** [YouTube](https://youtube.com/watch?v=Mbe5ICIUw5Q)
**Lecture material:** [Executable lecture: linear classification](https://stanford-cs221.github.io/autumn2025-lectures/?trace=linear_classification)

## TL;DR
This lecture repeats the three-question recipe from linear regression (hypothesis class, loss function, optimization algorithm) for classification. A linear classifier computes a logit $w\cdot x+b$ and predicts its sign. The loss we actually care about, the zero-one loss (error rate), has zero gradient almost everywhere, so gradient descent cannot optimize it. The fix is a conceptual leap: let the classifier output a probability distribution over labels via the logistic function, then apply the maximum likelihood principle. Minimizing $-\log p(y\mid x)$ gives the logistic loss, which is smooth and optimizable. The lecture then generalizes to $K$ classes with one logit per class, softmax and cross-entropy. It ends by showing how text becomes a tensor through tokenization, one-hot vectors and a bag-of-words average.

## Key Takeaways
- **Same recipe, new details.** Classification changes the output space (one of $K$ discrete labels) and the hypothesis class (thresholded linear functions). The three questions (what predictors, how good, how to optimize) stay the same.
- **Logit and margin separate prediction from correctness.** The logit's sign is the prediction and its magnitude is confidence. Multiplying by the target $y\in\{-1,+1\}$ gives the margin, whose sign says whether we are right. The margin is the classification analog of the regression residual.
- **The zero-one loss cannot be optimized by gradient descent.** It is flat except at margin 0, so the gradient is 0 and parameters never move. Gradients are local, and no small change to the parameters flips a prediction.
- **Output probabilities, not labels.** Thresholding is a discrete operation that discards the margin. Passing the logit through the logistic function yields $p(y=1\mid x)$, a continuous quantity that gradient descent can improve even on examples that are already correct.
- **Logistic loss is maximum likelihood.** $\text{loss}=-\log \sigma(y\,(w\cdot x+b))$ is the negative log probability of the target. Taking logs turns products into sums and avoids numerical underflow.
- **Softmax and cross-entropy extend this to $K$ classes.** One logit per class, exponentiate and normalize, then take the negative log probability of the target class (cross-entropy with a one-hot target). For $K=2$ this recovers the logistic loss.
- **Text must become tensors.** Tokenize into integer indices, treat each as a one-hot vector, and optionally average into a fixed-size bag-of-words vector. The cost is losing word order.

## Detailed Notes

### Prediction Task and a Hand-Written Predictor [00:00–05:36]
- Last unit, regression: input to a real-number output, with linear functions as the hypothesis class. This unit, classification: input to a discrete label (a class), one of $K$ choices, where $K$ might be 2, 5 or 1000. The hypothesis class is "almost linear" because something must be done at the end (thresholding).
- Example tasks: image classification (the input is a width x height x 3 RGB tensor) and sentiment classification (the input is a string, which is not yet a tensor).
- Output conventions: binary classification uses $y\in\{-1,+1\}$ (the instructor notes that $\{0,1\}$ is also seen but is not used here). Multiclass uses $\{0,\dots,K-1\}$ in code and $1..K$ in math.
- A predictor is a function from input to predicted output. The worked example computes $\text{logit}=x_0-x_1-1$ and predicts $+1$ if the logit is above 0, else $-1$.
  - $x_a=(1,2)$ gives logit $-2$, so it predicts $-1$. $x_b=(2,0)$ gives logit $1$, so it predicts $+1$.
- The **decision boundary** is the set of points with logit exactly 0 (a toss-up). It separates the negative side from the positive side. Ties are broken arbitrarily (logit 0 maps to $-1$ here).

### The Machine Learning Problem [05:36–08:30]
- Training data is a set of (input $x$, target $y$) examples. Here: $(1,2)\to-1$, $(2,0)\to+1$, $(0,0)\to-1$. This is a toy set, and real problems use far more points.
- A learning algorithm maps training data to a predictor, which for classification is equivalent to a decision boundary cutting the space into plus and minus regions.
- Three questions: (1) which predictors are possible (hypothesis class), (2) how good is a predictor (loss function), (3) how to find the best one (optimization algorithm).

### Hypothesis Class: Linear Classifiers [08:48–12:55]
- Parameters are a weight vector $w$ and a scalar bias $b$. The binary classifier computes $\text{logit}=w^\top x+b$ and predicts $\text{sign}(\text{logit})$.
- Example: $w=(1,-1)$, $b=-1$, $x=(1,1)$ gives logit $0-1=-1$ and prediction $-1$. Changing only the bias to $+1$ shifts the decision boundary up and the same point is now classified $+1$.
- The hypothesis class is every predictor reachable by choosing $(w,b)$, which means all straight-line cuts of the input space. No curves are allowed.
- Why use something so restrictive? Real tasks are rarely linear, and linearity is "fragile and special". But linear classifiers are simple, have few parameters (less overfitting) and are convex. In high dimensions (for example 10,000) they are surprisingly expressive. Going beyond them is the subject of neural nets.

### Zero-One Loss and the Margin [12:56–25:57]
- A loss function takes a predictor (parameters) and a training set and returns a number measuring fit. The design starts with one example and then averages.
- Squared loss for regression: residual = prediction minus target, loss = residual$^2$. Using it for classification "type checks" and is zero when you are exactly right. But with labels $\pm1$ the residual can only be 0 or $\pm2$. It also penalizes a logit of 8 when the target is 1, even though that is a confident, correct prediction. The instructor calls it "okay... just a little bit off".
- **Zero-one loss**: $\ell_{0\text{-}1}=\mathbb{1}[\hat y\neq y]$, which is 0 if correct and 1 if wrong. Examples: $((2,0),+1)$ gives loss 0 and $((0,-2),-1)$ gives loss 1 under $w=(1,-1)$, $b=-1$.
- Loss functions are custom: you can define one to capture what you care about. Squared, logistic and zero-one are just standard choices.
- **Margin** $m = y\,(w\cdot x+b)$ = logit x target. $m>0$ means the sign of the logit matches the target (correct) and $m\le0$ means wrong. Then $\ell_{0\text{-}1}=\mathbb{1}[m\le 0]$. A plot of loss versus margin is a step function, playing the role that loss versus residual plays in regression.
- **Training loss** is the average of per-example losses. For zero-one loss this is exactly the error rate, the fraction misclassified. Summary: logit (raw score, sign is prediction, magnitude is confidence), margin (sign is correctness, magnitude is how correct), zero-one loss, train loss.

### Why Gradient Descent Fails on Zero-One Loss [26:06–29:34]
- Plan: do gradient descent on the training loss, as in linear regression. Per-example gradient of the zero-one loss: zero everywhere except at margin 0, where it is undefined.
- Running gradient descent therefore computes a zero gradient, steps by zero and never moves. The instructor calls it "a completely ineffective way to optimize".
- Intuition: the loss is binary and the gradient is a local notion. If an example is wrong, small parameter changes cannot make it right, so "local notions just don't work".
- There are infinitely many ways to fix this. The one taken changes the loss. We want a loss that captures what we care about (zero-one) and is also amenable to optimization, and these two goals can conflict.
- Diagnosis: the margin got "swallowed up" because the classifier outputs a single thresholded label. Regression was nice because small changes in inputs or weights produced small output changes. The conceptual leap is for the classifier to output a probability distribution over labels, which is a continuous object.

### The Logistic (Sigmoid) Function [29:37–38:15]
- A logit lies in $(-\infty,\infty)$ and must become a probability in $(0,1)$. The standard choice is $\sigma(z)=\frac{1}{1+e^{-z}}$.
- Values: $\sigma(0)=0.5$, $\sigma(1)\approx0.73$, $\sigma(8)\approx0.999$, $\sigma(-1)\approx0.27$, $\sigma(-8)\approx0$. The exponential means logits need not be large to saturate.
- Log-odds interpretation: for $p=0.2$, odds $=p/(1-p)=0.25$ and $\log(\text{odds})$ is the logit. So $\sigma$ is the inverse of the probability-to-log-odds map.
- Properties: $\sigma(z)\to0$ as $z\to-\infty$, $\to1$ as $z\to\infty$, and $\sigma(-z)=1-\sigma(z)$.
- Derivative: $\sigma'(z)=\sigma(z)\,(1-\sigma(z))$, which peaks at 0.25 at $z=0$ and vanishes for large $|z|$. The instructor flags that vanishing gradients are a worry for gradient descent and neural nets.
- The logistic function dates to the 19th century and was first used in statistics for logistic regression (the 1940s). The method in this lecture is identical to logistic regression.

### Logistic Loss and Maximum Likelihood [38:15–46:07]
- Interpret $\sigma(\text{logit})$ as $p(y=+1\mid x)$ and $\sigma(-\text{logit})$ as $p(y=-1\mid x)$. These sum to 1. In the example they are 0.95 and 0.05.
- $\sigma(\text{margin}) = p(y=\text{target}\mid x)$, the probability put on the correct label. This is fine-grained: 0.95 is good, but we might want 0.97, and the gradient shows which direction to move even for an already correctly classified example.
- **Maximum likelihood principle**: maximize the probability of the training targets under the probabilistic model. Over several examples, probabilities multiply, which is equivalent to summing log probabilities. To turn this into a loss, flip the sign:
$$\ell_{\text{logistic}}(x,y;w,b) = -\log \sigma\big(y\,(w\cdot x+b)\big).$$
- Plot versus margin: a smooth curve that decays toward 0 as the margin grows but is never exactly zero. A very wrong example rolls "like a ball" toward larger margin, and even at margin 3 the gradient is nonzero, so the loss is "a little bit of an overachiever".
- Training loss is again the average, and is continuous and differentiable.
- Q&A (why the log?): losses are conventionally averages over examples, so we average log probabilities. Raw probabilities such as $10^{-200}$ also underflow, while logs leave far more room.

### Optimizing the Logistic Loss [46:09–53:23]
- The instructor derives the gradient by hand even though autodiff could do it, because it shows the computation is doable at this scale and gives insight. With $m=y(w\cdot x+b)$:
$$\frac{\partial \ell}{\partial m}=-\sigma(-m),\qquad \nabla_w \ell = -\sigma(-m)\,y\,x,\qquad \nabla_b\ell = -\sigma(-m)\,y.$$
  The derivation uses the chain rule, $\frac{d}{dz}\log\sigma=\frac{\sigma'}{\sigma}=1-\sigma(z)=\sigma(-z)$, and is left as a homework exercise.
- The gradient of the training loss is the average of per-example gradients, and it has the same shape as the parameters (weight and bias).
- Gradient descent run: initialize $w=0$, $b=0$ (fine for linear classifiers, but not for neural nets), learning rate 1 (fine here, too high for practical problems), 20 steps. The learning curve (loss versus step) decreases, and would keep falling if run longer.
- The final boundary classifies all three examples correctly. It does not hug the points. It pushes away from them because a larger margin gives higher probability.
- Q&A: the boundary is the picture of the parameters, where the logit is exactly 0. In 2D there are 3 parameters ($w\in\mathbb{R}^2$ plus the bias). In 10 dimensions there would be 11, and the math and code are unchanged.

### Multiclass Classification: Softmax and Cross-Entropy [53:30–1:05:46]
- Binary case recap: one logit, the sign gives the class, and $p(+)=\sigma(\text{logit})$ with $p(-)=1-p(+)$.
- Multiclass ($y\in\{0,\dots,K-1\}$): a weight vector and bias per class, $\text{logits}=Wx+b$. Example with 3 classes and $x=(2,0)$ gives logits $(3,3,0)$.
- Applying the logistic function to each logit does not work, because probabilities must sum to 1 and be coordinated.
- **Softmax**: $\text{softmax}(z)_k=\frac{e^{z_k}}{\sum_j e^{z_j}}$. Exponentiate (the easiest way to make values nonnegative) and normalize (the easiest way to make them sum to 1), which the instructor calls "the lazy way to make a distribution". Higher logits mean higher probability, nonlinearly.
- Shift invariance: adding a constant to all logits leaves the probabilities unchanged (for example, adding 2). This allows a numerical-stability trick: shift logits into a safe range before exponentiating to avoid overflow or underflow.
- **Cross-entropy** (from information theory) measures the discrepancy between a target distribution $q$ and a predicted distribution $p$: $H(q,p)=-\sum_k q_k\log p_k$. Example: target $(0.5,0.2,0.3)$ against predicted $(0.1,0.5,0.4)$. It penalizes outcomes where the target puts high mass but the prediction puts low mass. It is minimized when $p=q$, at the value of the entropy of the target. KL divergence is cross-entropy minus entropy (not needed here).
- Special case with a one-hot target: the sum collapses to $-\log p_{\text{target class}}$. This is the same as the binary logistic loss and still maximum likelihood. A non-one-hot target (a ground-truth distribution) is handled naturally by the general form.
- Cross-entropy loss: compute the logits, apply softmax, and take $-\log p[y]$. Optimize with gradient descent (not worked through).

### Representing Text as Tensors [1:05:50–1:12:06]
- Problem: classification inputs may be strings, but learning operates on tensors. Two steps: tokenization (string to integer sequence) and one-hot vectors (integer to vector).
- Simple tokenizer: split on spaces and use a vocabulary that assigns a new index to each unseen word. "the cat in the hat" maps "the" to the same index both times. Splitting on spaces has problems: punctuation sticks to words, splitting out punctuation breaks numbers like 3.4, hyphenated words are long, and German has very long tokens.
- Modern language models use automatic subword tokenizers. Byte-pair encoding (BPE) was popularized by GPT-2, and libraries encode a string to integers directly (out of scope for the class).
- One-hot: index $i$ becomes a vector with a 1 at position $i$. A string becomes a matrix (sequence length x vocab size), one row per token. In practice, store the indices and index into the weights ($w[\text{indices}]$) instead of the matrix product (matrix @ w), which gives the same result and saves memory.
- **Bag of words**: average the one-hot rows into one vocabulary-sized vector. Pro: fixed dimension regardless of text length, so the parameter count is fixed. Con: no word order ("dog bites man" equals "man bites dog"). The instructor says transformers later get around this, and the assignment uses bag of words.
- Summary: tokenization plus one-hot turns strings into tensors. Think in one-hot vectors mathematically, and use indices in code.

## Notable Quotes
- "Local notions just don't work." [28:52]
- "Instead of a classifier outputting a single label, I'm gonna have a classifier output a distribution over labels." [31:23]
- "Maximize likelihood if you're an optimist, minimize loss if you're a pessimist. They're two sides of the same coin." [42:20]
- "The logistic loss is a little bit of an overachiever. Even if you've gotten the example correct, you can always improve the probability." [44:07]
- "In general, if you're designing a loss function, the first thing you check is that if the thing you want is true, then your loss should be as low as possible." [1:02:01]

## Concepts Introduced
- [[Linear Classifier]] — predict the sign of $w\cdot x+b$; the hypothesis class of straight-line decision boundaries
- [[Decision Boundary]] — the set of inputs where the logit is exactly 0
- [[Logit]] — raw linear score; sign is the prediction, magnitude is confidence
- [[Margin]] — logit times target; positive means correct
- [[Zero-One Loss]] — 1 if misclassified else 0; its average is the error rate, but its gradient is zero almost everywhere
- [[Sigmoid]] — $\sigma(z)=1/(1+e^{-z})$, mapping logits to probabilities
- [[Logistic Loss]] — $-\log\sigma(\text{margin})$, a smooth, optimizable surrogate for the zero-one loss
- [[Logistic Regression]] — the statistics name for this probabilistic linear classifier
- [[Maximum Likelihood Estimation]] — maximize the probability of the training targets, or equivalently minimize the negative log probability
- [[Softmax]] — exponentiate and normalize a vector of logits into a distribution
- [[Cross-Entropy Loss]] — negative log probability of the target class, the multiclass generalization of the logistic loss
- [[One-Hot Encoding]] — an integer index as a vector with a single 1
- [[Tokenization]] — converting a string to integer token indices via a vocabulary
- [[Bag-of-Words]] — averaging token one-hot vectors into a fixed-size, order-free representation
- [[Hypothesis Class]] — the set of predictors reachable by choosing parameters
- [[Gradient Descent]] — used on the logistic loss after failing on the zero-one loss

## Connections to Other Lectures
- **CS221 02 (Learning I):** supplies linear regression, squared loss, gradients and gradient descent. This lecture reuses the hypothesis class, loss and optimization recipe and the residual-to-margin analogy.
- **CS221 04 (Learning III):** neural nets generalize beyond linear classifiers. Initialization to zero will not work there, and the vanishing-derivative worry about the logistic function returns.
- **CS221 08-09 (Reinforcement Learning, Policy Gradient):** cross-entropy and negative log probability reappear in policy gradients.
- **CS221 14 (Bayesian Networks and Learning):** maximum likelihood returns as parameter estimation.
- **CS221 17 (Language Models):** builds on tokenization, one-hot vectors, softmax and next-token cross-entropy.
- **cs224r:** the log-probability gradient behind policy gradients and behavior cloning is the same softmax cross-entropy machinery.
- **cme295 and cs336:** transformers and language models use tokenizers (BPE), softmax outputs and cross-entropy training, and address the word-order limitation of bag of words.

## Open Questions
- The instructor says infinitely many fixes exist for the zero-gradient problem. How do other surrogates (such as hinge loss) compare with the logistic loss?
- Since $\sigma'$ vanishes for large $|z|$, when do very large logits actually hurt training?
- How do the optimization and generalization behavior change when the data are not linearly separable?
- How can tokenization or other representations keep word order while staying fixed-dimensional (the transformer answer is deferred)?
