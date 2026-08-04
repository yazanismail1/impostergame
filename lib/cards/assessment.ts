import { Card } from "../types";

// Psychological assessment, testing, psychometrics.
export const assessment: Card[] = [
  {
    id: "asm-001",
    category: "assessment",
    topic: "Test theory",
    difficulty: 1,
    question: "Define reliability and validity, and explain how they relate.",
    answer:
      "Reliability is the consistency/reproducibility of a measure — the degree to which it is free from random error. Validity is the degree to which a test measures what it claims to measure and supports the intended interpretations of scores. A test can be reliable but not valid (consistently measuring the wrong thing), but it cannot be valid without being reliable — reliability is a necessary but not sufficient condition for validity.",
    keyPoints: ["reliability = consistency", "validity = measures what intended", "reliability necessary not sufficient for validity"],
  },
  {
    id: "asm-002",
    category: "assessment",
    topic: "Reliability",
    difficulty: 2,
    question: "Name the main types of reliability and what each assesses.",
    answer:
      "Test-retest (stability over time); Parallel/alternate forms (equivalence of two versions); Internal consistency (how well items measure the same construct — Cronbach's alpha, split-half); Inter-rater/inter-observer (agreement between raters, e.g., Cohen's kappa). Which type matters depends on the use: a trait measure needs test-retest stability; an observational coding scheme needs inter-rater reliability.",
    keyPoints: ["test-retest", "parallel forms", "internal consistency (alpha)", "inter-rater (kappa)"],
  },
  {
    id: "asm-003",
    category: "assessment",
    topic: "Validity",
    difficulty: 2,
    question: "Distinguish content, criterion, and construct validity.",
    answer:
      "Content validity: the items adequately sample the full domain of the construct (judged by experts). Criterion validity: scores correlate with an external criterion — concurrent (measured now) or predictive (measured later). Construct validity: the test truly measures the theoretical construct, supported by convergent evidence (correlates with related measures) and discriminant evidence (does not correlate with unrelated ones). Modern psychometrics treats construct validity as the overarching concept.",
    keyPoints: ["content = domain sampling", "criterion = concurrent/predictive", "construct = convergent + discriminant", "unifying = construct"],
  },
  {
    id: "asm-004",
    category: "assessment",
    topic: "Intelligence testing",
    difficulty: 2,
    question: "What does the WAIS measure and what are its main index scores?",
    answer:
      "The Wechsler Adult Intelligence Scale (WAIS-IV/V) measures adult cognitive ability, producing a Full Scale IQ plus index scores: Verbal Comprehension, Perceptual Reasoning (WAIS-V: Visual Spatial and Fluid Reasoning), Working Memory, and Processing Speed. IQ is normed to a mean of 100 and SD of 15. The WISC is the child version. Wechsler scales are individually administered.",
    keyPoints: ["adult IQ", "VCI, PRI, WMI, PSI indices", "mean 100 SD 15", "WISC for children"],
  },
  {
    id: "asm-005",
    category: "assessment",
    topic: "Personality assessment",
    difficulty: 2,
    question: "What is the MMPI, and what makes it an 'objective' personality test?",
    answer:
      "The Minnesota Multiphasic Personality Inventory (MMPI-2 / MMPI-3) is a broadband, empirically-keyed self-report inventory of psychopathology. It is 'objective' because it uses standardized true/false items with fixed scoring, unlike projective tests. It includes clinical scales and, importantly, validity scales (e.g., L, F, K) that detect response styles such as faking-good, faking-bad, and inconsistent/random responding.",
    keyPoints: ["objective self-report", "empirically keyed", "clinical + validity scales", "L/F/K detect response style"],
  },
  {
    id: "asm-006",
    category: "assessment",
    topic: "Personality assessment",
    difficulty: 2,
    question: "Contrast objective and projective personality tests, with examples.",
    answer:
      "Objective tests use structured items with predetermined scoring (MMPI-2, PAI, NEO-PI). They have strong psychometrics and are easy to score but are subject to response sets. Projective tests present ambiguous stimuli on the assumption that responses reveal unconscious content — the Rorschach inkblots (often scored with Exner's Comprehensive System / R-PAS) and the Thematic Apperception Test (TAT). Projectives are richer clinically but have historically been criticized on reliability/validity grounds.",
    keyPoints: ["objective = structured (MMPI/PAI/NEO)", "projective = ambiguous (Rorschach/TAT)", "response sets vs reliability critiques"],
  },
  {
    id: "asm-007",
    category: "assessment",
    topic: "Clinical interviewing",
    difficulty: 1,
    question: "What is a Mental Status Examination (MSE) and what does it cover?",
    answer:
      "The MSE is a structured snapshot of a patient's current psychological functioning at the time of assessment. Domains: Appearance, Behavior, Speech, Mood and Affect, Thought process, Thought content (delusions, suicidal/homicidal ideation), Perception (hallucinations), Cognition (orientation, memory, attention), Insight, and Judgment. It is to psychiatry what the physical exam is to medicine.",
    keyPoints: ["current functioning snapshot", "ABС + mood/affect", "thought process/content", "perception, cognition, insight, judgment"],
  },
  {
    id: "asm-008",
    category: "assessment",
    topic: "Test construction",
    difficulty: 2,
    question: "What is standardization and why are norms important?",
    answer:
      "Standardization means administering and scoring a test under uniform conditions so scores are comparable across people. Norms are the distribution of scores from a large, representative reference sample; they let us interpret an individual's raw score relative to others (via percentiles, standard scores, z-scores). Without a representative normative sample, a raw score is meaningless, and norms must match the examinee's population to avoid bias.",
    keyPoints: ["uniform administration", "norms = reference distribution", "percentiles/standard scores", "representative sample essential"],
  },
  {
    id: "asm-009",
    category: "assessment",
    topic: "Score interpretation",
    difficulty: 3,
    question: "What is the standard error of measurement (SEM) and how is it used?",
    answer:
      "The SEM estimates the standard deviation of an individual's observed scores around their true score due to measurement error. It is computed as SEM = SD × √(1 − reliability). A higher reliability yields a smaller SEM. It is used to build confidence intervals around a score (e.g., a 95% CI ≈ score ± 1.96 × SEM), reminding clinicians that any single obtained score is an estimate, not a precise value.",
    keyPoints: ["SD of error around true score", "SEM = SD√(1−r)", "builds confidence intervals", "single scores are estimates"],
  },
  {
    id: "asm-010",
    category: "assessment",
    topic: "Assessment types",
    difficulty: 2,
    question: "Differentiate structured, semi-structured, and unstructured clinical interviews.",
    answer:
      "Structured interviews (e.g., SCID when used rigidly) use fixed questions in fixed order, maximizing reliability and diagnostic consistency but limiting flexibility. Semi-structured interviews provide a core set of required questions plus room for follow-up probing — balancing reliability with clinical rapport. Unstructured interviews are free-flowing, maximizing rapport and idiographic depth but reducing reliability and comparability. Research/diagnosis favors structured; therapeutic rapport favors flexibility.",
    keyPoints: ["structured = fixed, high reliability", "semi = flexible probing", "unstructured = rapport, low reliability", "SCID example"],
  },
  {
    id: "asm-011",
    category: "assessment",
    topic: "Screening measures",
    difficulty: 1,
    question: "Name common brief screening/self-report measures for depression and anxiety.",
    answer:
      "Depression: PHQ-9 (Patient Health Questionnaire, 9 items mapped to DSM criteria), Beck Depression Inventory (BDI-II). Anxiety: GAD-7, Beck Anxiety Inventory (BAI). Broader distress: Hamilton scales (clinician-rated HAM-D, HAM-A). These are efficient for screening and tracking symptom change over treatment but are not diagnostic on their own.",
    keyPoints: ["PHQ-9, BDI-II (depression)", "GAD-7, BAI (anxiety)", "screening not diagnostic", "track change over time"],
  },
  {
    id: "asm-012",
    category: "assessment",
    topic: "Sensitivity & specificity",
    difficulty: 3,
    question: "Define sensitivity and specificity, and explain the trade-off when setting a cutoff score.",
    answer:
      "Sensitivity = the proportion of true cases correctly identified (true positive rate); it minimizes false negatives. Specificity = the proportion of true non-cases correctly identified (true negative rate); it minimizes false positives. Lowering a cutoff raises sensitivity but lowers specificity, and vice versa. The right balance depends on the cost of each error — screening tools favor sensitivity, while confirmatory tests favor specificity.",
    keyPoints: ["sensitivity = true positive rate", "specificity = true negative rate", "cutoff trade-off", "screening favors sensitivity"],
    choices: [
      "Sensitivity minimizes false positives; specificity minimizes false negatives",
      "Sensitivity is the true positive rate; specificity is the true negative rate, and cutoffs trade one for the other",
      "They are unrelated to cutoff scores",
      "High sensitivity guarantees high specificity",
    ],
    correctIndex: 1,
  },
  {
    id: "asm-013",
    category: "assessment",
    topic: "Cultural considerations",
    difficulty: 3,
    question: "What is the Cultural Formulation Interview (CFI) and why does cultural competence matter in assessment?",
    answer:
      "The CFI is a set of 16 questions in DSM-5 that helps clinicians gather how culture shapes a person's understanding of their problem, its causes, coping, help-seeking, and the clinician-patient relationship. Cultural competence matters because norms, symptom expression (e.g., cultural idioms of distress), and test validity vary across groups; ignoring culture risks misdiagnosis, biased test interpretation, and rupture of the therapeutic alliance.",
    keyPoints: ["CFI = 16 DSM-5 questions", "idioms of distress", "avoid misdiagnosis/test bias", "context of help-seeking"],
  },
  {
    id: "asm-014",
    category: "assessment",
    topic: "Risk assessment",
    difficulty: 3,
    question: "What are key elements of a suicide risk assessment?",
    answer:
      "Assess suicidal ideation (passive vs active), plan, intent, and access to means; distinguish acute from chronic/static risk factors. Risk factors include prior attempts (strongest predictor), hopelessness, psychiatric diagnosis (depression, substance use, psychosis), recent loss, social isolation, and access to lethal means. Protective factors include social support, reasons for living, and help-seeking. Document risk level and a safety plan; do not rely solely on 'no-harm contracts,' which lack evidence.",
    keyPoints: ["ideation/plan/intent/means", "prior attempt = strongest predictor", "protective factors", "safety planning over no-harm contracts"],
  },
];
