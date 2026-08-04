import { Card } from "../types";

// Clinical skills, interviewing, formulation, professional practice.
export const clinicalSkills: Card[] = [
  {
    id: "cls-001",
    category: "clinical-skills",
    topic: "Formulation",
    difficulty: 2,
    question: "What is a case formulation, and how does it differ from a diagnosis?",
    answer:
      "A diagnosis classifies a presentation into a category (e.g., MDD). A case formulation is an individualized, theory-informed hypothesis about the origins, triggers, and maintaining factors of a person's difficulties — it explains WHY this person has these problems now and guides treatment. A common framework is the 5 Ps: Presenting problem, Predisposing, Precipitating, Perpetuating, and Protective factors. Formulation links assessment to intervention.",
    keyPoints: ["diagnosis = classification, formulation = explanation", "5 Ps", "maintaining factors", "guides treatment"],
  },
  {
    id: "cls-002",
    category: "clinical-skills",
    topic: "Rapport",
    difficulty: 1,
    question: "What core micro-skills build rapport and a working alliance in a first session?",
    answer:
      "Active listening, open-ended questions, reflective statements (paraphrasing and reflecting feeling), summarizing, appropriate warmth and empathy, nonverbal attunement (eye contact, posture, tone), validation of the client's experience, and collaboratively setting the agenda. Balancing structure (gathering information) with responsiveness (letting the client feel heard) is key to establishing trust early.",
    keyPoints: ["active listening", "open questions + reflections", "empathy/validation", "collaborative agenda"],
  },
  {
    id: "cls-003",
    category: "clinical-skills",
    topic: "Ethics in practice",
    difficulty: 2,
    question: "When can/should a clinician break confidentiality?",
    answer:
      "Confidentiality is limited when there is: (1) serious/imminent risk of harm to self; (2) serious/imminent risk of harm to identifiable others (duty to warn/protect — Tarasoff); (3) suspected abuse of children, elders, or dependent adults (mandatory reporting); (4) court orders; and (5) client-signed releases of information. Clinicians should inform clients of these limits at the outset (informed consent) and disclose the minimum necessary.",
    keyPoints: ["danger to self", "danger to others (Tarasoff)", "abuse of vulnerable persons", "court order", "informed at outset"],
  },
  {
    id: "cls-004",
    category: "clinical-skills",
    topic: "Treatment planning",
    difficulty: 2,
    question: "What makes a good treatment goal?",
    answer:
      "Good goals are collaborative and often 'SMART': Specific, Measurable, Achievable, Relevant to the client's values/presenting problem, and Time-bound. They connect the formulation to concrete outcomes, are stated in the client's own terms, and allow progress monitoring (e.g., via repeated outcome measures). Goals should be revisited and revised as therapy progresses.",
    keyPoints: ["collaborative", "SMART", "linked to formulation", "measurable/monitored"],
  },
  {
    id: "cls-005",
    category: "clinical-skills",
    topic: "Cultural humility",
    difficulty: 3,
    question: "What is the difference between cultural competence and cultural humility?",
    answer:
      "Cultural competence frames culture as knowledge/skills a clinician can acquire about groups. Cultural humility (Tervalon & Murray-García) reframes it as a lifelong, self-reflective stance of openness, recognizing power imbalances, acknowledging one's own limits and biases, and treating the client as the expert on their own experience. Humility corrects the risk that 'competence' becomes stereotyping generalizations about groups.",
    keyPoints: ["competence = knowledge/skills", "humility = lifelong self-reflection", "client as expert", "addresses power/bias"],
  },
  {
    id: "cls-006",
    category: "clinical-skills",
    topic: "Supervision",
    difficulty: 2,
    question: "What is the role of clinical supervision in training?",
    answer:
      "Supervision protects client welfare and develops the trainee. It provides oversight of clinical work, teaches skills and clinical reasoning, supports processing of countertransference and emotional impact, monitors ethical/legal issues, and serves a gatekeeping function for the profession. Effective supervision has its own working alliance and balances support with formative and evaluative feedback.",
    keyPoints: ["protects client + develops trainee", "gatekeeping", "supervisory alliance", "formative + evaluative"],
  },
  {
    id: "cls-007",
    category: "clinical-skills",
    topic: "Reflective practice",
    difficulty: 2,
    question: "Why is reflective practice and self-care important for clinicians?",
    answer:
      "Clinical work carries risks of burnout, vicarious trauma, and compassion fatigue that can impair judgment and harm clients. Reflective practice — examining one's reactions, biases, and countertransference — improves clinical decision-making and ethical practice. Self-care and monitoring one's own competence and fitness to practice are ethical obligations, not luxuries, because an impaired clinician cannot serve clients well.",
    keyPoints: ["burnout/vicarious trauma risk", "reflection improves judgment", "self-care is ethical duty", "monitor fitness to practice"],
  },
  {
    id: "cls-008",
    category: "clinical-skills",
    topic: "Interviewing",
    difficulty: 2,
    question: "How should a clinician ask about suicidal ideation?",
    answer:
      "Ask directly, calmly, and non-judgmentally — asking does not increase risk. Move from general to specific: mood → thoughts life isn't worth living → passive ideation → active ideation → plan → intent → means → preparatory acts and prior attempts. Normalize the question ('Sometimes when people feel this low, they have thoughts of ending their life — is that something you've experienced?'). Then assess protective factors and collaboratively create a safety plan.",
    keyPoints: ["ask directly, asking doesn't increase risk", "general→specific (ideation→plan→intent→means)", "normalize", "safety plan"],
  },
];
