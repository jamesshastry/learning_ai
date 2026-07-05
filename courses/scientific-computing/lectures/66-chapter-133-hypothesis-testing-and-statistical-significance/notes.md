---
type: Lecture Notes
title: "Hypothesis Testing and Statistical Significance"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "66"
video: https://youtube.com/watch?v=LBFwC8nPii0
tags: [hypothesis-testing, null-hypothesis, p-value, statistical-significance, type-i-error, central-limit-theorem, confidence-interval, z-score]
timestamp: 2026-07-05T00:00:00Z
---

# Hypothesis Testing and Statistical Significance

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=LBFwC8nPii0)

## TL;DR
Hypothesis testing uses probability and statistics to decide whether data supports or rejects an assumed model. Two limit theorems — the strong law of large numbers and the central limit theorem — justify parameterizing large data sets with a normal distribution defined by a mean and variance. By standardizing data to a Z variable and checking whether it falls inside the 95% confidence interval (a p-value of 0.05), one accepts or rejects a null hypothesis while guarding against type I/II errors and p-hacking.

## Key Takeaways
- Hypothesis testing lets you interrogate whether an underlying model or assumption is actually supported by the data, and to keep proposing new hypotheses when one is rejected.
- The strong law of large numbers guarantees that the average of independent random variables converges (with probability one) to the mean mu as the number of samples goes to infinity.
- The central limit theorem says the (normalized) sum of independent random variables approaches a normal distribution as n grows, even when the underlying distribution is not normal — which is why the normal distribution is so widely used.
- A null hypothesis H0 is the default assumption; the alternative hypothesis H1 is what you test against it, and statistical tests let you accept one and reject the other with some level of confidence.
- A type I error rejects a hypothesis that should have been accepted; a type II error accepts a hypothesis that should have been rejected — and both are far easier to make in the low-data limit.
- Standardizing via the change of variable Z = (X - mu) / sigma recenters any Gaussian to mean zero and unit variance, so the same test can be applied to any normal data.
- The 95% confidence interval (data between -1.96 and 1.96, i.e. a p-value of 0.05) is the common baseline for significance; falling outside it (in the tails) is deemed statistically significant, though stricter thresholds like 99% can reverse the conclusion.

## Detailed Notes

### Why Hypothesis Testing Matters [00:08-01:04]
The lecture closes the probability-and-statistics set by turning to hypothesis testing and statistical significance [00:08]. Statistics is used to evaluate models and interrogate what the data reveals about a system [00:15]. Typically one invents underlying models and assumptions and then asks whether the data actually supports them [00:26]. This matters across the sciences and engineering: you form a hypothesis about why something works a certain way, then ask whether the data supports or rejects it, iterating with new hypotheses as needed [00:37]. The goal is to use probability and statistics to validate models [00:53].

### Limit Theorems for Large Data [01:04-04:05]
Two limit theorems become increasingly important as data sets grow larger, especially with AI and machine learning [01:04]. The strong law of large numbers states that for a sequence of independent random variables each with expectation mu, summing n of them and dividing by n converges, with probability one, to the mean as n goes to infinity [01:25]. In other words, a large enough sample is guaranteed to approach the true mean [01:47]. The central limit theorem states that for independent random variables each with mean mu and variance sigma squared, the quantity (sum minus n·mu) divided by (sigma over root-n) has a distribution that goes to a normal distribution as n grows [02:20]. This holds even if the original distribution was not normal, which is why the normal distribution is favored: it lets you represent large data with just two parameters, the mean and the variance [03:17]. The caveat is that "n large enough" is trickier to pin down — sometimes little data is needed, sometimes a great deal, and the theorem only guarantees the limiting behavior, not how close to infinity you must get in practice [03:41].

