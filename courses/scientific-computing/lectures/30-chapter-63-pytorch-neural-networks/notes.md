---
type: Lecture Notes
title: "Neural Networks as Curve Fitting in PyTorch"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "30"
video: https://youtube.com/watch?v=FHEy_m0kqsI
tags: [pytorch, curve-fitting, neural-networks, extrapolation, interpolation, gradient-descent, hyperparameters, train-test-split]
timestamp: 2026-07-05T00:00:00Z
---

# Neural Networks as Curve Fitting in PyTorch

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=FHEy_m0kqsI)

## TL;DR
This lecture frames neural networks as nothing more than highly-parameterized curve fitting, walking through a PyTorch example that fits a noisy rising cosine. It contrasts a two-parameter line fit and a four-parameter cosine fit against a feed-forward neural network, showing how initialization and random weights push models into different local minima. The central lesson is that neural networks interpolate well but fundamentally cannot extrapolate, and that repeatedly retraining to score well on a test set is a form of cheating that misrepresents true model performance.

## Key Takeaways
- Neural networks and deep learning are "just essentially curve fitting" — a curve with many parameters, tuned by gradient descent to walk downhill toward the best fit to data.
- The toy problem is a noisy `cos(Bx) + Cx + d` (a rising oscillating function) sampled in ~0.01 steps to give roughly 5,000 data points, with training and test data drawn from different regions to probe interpolation vs. extrapolation.
- Traditional fits illustrate the tradeoff: a two-parameter line fit is minimally parameterized and robust but can't oscillate, while a four-parameter cosine fit is perfect only if you guess good initial values — bad guesses land in local minima (fits one, two, three) that look awful.
- Initialization matters enormously; because neural network weights are randomly assigned, rerunning the same model from scratch can give a completely different result since each run finds a different local minimum.
- A PyTorch model is built by `pip install torch`, `import torch`, converting scaled NumPy arrays into torch objects, and defining a custom feed-forward network class parameterized by input size, hidden size, output size, number of layers, and activation function (ReLU or ELU).
- Data scaling/normalization (e.g., min-max scalers built into the solvers) is one of the most important practical steps in neural network training.
- Training uses hyperparameters — learning rate, number of epochs (5,000), the Adam optimizer, and mean-squared-error loss — and hyperparameter tuning is described as one of the most difficult and painstaking parts of neural network work.
- Neural networks interpolate almost perfectly (test error near zero inside the trained region) but fail to extrapolate; across 1,000 trained models the extrapolation error distribution is wide, and the average model does far worse than the best.
- Cherry-picking the single model that happens to score best on the withheld test set is "cheating" — it overfits to that test set and misrepresents how the model truly performs.

## Detailed Notes

### Neural Networks as Curve Fitting and the Generalization Problem [00:08-02:44]
The lecture opens with the recurring thesis that neural networks / deep learning are "just essentially curve fitting," and sets up a simple example to show both the power and the problems of that view [00:08]. Key concerns are a training data set, a model architecture, and the network's interpolation vs. extrapolation capabilities — often discussed under the term generalization error, where "generalizes well" usually really means interpolation rather than extrapolation [00:40]. Extrapolation is one of the most important things science and engineering try to do to build new technologies, yet the lecture will show neural networks simply "can't really do" it [01:01]. The toy model is a chosen curve, `cos(Bx) + Cx + d` — an oscillating function rising linearly — with added noise [01:25]. Two cases are engineered: training data taken from the middle vs. from the edges, with training and test regions deliberately separated so the network is forced to interpolate in one setup and extrapolate in the other [01:38].

### Making the Data and Traditional Curve Fits [02:44-05:00]
Noise is added to the curve so the models can be stress-tested [02:57], and all code is available in the associated GitHub repo [03:06]. The data is generated in steps of about 0.01, giving roughly 5,000 data points, so training data numbers in the thousands [03:23]. Two traditional fits are contrasted. A line fit `ax + b` is "the same as a neural net in many ways except minimally parameterized" — only two parameters (a slope and an intercept) that `polyfit` obtains trivially [03:40]. Alternatively, one can fit the true form, a cosine `cos(Bx) + Cx + d`, using the `minimize` command — a nonlinear optimization (Nelder-Mead) that behaves much like gradient descent: you supply the form, guess parameters a, b, c, d, and let it fit [04:19]. These traditional methods are feasible on simple, plottable data but become hard in higher dimensions that can't be visualized [05:00].

