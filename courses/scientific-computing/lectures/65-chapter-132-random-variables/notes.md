---
type: Lecture Notes
title: "Random Variables and Probability Distributions"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "65"
video: https://youtube.com/watch?v=JZWN8BcoWtI
tags: [random-variables, probability-distributions, cumulative-distribution, probability-density, expectation, variance, gaussian, covariance]
timestamp: 2026-07-05T00:00:00Z
---

# Random Variables and Probability Distributions

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=JZWN8BcoWtI)

## TL;DR
This lecture introduces random variables in both discrete and continuous settings, using the sum of two dice and coin flips as motivating examples. It defines the cumulative distribution function, the probability mass/density function, and shows that all probability calculations reduce to summing (discrete) or integrating (continuous) over the sample space. It then surveys the common distributions used across science and engineering — Bernoulli, binomial, Poisson, uniform, exponential, and normal (Gaussian) — and closes with expectation values, moments, variance, and the multi-dimensional concepts of independence and covariance.

## Key Takeaways
- A random variable (like X = sum of two dice) maps outcomes in a sample space to numbers; for fair dice X ranges from 2 to 12 with X=7 the most probable (6/36) and the total probability over the whole sample space equals one.
- The cumulative distribution function F(b) = P(X ≤ b) is non-decreasing, goes to 0 as b → −∞ and to 1 as b → +∞, and lets you compute interval probabilities via P(a ≤ X ≤ b) = F(b) − F(a).
- For discrete variables the probability mass function assigns nonzero probability only at the discrete points x_n; for continuous variables the probability density f(x) integrates to one and the probability of any exact single point is zero.
- The cumulative distribution is the integral (or, in the discrete case, the sum) of the probability density, and a specific value's probability is recovered by integrating over a small ε-wide window (a sifting-function idea).
- Common discrete distributions include the Bernoulli (single success/failure), the binomial (success/failure over n trials), and the Poisson (λ e^(−λ) λ^n / n!, used for random wait-time processes).
- Common continuous distributions include the uniform (flat over [α, β]), the exponential (λ e^(−λx), a continuous generalization of the Poisson, used for decay processes), and the normal/Gaussian, which is the default assumption in science and engineering when little else is known.
- The expectation value is the "center of mass"/mean of a distribution; higher moments (E[X^n]) give the mean, variance, skewness, and kurtosis, and for a Gaussian only the mean and variance are nonzero.
- In multiple dimensions, independence means the joint distribution factors into a product of marginals, and covariance quantifies how statistically dependent two variables are (0 = independent, closer to 1 = strongly dependent).

## Detailed Notes

### Discrete Random Variables: The Sum of Two Dice [00:08-02:28]
Random variables are what we typically work with, defined in both discrete and continuous contexts [00:08]. Starting in the discrete realm, the lecture builds a probability space around a random variable X equal to the sum of a pair of dice [00:33]. P(X=2) requires rolling two ones, each with probability 1/6, giving 1/36 [00:48]. P(X=3) has two possible dice combinations, giving 2/36, and so on [01:01]. The most probable event is X=7, achievable six different ways, for a 6/36 chance [01:11]. The random variable ranges anywhere from 2 to 12 — the sample space of outcomes [01:27]. Assuming fair dice, this yields the distribution over the sum [01:40]. Because these are independent events, the probability of the union of X taking any value from 2 to 12 covers the entire sample space and therefore equals one [01:58].

### Coin Flips and the Cumulative Distribution [02:28-05:37]
Coin flips are another discrete example: a toss has probability P for heads and 1−P for tails (an unfair coin unless P = 1/2) [02:28]. Defining events by the number of tosses n, a single head has probability p, tails-then-heads has probability (1−p)·p, and having n−1 tails followed by heads gives the corresponding product [03:49]. This motivates the cumulative distribution F(b) = P(X ≤ b) [04:11]. The cumulative distribution is non-decreasing — adding more events only increases its value [04:45]. As b → +∞ it reaches its maximum value of one (the probability of something happening inside the sample space), and as b → −∞ it goes to zero (nothing counted) [04:52]. Thus F takes values from 0 to 1 and only rises as b increases [05:27]. The probability of X between a and b is F(b) − F(a), computed by taking the limits of the integral [05:37].

