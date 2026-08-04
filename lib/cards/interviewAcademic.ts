import { Card } from "../types";

// Academic discussion questions likely from faculty in a clinical psych
// admissions interview — testing depth of thinking, not just recall.
export const interviewAcademic: Card[] = [
  {
    id: "aca-001",
    category: "interview-academic",
    topic: "Scientist-practitioner",
    difficulty: 2,
    question: "What is the scientist-practitioner (Boulder) model, and do you agree with it?",
    answer:
      "The scientist-practitioner model (from the 1949 Boulder Conference) holds that clinical psychologists should be trained BOTH as scientists (able to conduct and critically evaluate research) AND as practitioners (able to deliver clinical services), each informing the other. Argue a position: it ensures practice is evidence-based and that clinicians can critically appraise new treatments, though some note the tension between research and practice demands (contrast with the Vail 'scholar-practitioner'/PsyD model, which emphasizes practice). Show you can take and defend a nuanced view.",
    keyPoints: ["Boulder 1949", "science + practice integrated", "evidence-based practice", "contrast Vail/PsyD", "defend a nuanced view"],
  },
  {
    id: "aca-002",
    category: "interview-academic",
    topic: "Diagnosis debates",
    difficulty: 3,
    question: "What are the strengths and criticisms of the DSM/categorical approach to diagnosis?",
    answer:
      "Strengths: a common language for clinicians/researchers, improved reliability, facilitates communication, treatment planning, and insurance/research. Criticisms: categorical (present/absent) thinking imposes artificial boundaries on dimensional realities; high comorbidity suggests categories aren't distinct; heterogeneity within categories; cultural and gender biases; medicalization of normal experience; and limited validity/biological grounding (hence NIMH's dimensional RDoC alternative and the HiTOP model). A strong answer weighs utility against validity and mentions dimensional alternatives.",
    keyPoints: ["strengths: common language/reliability", "criticisms: categorical vs dimensional, comorbidity, bias", "RDoC / HiTOP alternatives", "utility vs validity"],
  },
  {
    id: "aca-003",
    category: "interview-academic",
    topic: "Etiology",
    difficulty: 2,
    question: "Explain the biopsychosocial model and the diathesis-stress model of psychopathology.",
    answer:
      "The biopsychosocial model (Engel) holds that health and illness result from the interaction of biological (genes, neurochemistry), psychological (thoughts, coping, emotion), and social (relationships, culture, socioeconomic) factors — opposing purely biomedical reductionism. The diathesis-stress model specifies HOW: individuals carry a predisposition/vulnerability (diathesis — genetic, biological, or psychological) that, when combined with sufficient environmental stress, produces disorder. Neither the vulnerability nor the stress alone is usually sufficient; their interaction explains why not everyone exposed to stress develops disorder.",
    keyPoints: ["biopsychosocial (Engel) = bio × psych × social", "opposes reductionism", "diathesis-stress = vulnerability × stress", "interaction explains variability"],
  },
  {
    id: "aca-004",
    category: "interview-academic",
    topic: "Evidence & treatment",
    difficulty: 3,
    question: "Is CBT superior to other therapies? Discuss the evidence critically.",
    answer:
      "CBT has the largest evidence base and is first-line for many disorders, partly because it is structured and manualized (hence easier to research). BUT the 'Dodo bird verdict' (drawn from common-factors research and some meta-analyses) suggests that bona fide therapies produce broadly similar outcomes, and that common factors (alliance, expectancy) account for much of the benefit. A sophisticated answer notes that 'superiority' depends on the disorder and outcome, that research-friendliness inflates CBT's apparent lead, and that matching treatment to patient and problem matters more than a single 'best' therapy.",
    keyPoints: ["CBT strong evidence + research-friendly", "Dodo bird verdict / common factors", "depends on disorder", "avoid dogmatic claims"],
  },
  {
    id: "aca-005",
    category: "interview-academic",
    topic: "Nature-nurture",
    difficulty: 2,
    question: "How do genes and environment interact to shape mental health? (Discuss)",
    answer:
      "Move beyond 'nature vs nurture' to interaction. Discuss: heritability estimates (many disorders are moderately heritable but rarely determined by single genes — polygenic), gene-environment interaction (e.g., diathesis-stress; the classic 5-HTTLPR × life-stress work on depression, noting replication debates), gene-environment correlation (genes influence the environments people select/evoke), and epigenetics (environment can alter gene expression, e.g., early adversity). Conclusion: mental health emerges from dynamic, bidirectional gene-environment transactions across development.",
    keyPoints: ["polygenic + moderate heritability", "GxE interaction (diathesis-stress)", "gene-environment correlation", "epigenetics", "bidirectional transactions"],
  },
  {
    id: "aca-006",
    category: "interview-academic",
    topic: "Research design",
    difficulty: 3,
    question: "If you designed a study to test whether a new therapy works, how would you do it?",
    answer:
      "Outline an RCT: (1) clear hypothesis and operationalized outcomes (validated measures); (2) define population and inclusion/exclusion criteria; (3) recruit an adequately powered sample (a priori power analysis); (4) randomly assign to the new therapy vs a comparison condition (active control or treatment-as-usual, not just waitlist, to control for common factors); (5) manualize treatment and check fidelity; (6) use blinded independent assessors; (7) measure at baseline, post, and follow-up; (8) analyze with intention-to-treat, report effect sizes and CIs; (9) pre-register. Mention ethics/IRB and generalizability. This shows methodological maturity.",
    keyPoints: ["RCT + hypothesis + measures", "power analysis", "active control condition", "manual + fidelity + blinding", "ITT, effect sizes, pre-registration"],
  },
  {
    id: "aca-007",
    category: "interview-academic",
    topic: "Contemporary issues",
    difficulty: 2,
    question: "How does culture affect the understanding and treatment of mental illness?",
    answer:
      "Culture shapes what is considered normal vs disordered, how distress is expressed (cultural idioms of distress, e.g., somatic presentations), help-seeking behavior, stigma, and the therapeutic relationship. Diagnostic categories developed in Western contexts may not translate directly (etic vs emic perspectives; culture-bound syndromes). Effective practice requires cultural humility, the DSM-5 Cultural Formulation Interview, adapting evidence-based treatments to cultural context, and awareness of clinician bias. This is especially relevant in a diverse, international setting like Istanbul.",
    keyPoints: ["culture shapes norms/expression/help-seeking", "idioms of distress, culture-bound syndromes", "etic vs emic", "cultural humility + CFI", "adapt treatment"],
  },
  {
    id: "aca-008",
    category: "interview-academic",
    topic: "Theoretical integration",
    difficulty: 3,
    question: "Which theoretical orientation do you identify with, and why?",
    answer:
      "There's no single right answer, but they want to see informed reasoning and openness. Strong approach: name an orientation you genuinely lean toward (e.g., cognitive-behavioral, integrative, psychodynamic), explain WHY in terms of its view of change and the evidence, acknowledge its limits, and express openness to integration/other approaches ('I lean toward CBT for its evidence base and structure, while valuing the psychodynamic emphasis on the therapeutic relationship and unconscious patterns — I see myself developing an integrative, evidence-informed style'). Avoid dismissing other schools; show intellectual flexibility.",
    keyPoints: ["pick one + justify with theory of change/evidence", "acknowledge limits", "openness to integration", "intellectual flexibility"],
  },
  {
    id: "aca-009",
    category: "interview-academic",
    topic: "Ethics reasoning",
    difficulty: 3,
    question: "A depressed client refuses treatment you believe they need. How do you think about this?",
    answer:
      "This weighs autonomy against beneficence. A competent adult has the right to refuse treatment (respect for autonomy/self-determination). Your role is to ensure the refusal is informed — explore their reasons, ambivalence, and any barriers, provide clear information about risks/benefits (informed consent), and use a collaborative, motivational stance rather than coercion. The exception is imminent risk (e.g., active suicidality with intent), where duty to protect and involuntary intervention may be warranted. Consult and document. The nuanced answer holds autonomy and safety in tension rather than defaulting to either.",
    keyPoints: ["autonomy vs beneficence", "competent adults can refuse", "ensure informed + explore ambivalence (MI)", "exception: imminent risk", "consult/document"],
  },
  {
    id: "aca-010",
    category: "interview-academic",
    topic: "Field awareness",
    difficulty: 2,
    question: "What do you see as an important current issue or development in clinical psychology?",
    answer:
      "Show you follow the field. Pick one and speak substantively: e.g., the replication crisis and the push for open science/evidence-based practice; the rise of digital/tele-mental health and AI tools (and their risks/ethics); transdiagnostic and dimensional approaches (RDoC, HiTOP); increasing focus on cultural diversity and global mental health; the treatment gap and access to care; or integration of neuroscience. Explain why it matters and, ideally, connect it to your own interests. This demonstrates intellectual engagement beyond the textbook.",
    keyPoints: ["pick a real current issue", "e.g., open science / teletherapy-AI / dimensional models / access", "explain why it matters", "connect to your interests"],
  },
];
