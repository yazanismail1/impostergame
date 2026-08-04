import { Card } from "../types";

// Ethics & professional issues.
export const ethics: Card[] = [
  {
    id: "eth-001",
    category: "ethics",
    topic: "Core principles",
    difficulty: 1,
    question: "What are the core ethical principles guiding psychologists (e.g., APA General Principles)?",
    answer:
      "The APA Ethics Code sets out five aspirational principles: (A) Beneficence and Nonmaleficence (do good, avoid harm); (B) Fidelity and Responsibility (trust, professional responsibility); (C) Integrity (honesty, no deception); (D) Justice (fairness, equal access/quality of services); and (E) Respect for People's Rights and Dignity (autonomy, privacy, confidentiality, self-determination). These principles inform the enforceable Ethical Standards.",
    keyPoints: ["beneficence/nonmaleficence", "fidelity/responsibility", "integrity", "justice", "respect for rights/dignity"],
  },
  {
    id: "eth-002",
    category: "ethics",
    topic: "Informed consent",
    difficulty: 1,
    question: "What must informed consent for therapy include?",
    answer:
      "Informed consent must be given voluntarily by a competent client and include: the nature and purpose of the treatment, expected duration and procedures, risks and benefits, reasonable alternatives, limits of confidentiality, fees and billing, the right to withdraw, and the clinician's qualifications. It is an ongoing process, not a one-time signature, and must be documented and delivered in understandable language.",
    keyPoints: ["voluntary + competent", "purpose/risks/benefits/alternatives", "confidentiality limits", "fees", "right to withdraw", "ongoing"],
  },
  {
    id: "eth-003",
    category: "ethics",
    topic: "Confidentiality",
    difficulty: 2,
    question: "What is the Tarasoff 'duty to protect'?",
    answer:
      "Stemming from Tarasoff v. Regents of the University of California (1976), the duty to protect requires that when a client makes a credible threat of serious harm to an identifiable victim, the therapist must take reasonable steps to protect that person — which may include warning the intended victim, notifying police, or hospitalizing the client. It established that 'protective privilege ends where the public peril begins,' overriding confidentiality in such cases.",
    keyPoints: ["credible threat to identifiable victim", "duty to protect/warn", "warn victim/notify police/hospitalize", "public peril overrides privilege"],
  },
  {
    id: "eth-004",
    category: "ethics",
    topic: "Boundaries",
    difficulty: 2,
    question: "What are multiple/dual relationships and boundary crossings vs violations?",
    answer:
      "A multiple (dual) relationship exists when a psychologist has another role with a client (business, social, familial). They are problematic when they risk impairing objectivity, competence, or effectiveness, or risk exploitation/harm. A boundary crossing is a benign or even helpful deviation from usual practice (e.g., a home visit); a boundary violation is harmful/exploitative (e.g., sexual relationships, which are strictly prohibited). Context and intent matter.",
    keyPoints: ["dual role = second relationship", "avoid impaired objectivity/exploitation", "crossing (benign) vs violation (harmful)", "sexual relationships prohibited"],
  },
  {
    id: "eth-005",
    category: "ethics",
    topic: "Competence",
    difficulty: 2,
    question: "What does the ethical principle of competence require?",
    answer:
      "Psychologists must practice only within the boundaries of their competence, based on education, training, supervised experience, and appropriate professional experience. They must obtain the necessary training/consultation/supervision before working with new populations, techniques, or areas, maintain competence through continuing education, and recognize when personal problems may impair their work and take corrective action.",
    keyPoints: ["practice within competence boundaries", "get training/supervision for new areas", "maintain via CE", "recognize impairment"],
  },
  {
    id: "eth-006",
    category: "ethics",
    topic: "Research ethics",
    difficulty: 2,
    question: "What ethical protections apply to human research participants?",
    answer:
      "Grounded in the Belmont Report principles (respect for persons, beneficence, justice): voluntary informed consent, the right to withdraw without penalty, minimization of risk and favorable risk-benefit ratio, protection of confidentiality/anonymity, special protection for vulnerable populations, debriefing, and IRB/ethics committee review and approval. Deception is permissible only when justified, with no less-deceptive alternative, and followed by debriefing.",
    keyPoints: ["Belmont: respect/beneficence/justice", "informed consent + withdrawal", "IRB approval", "debriefing", "deception constraints"],
  },
  {
    id: "eth-007",
    category: "ethics",
    topic: "Ethical decision-making",
    difficulty: 3,
    question: "Outline a general ethical decision-making process for a dilemma.",
    answer:
      "A typical model: (1) identify the problem/dilemma; (2) identify the relevant ethical standards, laws, and principles; (3) consult the ethics code, colleagues, and supervisors; (4) consider the rights/welfare of all affected parties; (5) generate and evaluate possible courses of action and their consequences; (6) choose and implement the best course; (7) document the reasoning; and (8) evaluate the outcome. It emphasizes consultation and documentation over acting alone.",
    keyPoints: ["identify dilemma + relevant standards", "consult code/colleagues", "weigh stakeholders", "act, document, evaluate"],
  },
  {
    id: "eth-008",
    category: "ethics",
    topic: "Record keeping",
    difficulty: 2,
    question: "Why is documentation and record keeping ethically important?",
    answer:
      "Accurate, timely records support continuity and quality of care, facilitate coordination with other providers, protect both client and clinician (legal/risk management), enable supervision and billing, and are often legally mandated. Records must be stored securely, protect confidentiality, be retained for required periods, and be released only with proper authorization. Poor documentation is a common source of ethical/legal complaints.",
    keyPoints: ["continuity + quality of care", "legal/risk protection", "secure storage + confidentiality", "retention + authorized release"],
  },
];
