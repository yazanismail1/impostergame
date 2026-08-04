import { Card } from "../types";

// Research methods & design.
export const research: Card[] = [
  {
    id: "res-001",
    category: "research",
    topic: "Experimental design",
    difficulty: 1,
    question: "What distinguishes a true experiment from a correlational/observational study?",
    answer:
      "A true experiment involves (1) manipulation of an independent variable by the researcher and (2) random assignment of participants to conditions, allowing causal inference by controlling for confounds. Correlational studies measure variables as they naturally occur without manipulation, so they can establish association but not causation. The mantra: 'correlation does not imply causation.'",
    keyPoints: ["manipulation + random assignment", "supports causal inference", "correlation ≠ causation"],
  },
  {
    id: "res-002",
    category: "research",
    topic: "Validity of designs",
    difficulty: 2,
    question: "Distinguish internal and external validity.",
    answer:
      "Internal validity is the degree to which a study establishes that the IV (not confounds) caused the change in the DV — threatened by history, maturation, selection, regression to the mean, attrition, testing effects, and instrumentation. External validity is the degree to which results generalize to other people, settings, and times. There is often a trade-off: tightly controlled lab studies maximize internal validity but may sacrifice external validity.",
    keyPoints: ["internal = causal certainty", "external = generalizability", "confound threats", "trade-off"],
  },
  {
    id: "res-003",
    category: "research",
    topic: "Randomized controlled trials",
    difficulty: 2,
    question: "Why are randomized controlled trials (RCTs) considered the gold standard for treatment efficacy?",
    answer:
      "Random assignment distributes known and unknown confounders roughly equally across groups, isolating the treatment's effect. Control/comparison conditions (placebo, waitlist, treatment-as-usual) and blinding reduce bias and placebo/expectancy effects. This maximizes internal validity for causal claims about efficacy. Limitations include cost, ethical constraints, and sometimes limited generalizability to real-world 'effectiveness.'",
    keyPoints: ["randomization balances confounds", "control + blinding", "high internal validity", "efficacy vs effectiveness"],
  },
  {
    id: "res-004",
    category: "research",
    topic: "Efficacy vs effectiveness",
    difficulty: 3,
    question: "What is the difference between efficacy and effectiveness research?",
    answer:
      "Efficacy studies test whether a treatment works under ideal, controlled conditions (tight inclusion criteria, manualized delivery, expert therapists) — high internal validity. Effectiveness studies test whether it works in real-world clinical settings with typical patients and clinicians — higher external validity. A treatment can be efficacious in trials yet less effective in practice; both are needed to establish clinical utility.",
    keyPoints: ["efficacy = ideal conditions (internal validity)", "effectiveness = real-world (external validity)", "both needed"],
  },
  {
    id: "res-005",
    category: "research",
    topic: "Sampling",
    difficulty: 2,
    question: "Differentiate probability and non-probability sampling, with examples.",
    answer:
      "Probability sampling gives every member of the population a known, non-zero chance of selection (simple random, stratified, cluster, systematic), supporting generalization. Non-probability sampling does not (convenience, purposive, snowball, quota) and risks selection bias but is common and practical in clinical/psychological research. Representative sampling underlies external validity.",
    keyPoints: ["probability = known chance (random/stratified/cluster)", "non-probability = convenience/purposive/snowball", "selection bias"],
  },
  {
    id: "res-006",
    category: "research",
    topic: "Bias & control",
    difficulty: 2,
    question: "What are single-blind and double-blind designs, and what biases do they reduce?",
    answer:
      "In a single-blind study, participants don't know their condition, reducing participant expectancy/placebo effects and demand characteristics. In a double-blind study, neither participants nor the researchers interacting with them/assessing outcomes know the condition, additionally reducing experimenter bias and observer/rater bias. Blinding is often hard in psychotherapy trials, where independent blinded assessors are used instead.",
    keyPoints: ["single-blind = participant unaware (placebo/demand)", "double-blind = also researcher (experimenter bias)", "hard in psychotherapy"],
  },
  {
    id: "res-007",
    category: "research",
    topic: "Qualitative methods",
    difficulty: 2,
    question: "When are qualitative methods appropriate, and name common approaches.",
    answer:
      "Qualitative methods suit exploratory questions, understanding meaning/lived experience, generating theory, and studying under-researched phenomena where measurement is premature. Approaches include thematic analysis, grounded theory (developing theory from data), interpretative phenomenological analysis (IPA), discourse analysis, and ethnography. Rigor is assessed via credibility, transferability, dependability, confirmability, and reflexivity rather than reliability/validity in the quantitative sense.",
    keyPoints: ["meaning/lived experience/theory-building", "thematic, grounded theory, IPA", "trustworthiness criteria", "reflexivity"],
  },
  {
    id: "res-008",
    category: "research",
    topic: "Confounding",
    difficulty: 2,
    question: "What is a confounding variable, and how can it be controlled?",
    answer:
      "A confound is an extraneous variable that correlates with both the IV and the DV, offering an alternative explanation for the results. Control strategies include random assignment, holding variables constant, matching, statistical control (e.g., ANCOVA, regression), counterbalancing order effects, and using control groups. Uncontrolled confounds threaten internal validity.",
    keyPoints: ["correlates with IV and DV", "random assignment/matching", "statistical control (ANCOVA)", "threatens internal validity"],
  },
  {
    id: "res-009",
    category: "research",
    topic: "Meta-analysis",
    difficulty: 3,
    question: "What is a meta-analysis, and what is publication bias?",
    answer:
      "A meta-analysis statistically combines effect sizes from multiple studies to estimate an overall effect with greater power and precision than any single study, and to examine moderators/heterogeneity. Publication bias (the 'file-drawer problem') is the tendency for studies with significant/positive results to be published more than null results, inflating meta-analytic estimates. It is examined with funnel plots and tests like Egger's regression.",
    keyPoints: ["pools effect sizes", "power + moderators", "publication/file-drawer bias", "funnel plot"],
  },
  {
    id: "res-010",
    category: "research",
    topic: "Single-case designs",
    difficulty: 3,
    question: "What are single-case experimental designs (e.g., ABAB)?",
    answer:
      "Single-case (or single-subject) experimental designs rigorously evaluate intervention effects within an individual by comparing phases. In an ABAB (reversal) design, baseline (A) alternates with intervention (B) to show the behavior changes when and only when the intervention is applied. Multiple-baseline designs stagger the intervention across behaviors, settings, or people. They provide strong internal validity at the individual level and are common in behavioral/applied research.",
    keyPoints: ["within-subject phases", "ABAB reversal", "multiple baseline", "individual-level causal inference"],
  },
  {
    id: "res-011",
    category: "research",
    topic: "Replication",
    difficulty: 3,
    question: "What is the 'replication crisis' in psychology and what reforms address it?",
    answer:
      "The replication crisis refers to findings — especially in social/clinical psychology — that fail to replicate, driven by low power, p-hacking, HARKing (hypothesizing after results known), publication bias, and questionable research practices. Reforms include pre-registration, registered reports, open data/materials, larger samples/power analysis, emphasis on effect sizes and confidence intervals over p-values, and direct replication studies.",
    keyPoints: ["failures to replicate", "p-hacking, HARKing, low power", "pre-registration, open science", "power analysis"],
  },
  {
    id: "res-012",
    category: "research",
    topic: "Measurement",
    difficulty: 1,
    question: "Define operationalization and give an example.",
    answer:
      "Operationalization is defining an abstract construct in terms of the specific, measurable operations used to observe/quantify it. For example, 'depression' might be operationalized as a score on the PHQ-9, or 'aggression' as the number of times a participant presses a button delivering noise to another. Clear operational definitions make research replicable and are the bridge between theory and measurement.",
    keyPoints: ["construct → measurable operations", "PHQ-9 for depression", "enables replication"],
  },
];