### Hypotheses, Statistical Decisions, and Errors [04:05-05:53]
With large data comes the need for statistical decisions and the idea of statistical significance — using data to support or reject a hypothesis [04:05]. H denotes a hypothesis, H0 is the null hypothesis, and H1 is an alternative to H0 [04:24]. The task is to evaluate whether the null hypothesis is true or whether the alternative is true, given the data, with statistical tests letting you accept one and reject the other; the amount of confidence is part of the decision-making process [04:41]. Two basic errors arise: a type I error rejects a hypothesis when it should have been accepted, and a type II error accepts a hypothesis when it is not true and should have been rejected [05:08]. Because this is a data-driven decision process, errors are much easier to make in the low-data limit, which always makes statistics tricky with little data [05:31].

### Standardizing the Normal Distribution [05:53-07:12]
Hypothesis testing is set in the context of normal distributions, since assuming a normal distribution is almost always the default starting point [05:53]. Starting from a Gaussian with a given mean and variance and its cumulative distribution [06:12], a change of variable is introduced: Z = (X - mu) / sigma [06:27]. Under this substitution the distribution becomes f(Z) proportional to e^(-Z^2 / 2), with a corresponding cumulative distribution [06:40]. This simply changes the coordinate system so the mean is zero and the variance is one — a transformation that can always be made — enabling the same hypothesis-testing machinery to be applied [06:48].

### Confidence Intervals, p-values, and P-hacking [07:12-09:23]
Plotting the standardized Gaussian (mean zero) reveals key regions [07:12]. The first standard deviation captures 68% of the data [07:30], while the more important 95% region lies between -1.96 and 1.96 [07:39]. Data outside this region sits in the tails, representing very unlikely events, with 2.5% in each tail [07:57]. In testing, you ask whether the data falls inside the 95% confidence interval (fits the hypothesis) or outside it (does not fit) [08:05]. The 95% level is generic — one could use 99% instead — and corresponds to a p-value of 0.05 [08:18]. To be statistically significant, the result must land in the tails, in that 0.05 regime; otherwise it sits in the bulk of the distribution [08:35]. The lecture warns about p-hacking — manipulating data so points appear significant, often called cheating — and cautions against it [08:58]. The 95% confidence interval is thus the common test: inside means accept the hypothesis, outside means reject it [09:10].

### Worked Example: Comparing Two Classes [09:23-13:18]
A concrete example compares two classes [09:42]. Class one has 40 students with a mean of 74 and standard deviation 8; class two has 50 students with a mean of 78 and standard deviation 7 [09:51]. The null hypothesis H0 is that the two class means are the same and the observed difference is just due to chance — the students are equally smart [10:14]. The alternative hypothesis H1 is that mu1 and mu2 genuinely differ, a statistically significant difference in performance, asking whether the second class is truly better [10:54]. Under H0, the mean of the difference (x1 - x2) is zero, but the variance differs: it is computed as sigma1^2/n1 plus the second class's term, giving 1.601 [11:32]. The Z statistic is the difference of means (74 - 78) divided by 1.601, yielding -2.49 [12:19]. Because the magnitude 2.49 exceeds 1.96, the result sits outside the 95% confidence interval, so at a p-value of 0.05 it is statistically significant [12:34]. One therefore rejects H0 (equal performers) and accepts H1 — the second class is better [13:03].

### Choice of Threshold and Closing [13:18-15:11]
The conclusion depends on the chosen threshold [13:18]. Using a 99% interval (a stricter criterion) instead of 95%, the value -2.49 is no longer big enough, and the null hypothesis would not be rejected [13:25]. This shows the 95% level is a commonly used baseline but not exact; statistical decision-making just tries to use the data to make the best decisions possible [13:46]. Such tests indicate a statistically significant difference at least at the 95% level [13:58]. As data grows, especially toward machine learning and large AI models operating in very large data limits, these methods become essential for building probabilistic models for science and engineering [14:13]. The lecture ends the overview of probability and statistics, having laid the simple groundwork and definitions needed to move into part three of the book on data analysis [14:39].
