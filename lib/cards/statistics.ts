import { Card } from "../types";

// Statistics for psychology.
export const statistics: Card[] = [
  {
    id: "sta-001",
    category: "statistics",
    topic: "Hypothesis testing",
    difficulty: 1,
    question: "What is a p-value, and what does it NOT mean?",
    answer:
      "A p-value is the probability of obtaining results at least as extreme as those observed, ASSUMING the null hypothesis is true. It is NOT the probability that the null hypothesis is true, nor the probability that the results are due to chance, nor a measure of effect size or importance. A small p (< .05 conventionally) means the data would be unlikely under the null, leading us to reject it — but statistical significance ≠ practical significance.",
    keyPoints: ["P(data|H0 true)", "NOT P(H0 true)", "not effect size", "significance ≠ importance"],
    choices: [
      "The probability that the null hypothesis is true",
      "The probability of the observed (or more extreme) data if the null hypothesis is true",
      "The probability that the results occurred by chance",
      "The size of the effect",
    ],
    correctIndex: 1,
  },
  {
    id: "sta-002",
    category: "statistics",
    topic: "Errors",
    difficulty: 2,
    question: "Distinguish Type I and Type II errors, and define statistical power.",
    answer:
      "Type I error (α): rejecting a true null hypothesis — a false positive. Type II error (β): failing to reject a false null — a false negative. Statistical power = 1 − β, the probability of correctly detecting a true effect. Power increases with larger sample size, larger effect size, lower measurement error, and a higher (less stringent) α. Conventionally, power of .80 is targeted.",
    keyPoints: ["Type I = false positive (α)", "Type II = false negative (β)", "power = 1−β", "↑ with N and effect size"],
  },
  {
    id: "sta-003",
    category: "statistics",
    topic: "Effect size",
    difficulty: 2,
    question: "What is an effect size, and name common measures.",
    answer:
      "An effect size quantifies the magnitude of a phenomenon independent of sample size, complementing significance testing. Common measures: Cohen's d (standardized mean difference; ~0.2 small, 0.5 medium, 0.8 large), Pearson's r (correlation), R² / eta-squared (variance explained), and odds ratios/risk ratios. Effect sizes are essential for interpreting practical importance and for meta-analysis.",
    keyPoints: ["magnitude, sample-size independent", "Cohen's d (0.2/0.5/0.8)", "r, R², eta-squared, OR", "needed for meta-analysis"],
  },
  {
    id: "sta-004",
    category: "statistics",
    topic: "Descriptive stats",
    difficulty: 1,
    question: "When should you use the mean vs the median as a measure of central tendency?",
    answer:
      "The mean uses all data and is preferred for roughly symmetric, interval/ratio data, but it is sensitive to outliers and skew. The median (the middle value) is robust to outliers and is preferred for skewed distributions or ordinal data. For example, income and reaction times are typically reported with the median because of right skew. The mode is used for nominal data.",
    keyPoints: ["mean = symmetric interval data, outlier-sensitive", "median = skewed/ordinal, robust", "mode = nominal"],
  },
  {
    id: "sta-005",
    category: "statistics",
    topic: "Statistical tests",
    difficulty: 2,
    question: "When would you use a t-test vs ANOVA vs correlation vs chi-square?",
    answer:
      "t-test: compare means of two groups (independent or paired). ANOVA: compare means across three or more groups (or multiple factors); a significant omnibus F is followed by post-hoc tests. Pearson correlation/regression: relationship between continuous variables. Chi-square: association between categorical variables (frequencies). The choice depends on the number/type of variables and levels.",
    keyPoints: ["t-test = 2 group means", "ANOVA = 3+ groups", "correlation/regression = continuous relationship", "chi-square = categorical"],
  },
  {
    id: "sta-006",
    category: "statistics",
    topic: "Distributions",
    difficulty: 2,
    question: "What is the normal distribution and the empirical (68-95-99.7) rule?",
    answer:
      "The normal distribution is a symmetric, bell-shaped distribution defined by its mean and standard deviation, where mean = median = mode. The empirical rule: ~68% of scores fall within ±1 SD of the mean, ~95% within ±2 SD (more precisely 1.96), and ~99.7% within ±3 SD. Many statistical tests assume normality, and standardized scores (z-scores) locate a value in SD units from the mean.",
    keyPoints: ["symmetric bell curve", "mean=median=mode", "68-95-99.7", "z-scores"],
  },
  {
    id: "sta-007",
    category: "statistics",
    topic: "Sampling distributions",
    difficulty: 3,
    question: "What is the Central Limit Theorem and why does it matter?",
    answer:
      "The Central Limit Theorem states that the sampling distribution of the mean approaches a normal distribution as sample size increases, REGARDLESS of the shape of the population distribution (given finite variance), with a standard deviation equal to the standard error (σ/√n). It matters because it justifies using normal-theory inferential tests (t, z) on sample means even when the underlying data are not normally distributed, provided n is adequately large.",
    keyPoints: ["sampling distribution of mean → normal", "regardless of population shape", "SE = σ/√n", "justifies parametric tests"],
  },
  {
    id: "sta-008",
    category: "statistics",
    topic: "Confidence intervals",
    difficulty: 2,
    question: "What does a 95% confidence interval actually mean?",
    answer:
      "A 95% CI means that if we repeated the study many times and computed a CI each time, about 95% of those intervals would contain the true population parameter. It is NOT a 95% probability that this particular interval contains the true value (in frequentist terms the parameter is fixed). CIs convey both the estimate and its precision and are increasingly preferred over bare p-values.",
    keyPoints: ["95% of repeated intervals capture parameter", "not P(parameter in this interval)", "estimate + precision"],
  },
  {
    id: "sta-009",
    category: "statistics",
    topic: "Correlation",
    difficulty: 1,
    question: "What does a correlation coefficient tell you, and what are its limits?",
    answer:
      "Pearson's r ranges from −1 to +1, indicating the strength and direction of a LINEAR relationship between two continuous variables. r near 0 means no linear relationship (but a strong nonlinear one may exist). Correlation does not imply causation, is sensitive to outliers and range restriction, and can be produced by a third (confounding) variable. r² gives the proportion of shared variance.",
    keyPoints: ["−1 to +1, linear", "0 ≠ no relationship (nonlinear)", "no causation", "outliers/range restriction", "r² = shared variance"],
  },
  {
    id: "sta-010",
    category: "statistics",
    topic: "Parametric assumptions",
    difficulty: 3,
    question: "What assumptions underlie parametric tests, and what do you do if they're violated?",
    answer:
      "Parametric tests (t, ANOVA, regression) typically assume: normality of residuals, homogeneity of variance (homoscedasticity), independence of observations, and interval/ratio measurement. If violated, options include: transforming the data, using robust methods, or switching to non-parametric alternatives (Mann-Whitney U for independent t, Wilcoxon for paired t, Kruskal-Wallis for one-way ANOVA, Spearman's rho for correlation).",
    keyPoints: ["normality, homogeneity of variance, independence", "non-parametric alternatives", "Mann-Whitney/Wilcoxon/Kruskal-Wallis/Spearman"],
  },
  {
    id: "sta-011",
    category: "statistics",
    topic: "Multiple comparisons",
    difficulty: 3,
    question: "What is the multiple comparisons problem and how is it corrected?",
    answer:
      "Running many statistical tests inflates the family-wise Type I error rate — with α = .05, testing 20 independent comparisons yields ~64% chance of at least one false positive. Corrections include the Bonferroni correction (divide α by number of tests — conservative), Holm's sequential method, Tukey's HSD for pairwise ANOVA contrasts, and controlling the False Discovery Rate (Benjamini-Hochberg) for large numbers of tests.",
    keyPoints: ["inflated family-wise error", "Bonferroni (conservative)", "Tukey HSD", "FDR / Benjamini-Hochberg"],
  },
];
