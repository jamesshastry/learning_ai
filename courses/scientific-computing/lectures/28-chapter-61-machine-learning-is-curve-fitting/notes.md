---
type: Lecture Notes
title: "Machine Learning as Curve Fitting"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "28"
video: https://youtube.com/watch?v=6aMn0Ve6B14
tags: [machine-learning, curve-fitting, supervised-learning, unsupervised-learning, loss-function, gradient-descent, train-test-split, model-parameters]
timestamp: 2026-07-05T00:00:00Z
---

# Machine Learning as Curve Fitting

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=6aMn0Ve6B14)

## TL;DR
This lecture frames machine learning as fundamentally a curve-fitting problem: you choose a model `f(θ)` that maps input data to output data, then use optimization to find the parameters `θ` that best fit. The "best" fit is defined by an objective (loss) function, and engineering that loss function is where much of the real magic of machine learning happens. The lecture also introduces the supervised vs. unsupervised paradigms and the critical practice of splitting data into training, cross-validation, and test sets.

## Key Takeaways
- Machine learning is presented as curve fitting: you supply a model, and the algorithm finds the parameters that make it fit the data well — combining the earlier ideas of curve fitting and optimization.
- The model `f(θ)` maps input data to output data (e.g., data to a best-fit line, dog/cat images to labels, weather history to tomorrow's forecast); the modeler picks `f` and `θ` are its parameters.
- For deep learning and neural networks, `θ` is very large and high-dimensional, but the goal is the same: find the `θ` that optimizes the fit.
- The objective (loss) function defines what "best fit" means; it can combine multiple terms (L0, L1, ...) weighted by a parameter λ, giving a flexible framework beyond plain root-mean-square error.
- Training minimizes the loss function by iteratively improving `θ`, generically through gradient-descent-type methods.
- Supervised and unsupervised learning are the two dominant paradigms: supervised uses labeled (expert-known) data and is easier and more successful; unsupervised receives unlabeled data and must discover patterns and labels itself.
- Data is split into three pieces — training, cross-validation (a withheld part of training), and a test set that is never used during training and only evaluates the final model.
- There is always a gap between the finite data `D` you have and the full space of all possible data `D'`; this gap matters greatly in practice.

## Detailed Notes

### Framing: Machine Learning is Curve Fitting [00:08-01:07]
The new chapter brings together two simple concepts already discussed — curve fitting and optimization — which together form the basis of machine learning [00:08]. The instructor endorses the philosophy "machine learning is curve fitting" [00:26], noting the introduction here is simple but will become far more sophisticated in later chapters [00:34]. The core view: you give the model the function you want to fit to the data, and the job is to find the parameters of that function so it does a proper job of fitting [00:47].

### The Input-Output Map and the Model f(θ) [01:07-03:06]
Curve fitting, or modeling broadly, means taking data in and mapping it to data out [01:10]. Examples of this general structure include fitting a best line to X data [01:22], classifying pictures of dogs vs. cats into labels [01:34], and forecasting tomorrow's weather from a temporal sequence of proxy variables like pressure, temperature, and wind velocity [01:43]. What the modeler gets to pick is `f(θ)`: `f` is the model being imposed and `θ` are its parameters [02:13]. The expert in the loop frames the problem and decides which model to fit [02:23]. For deep learning and neural networks, `θ` is quite large — a very high-dimensional space of network parameters — and the goal is to find the `θ` that optimizes the fit [02:46].

### From Line Fitting to Objective Functions [03:06-05:16]
A simple example: the model `ax + b` is a line fit to data, and least-squares fitting means finding the parameters `a` and `b` that do the best job of fitting [03:09]. This raises the question of what "best" means, motivating optimization [03:33]. In earlier curve fitting, an objective was usually assumed implicitly (root-mean-square error) [03:44], but more broadly an objective function drives the optimization: it depends on X, Y, and θ, and can contain many pieces (L0, L1, ...) with a λ that weights how important each aspect is [03:56]. This means the fit is not constrained to root-mean-square error alone — other characteristics can be expressed mathematically, giving a flexible framework [04:17]. Engineering this loss/objective function is an absolutely critical component of machine learning and deep learning; many of the best models are where "all the magic happens" in the loss function and architecture design [04:43].

### Training: Minimizing the Loss via Gradient Descent [05:16-06:25]
Once the loss function is set, you pick your model `f(θ)`, take data in, and produce an output `ỹ` [05:16]. Starting from random parameters `θ` gives some output, and the aim is to minimize the loss function [05:30]. For a root-mean-square-error loss, you compare the model's output against the true output and try to minimize the difference [05:36]. Minimization proceeds by improving the values of `θ`, generically through gradient-descent-type architectures (covered more in later chapters) [05:51]. The whole infrastructure is really about coming up with a curve — possibly very fancy, this `f(θ)` — and then optimizing to find the variables of that curve [06:07].

### Supervised vs. Unsupervised Learning [06:25-09:44]
Supervised and unsupervised are the two dominant paradigms (reinforcement learning comes later) [06:37]. Supervised learning is generally much easier and more successful: you have expert knowledge and can label the training data [06:48]. Unsupervised learning gives you data and asks you to find patterns and label it yourself [06:59]. Setup requires thinking about the data domain: data sets live in an n-dimensional space and are a subset of all possibilities — `D'` is all possible data while `D` is the finite data you have to build a model, and the gap between them is important in practice [07:07]. In unsupervised learning the inputs are examples `x_j` forming the input data matrix with M data points, each n-dimensional, and your job is to produce labels on the output [07:54]; for example, given unlabeled dog/cat pictures, the algorithm must determine how many labels exist — you may not even know whether there are dogs, cats, or kangaroos [08:19]. Supervised learning, by contrast, knows what it is trying to find: data comes with labels, so training uses expert knowledge and new data just needs labels produced [09:04]. Both are curve fits toward an input-output relationship [09:44].

### Train, Cross-Validate, and Test Sets [09:44-11:47]
When training, you must ask how you know you have done a good job [10:13]. From input-output pairs `(x_j, y_j)` [10:24], data is broken into three pieces: training data (which itself contains a withheld cross-validation portion) and a test set [10:37]. The test set cannot be used in training — it is only used after training, by randomly pulling out some data and checking how well the trained model does on data it never saw [10:57]. Many modern machine learning architectures perform this splitting and cross-validation automatically because it is so important [11:18]. Restated: you test your curve fit on new data that was not part of training to see how well it did [11:31].

### The Training Procedure Summarized [11:47-13:15]
The training procedure (or simply doing the curve fit) is: specify an objective function — which can be very sophisticated thanks to modern computing [11:47] — come up with a model relating input to output, then update the model's parameters by minimizing the loss (e.g., root-mean-square error, or a combination of terms) [12:03]. You compare the model's output to what it should be and figure out how to update the parameter values to minimize the loss, making the curve fit as good as possible [12:33]. This involves both curve fitting and optimization, to be walked through with simple examples [12:44]. The recurring thesis is that machine learning is curve fitting — the curves just become exceptionally complicated and highly parameterized, yet retain considerable structure and interpretability in neural network architectures [12:57].