### Probability Mass and Density Functions [05:46-08:44]
For a discrete variable, the probability mass function p(a) is the probability that the random variable takes the value a [06:11]. It is zero unless X equals one of the n discrete points x_n, where it takes a value greater than zero [06:28]. Summing over all n outcomes, the integral of the density equals one, and the distribution up to some value a is just the sum of the mass over all x_n less than a — in the discrete case the integral reduces to a sum [06:49]. In the continuous case, all summations are replaced by integration: the probability of X in a set B is the integral of the probability density f(x) over B [08:02 corrected to ~08:24]. The probability density becomes an important way of quantifying the random variable [08:37]. Integrating the density over the entire domain (−∞ to ∞) always gives probability one, since any event must lie in the sample space [08:14].

### Single Points, Windows, and Continuous CDFs [08:44-10:12]
For a continuous variable, the probability of a specific single point is the integral from a to a, which has no width and is therefore exactly zero [08:44]. To fix this, the cumulative distribution is defined as the probability density integrated from −∞ up to the value a [09:10]. To make sense of a value at a specific point, instead of X = a one considers X between a − ε/2 and a + ε/2 — a small wedge to integrate over [09:31]. As a sifting function, this pulls out the value of f at a times the width ε of the integration rectangle, giving the probability over a small window [09:53].

### Common Discrete Distributions: Bernoulli, Binomial, Poisson [10:12-13:01]
Common distributions recur across discrete and continuous cases [10:12]. The Bernoulli distribution models a single success/failure (or heads/tails) outcome: outcome 0 with probability 1−P and outcome 1 with probability P, which must add to one [10:22]. Unlike the single-event Bernoulli, the binomial distribution models the success or failure over n trials, asking the probability of cumulative successes and failures — p(j) = [n! / j!(n−j)!] p^j (1−p)^(n−j), used for questions like the probable outcomes of 100 or 1000 coin flips [11:08]. The Poisson process, still discrete, has probability density p(n) = e^(−λ) λ^n / n!, where λ parameterizes the distribution; Poisson distributions are often used for processes with a randomly assigned wait time [13:01 corrected to ~12:11].

### Common Continuous Distributions: Uniform, Exponential, Normal [13:01-15:39]
Moving to the continuous case, the uniform distribution is zero everywhere except a flat, equal value over a domain from α to β, with the area under the curve equal to one; integrating it gives its cumulative distribution [13:01]. A uniform distribution on [0,1] makes every value equally likely [13:34]. The exponential distribution, λ e^(−λx) for x > 0 and zero elsewhere, is essentially a continuous generalization of the Poisson process and is often used to model decay processes [13:44]. The most famous is the normal (Gaussian) distribution, a Gaussian variable offset by a mean μ and scaled by σ (the variance) [14:12]. In science and engineering, when little is known about a process it is often assumed Gaussian — you compute a mean and variance from data and assume normality [14:28]. Trouble arises with fat-tail distributions, where rare events (the tails) occur more often than a Gaussian predicts, requiring alternatives such as a Student's t distribution [14:56].

### Expectation Values, Moments, and Variance [15:39-18:47]
Once distributions are in place, one can compute expectation values, defined as the moment of the probability density and thought of casually as the mean value coming out of an event — the "center of mass" of the distribution in both discrete and continuous cases [15:39]. Expectations can also be taken of functions g(x) of the random variable by inserting g(x) into the moment integral [16:18]. Moments E[X^n] characterize distributions: the first power gives the mean, the second the variance, the third the skewness, and the fourth the kurtosis [16:47]. The variance is the expectation of (X − E[X])², which can be written as E[X²] − (E[X])² [17:41]. For a Gaussian, only the mean and variance are nonzero (skewness and kurtosis are zero), so just two parameters completely characterize it — a key reason people favor normal distributions [18:03].

### Multi-Dimensional Distributions, Independence, and Covariance [18:47-24:12]
The concepts generalize to multiple dimensions via a joint cumulative distribution P(X ≤ a, Y ≤ b), extendable to any number of variables [18:47]. Marginal distributions are obtained by integrating out the other variables (e.g., integrate over all y to get the distribution in x) — essentially multivariable calculus [19:05]. Expectations work the same way, integrating g(x) against the density [20:25]. Two variables X and Y are independent if the joint distribution equals the product of the marginals, meaning the density factors and integrals can be done separately; this also lets expectations be computed as a product [20:56]. When variables are dependent, the covariance measures how coupled they are: it resembles the variance but takes the expectation of (X − E[X])(Y − E[Y]) [21:52]. A covariance of zero means the variables are independent, while a covariance of one means they are the same variable; in data, covariance values between 0 and 1 indicate stronger (closer to 1) or weaker (closer to 0) dependence [22:42]. These ideas of independence, covariance, and multi-dimensional distributions are foundational because future data-analysis methods build models on them — and ultimately all these probabilities are just integrals whose interpretation matters most [23:18].
