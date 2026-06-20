export const concepts = [
  {
    id: "pearsons-r",
    name: "Pearson's r",
    aliases: ["Pearson correlation", "Pearson correlation coefficient", "r"],
    description:
      "A correlation coefficient that measures the strength and direction of a linear relationship between two numeric variables.",
    domain: "Correlation",
    prerequisites: [
      "covariance",
      "variance",
      "scatterplots",
      "linear-relationship",
      "interval-ratio-variables",
    ],
    related: ["spearman-correlation", "correlation-causation", "effect-size"],
  },
  {
    id: "cohens-d",
    name: "Cohen's d",
    aliases: ["Cohen d", "standardized mean difference", "SMD"],
    description:
      "An effect size for the standardized difference between two group means.",
    domain: "Effect sizes",
    prerequisites: [
      "mean",
      "standard-deviation",
      "group-comparison",
      "pooled-standard-deviation",
    ],
    related: ["effect-size", "practical-significance", "statistical-power"],
  },
  {
    id: "multiple-linear-regression",
    name: "Multiple linear regression",
    aliases: ["MLR", "multiple regression"],
    description:
      "A regression model that estimates a numeric outcome from two or more predictor variables.",
    domain: "Regression",
    prerequisites: [
      "simple-linear-regression",
      "predictor-variable",
      "outcome-variable",
      "residuals",
      "linearity",
      "homoscedasticity",
      "multicollinearity",
    ],
    related: ["logistic-regression", "anova", "model-fit"],
  },
  {
    id: "covariance",
    name: "Covariance",
    aliases: ["co-variance"],
    description:
      "A measure of whether two variables tend to vary together above or below their means.",
    domain: "Correlation",
    prerequisites: ["mean"],
    related: ["variance", "pearsons-r"],
  },
  {
    id: "variance",
    name: "Variance",
    aliases: [],
    description:
      "The average squared distance of values from their mean, used to describe spread.",
    domain: "Descriptive statistics",
    prerequisites: ["mean"],
    related: ["standard-deviation"],
  },
  {
    id: "scatterplots",
    name: "Scatterplots",
    aliases: ["scatter plot"],
    description:
      "A chart that plots paired numeric observations to reveal patterns, clusters, and outliers.",
    domain: "Visualization",
    prerequisites: [],
    related: ["linear-relationship", "outliers"],
  },
  {
    id: "linear-relationship",
    name: "Linear relationship",
    aliases: ["linearity"],
    description:
      "A pattern where changes in one variable are reasonably described by a straight-line association with another variable.",
    domain: "Assumptions",
    prerequisites: ["scatterplots"],
    related: ["pearsons-r", "simple-linear-regression"],
  },
  {
    id: "interval-ratio-variables",
    name: "Interval or ratio variables",
    aliases: ["numeric variables", "continuous variables"],
    description:
      "Measurement levels where distances between values are meaningful enough for many parametric statistics.",
    domain: "Measurement",
    prerequisites: [],
    related: ["measurement-level"],
  },
  {
    id: "spearman-correlation",
    name: "Spearman correlation",
    aliases: ["Spearman's rho", "rank correlation"],
    description:
      "A correlation measure based on ranked values, often used for monotonic relationships or ordinal data.",
    domain: "Correlation",
    prerequisites: ["correlation-causation"],
    related: ["pearsons-r", "measurement-level"],
  },
  {
    id: "correlation-causation",
    name: "Correlation does not imply causation",
    aliases: ["correlation versus causation"],
    description:
      "The principle that an observed association does not by itself prove that one variable causes another.",
    domain: "Study interpretation",
    prerequisites: [],
    related: ["pearsons-r", "study-design"],
  },
  {
    id: "effect-size",
    name: "Effect size",
    aliases: [],
    description:
      "A quantitative description of how large an observed difference or association is.",
    domain: "Effect sizes",
    prerequisites: [],
    related: ["cohens-d", "practical-significance"],
  },
  {
    id: "mean",
    name: "Mean",
    aliases: ["average"],
    description:
      "The arithmetic average of a set of numeric values.",
    domain: "Descriptive statistics",
    prerequisites: [],
    related: ["standard-deviation"],
  },
  {
    id: "standard-deviation",
    name: "Standard deviation",
    aliases: ["SD"],
    description:
      "A measure of typical distance from the mean, expressed in the original units.",
    domain: "Descriptive statistics",
    prerequisites: ["variance"],
    related: ["cohens-d", "pooled-standard-deviation"],
  },
  {
    id: "group-comparison",
    name: "Group comparison",
    aliases: ["between-group comparison"],
    description:
      "Comparing outcomes across two or more groups, such as control and treatment conditions.",
    domain: "Study analysis",
    prerequisites: ["mean"],
    related: ["cohens-d", "t-test", "anova"],
  },
  {
    id: "pooled-standard-deviation",
    name: "Pooled standard deviation",
    aliases: ["pooled SD"],
    description:
      "A combined estimate of standard deviation across groups, often used in Cohen's d.",
    domain: "Effect sizes",
    prerequisites: ["standard-deviation", "group-comparison"],
    related: ["cohens-d"],
  },
  {
    id: "practical-significance",
    name: "Practical significance",
    aliases: ["practical importance"],
    description:
      "Whether an effect is large enough to matter in the real-world context of a study.",
    domain: "Study interpretation",
    prerequisites: ["effect-size"],
    related: ["statistical-power"],
  },
  {
    id: "statistical-power",
    name: "Statistical power",
    aliases: ["power analysis"],
    description:
      "The probability that a study will detect an effect of a given size when that effect really exists.",
    domain: "Inference",
    prerequisites: ["effect-size", "sample-size"],
    related: ["p-value"],
  },
  {
    id: "simple-linear-regression",
    name: "Simple linear regression",
    aliases: ["linear regression", "SLR"],
    description:
      "A model that estimates a numeric outcome from one predictor using a straight-line relationship.",
    domain: "Regression",
    prerequisites: [
      "pearsons-r",
      "predictor-variable",
      "outcome-variable",
      "residuals",
      "linearity",
    ],
    related: ["multiple-linear-regression"],
  },
  {
    id: "predictor-variable",
    name: "Predictor variable",
    aliases: ["independent variable", "feature"],
    description:
      "A variable used to estimate, explain, or predict an outcome in a model.",
    domain: "Regression",
    prerequisites: [],
    related: ["outcome-variable"],
  },
  {
    id: "outcome-variable",
    name: "Outcome variable",
    aliases: ["dependent variable", "response variable"],
    description:
      "The variable a study or model tries to explain, estimate, or predict.",
    domain: "Regression",
    prerequisites: [],
    related: ["predictor-variable"],
  },
  {
    id: "residuals",
    name: "Residuals",
    aliases: ["model errors"],
    description:
      "The differences between observed outcome values and values predicted by a model.",
    domain: "Regression",
    prerequisites: ["outcome-variable"],
    related: ["model-fit", "homoscedasticity"],
  },
  {
    id: "linearity",
    name: "Linearity",
    aliases: ["linear assumption"],
    description:
      "The assumption that a relationship is sufficiently straight-line for a linear method to be appropriate.",
    domain: "Assumptions",
    prerequisites: ["scatterplots"],
    related: ["linear-relationship"],
  },
  {
    id: "homoscedasticity",
    name: "Homoscedasticity",
    aliases: ["constant variance"],
    description:
      "The assumption that residual spread is roughly consistent across predicted values or predictor levels.",
    domain: "Assumptions",
    prerequisites: ["residuals", "variance"],
    related: ["model-fit"],
  },
  {
    id: "multicollinearity",
    name: "Multicollinearity",
    aliases: ["collinearity"],
    description:
      "A regression issue where predictors are strongly related to each other, making coefficients harder to interpret.",
    domain: "Assumptions",
    prerequisites: ["predictor-variable", "pearsons-r"],
    related: ["multiple-linear-regression"],
  },
  {
    id: "logistic-regression",
    name: "Logistic regression",
    aliases: [],
    description:
      "A regression model used when the outcome is categorical, often binary.",
    domain: "Regression",
    prerequisites: ["predictor-variable", "outcome-variable"],
    related: ["multiple-linear-regression", "odds-ratio"],
  },
  {
    id: "anova",
    name: "ANOVA",
    aliases: ["analysis of variance"],
    description:
      "A method for comparing means across multiple groups or conditions.",
    domain: "Inference",
    prerequisites: ["variance", "group-comparison"],
    related: ["t-test", "multiple-linear-regression"],
  },
  {
    id: "model-fit",
    name: "Model fit",
    aliases: ["goodness of fit"],
    description:
      "How well a statistical model describes observed data for the analysis goal.",
    domain: "Regression",
    prerequisites: ["residuals"],
    related: ["multiple-linear-regression"],
  },
  {
    id: "measurement-level",
    name: "Measurement level",
    aliases: ["level of measurement"],
    description:
      "The type of information a variable carries, such as nominal, ordinal, interval, or ratio.",
    domain: "Measurement",
    prerequisites: [],
    related: ["interval-ratio-variables"],
  },
  {
    id: "sample-size",
    name: "Sample size",
    aliases: ["n"],
    description:
      "The number of observations or participants included in an analysis.",
    domain: "Study design",
    prerequisites: [],
    related: ["statistical-power"],
  },
  {
    id: "outliers",
    name: "Outliers",
    aliases: [],
    description:
      "Observations that are unusually far from the main pattern of the data.",
    domain: "Data quality",
    prerequisites: ["scatterplots"],
    related: ["pearsons-r", "model-fit"],
  },
  {
    id: "t-test",
    name: "t-test",
    aliases: ["t test"],
    description:
      "A hypothesis test often used to compare means between one or two groups.",
    domain: "Inference",
    prerequisites: ["mean", "standard-deviation", "group-comparison"],
    related: ["cohens-d", "anova", "p-value"],
  },
  {
    id: "p-value",
    name: "p-value",
    aliases: ["p value"],
    description:
      "A measure of how surprising data would be if the null hypothesis and model assumptions were true.",
    domain: "Inference",
    prerequisites: [],
    related: ["confidence-interval", "statistical-power"],
  },
  {
    id: "confidence-interval",
    name: "Confidence interval",
    aliases: ["CI"],
    description:
      "An interval estimate that communicates uncertainty around a statistic or model estimate.",
    domain: "Inference",
    prerequisites: ["standard-deviation", "sample-size"],
    related: ["p-value"],
  },
  {
    id: "odds-ratio",
    name: "Odds ratio",
    aliases: ["OR"],
    description:
      "An effect measure comparing the odds of an outcome between groups or predictor levels.",
    domain: "Effect sizes",
    prerequisites: [],
    related: ["logistic-regression"],
  },
  {
    id: "study-design",
    name: "Study design",
    aliases: ["research design"],
    description:
      "The structure of a study, including how participants, conditions, measures, and comparisons are organized.",
    domain: "Study design",
    prerequisites: [],
    related: ["sample-size", "group-comparison"],
  },
];