### Initialization, Local Minima, and Robustness [05:00-08:10]
Results show the line fit does a reasonably nice job on and slightly outside the training data, though it obviously can't oscillate [05:33]. The cosine fit with well-guessed parameters sits right on top of the actual data — a near-perfect fit, precisely because it matches the generating function [05:57]. However, good initial guesses are essential: bad guesses produce "fits one, two, three" that fall into local minima and look awful, sometimes only marginally better than a line [06:29]. This highlights how robust (or not) the answer is depending on initialization [06:58]. The same point applies directly to neural networks: their weights are randomly assigned, so rerunning from scratch can give a completely different result because each run finds a different local minimum, and there are many local minima even in this simple landscape [07:34].

### Building the Neural Network in PyTorch [08:10-10:15]
Building the network starts with `pip install torch` and `import torch` — the lecture stresses how quickly torch (or JAX) can be installed and used, being open source with abundant example code, and that tools like ChatGPT or Claude can help build algorithms [08:10]. Training and test sets are constructed: training data is pulled from the middle (points 2,000 to 4,000), giving 2,000 training points, mapping x-coordinates to y-coordinates [08:52]. The data is scaled/normalized — min-max scalers are built into the solvers, and normalization is one of the most important practical steps [09:26]. The NumPy arrays are then converted into torch objects [09:53].

### Network Architecture and Hyperparameters [10:15-13:00]
A class called `customFN` (custom feed-forward neural network) is defined with a chosen number of layers of a chosen size, along with activation functions — either ReLU (rectified linear units) or ELU (exponential linear units), selectable via a flag [10:15]. The caller supplies input size, hidden size, output size, number of layers, and activation [11:00]. For this problem input size is 1 (x), output size is 1 (y), the hidden/layer size is 30 (too small and the network fits poorly), the number of layers is three, and the activation is ELU [11:26]. Training then sets hyperparameters: a learning rate (how fast gradient descent walks downhill), 5,000 epochs, the Adam optimizer ("gradient descent on steroids"), and mean-squared-error loss [12:00]. Hyperparameter tuning is flagged as one of the most difficult and painstaking parts of neural network training [12:36].

### The Training Loop and Extrapolation Failure [13:00-16:09]
The training loop runs over the epochs, feeds in the data, runs the model against the loss criterion, takes a step, and prints the epoch and error every 100 steps [13:00]. After 5,000 epochs the trained model is asked how well it interpolates or extrapolates [13:24]. In the case trained on the gray (outer) regions, the neural network produces a smooth blue line but never learns to oscillate: it fits the test region amazingly well (error near zero) but in regions with no data the error is large — no better than a line fit [13:56]. Training in a single region and walking outside it produces three different fits that "just don't know what to do" beyond the training data [14:44]. This is a canonical problem: training on one statistical distribution and testing on a different one is too hard for the network, so forced true extrapolation typically fails, and anyone claiming otherwise is probably interpolating [15:08]. Much of modern machine learning simply collects more data to turn every problem into an interpolation problem, because there is no real evidence neural networks can truly extrapolate unless explicitly biased [16:02].

### Error Distributions and Cheating on the Test Set [16:09-19:36]
Because three training runs already differ substantially, the lecture trains a thousand models and examines the distribution of extrapolation error [16:09]. Each network starts from random initial weights, so the errors form a histogram: some models reach very low error, but the average model's error is roughly double the best models', and some models are far worse [16:22]. This motivates a warning about "cheating": repeatedly retraining until you find the one model that scores great on the withheld test set, then declaring that your model, overtrains to that single test set and misrepresents the network's true average performance [16:54]. Properly, the test set should be genuinely withheld — you train, get one score, and that is your score [17:48]. The closing summary reiterates that neural networks are curve fits, but exceptional ones: highly parameterized (often with more parameters than data points), trained by gradient descent, and fundamentally the integration of basic optimization and basic curve fitting [18:36].
