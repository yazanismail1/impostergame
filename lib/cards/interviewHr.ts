import { Card } from "../types";

// HR / motivational interview questions, with model answers and coaching.
// These are framed for an MS Clinical Psychology admissions interview
// (Ibn Haldun University, Istanbul), covering HR-style and personal questions.
export const interviewHr: Card[] = [
  {
    id: "hr-001",
    category: "interview-hr",
    topic: "Motivation",
    difficulty: 1,
    question: "Why do you want to pursue a Master's in Clinical Psychology?",
    answer:
      "Structure: (1) a genuine, specific origin of your interest (a moment/experience, not a cliché), (2) what you learned in your bachelor's that deepened it, (3) why the CLINICAL branch specifically — the desire to assess and help people directly, and (4) your longer-term goal. Model: 'My interest began with [specific experience]. During my bachelor's I was drawn to how psychological science can be applied to relieve real suffering. I want the clinical track because I'm motivated by direct therapeutic work and assessment, and this Master's is the rigorous training I need to become a competent, ethical practitioner.' Keep it concrete and personal — avoid 'I want to help people' alone.",
    keyPoints: ["specific origin story", "why clinical specifically", "link bachelor's → now", "long-term goal", "avoid clichés"],
  },
  {
    id: "hr-002",
    category: "interview-hr",
    topic: "Fit",
    difficulty: 2,
    question: "Why this university (Ibn Haldun University) and this program specifically?",
    answer:
      "Show you did your homework. Reference concrete things: specific faculty whose research aligns with your interests, the program's structure/curriculum, its clinical training or practicum opportunities, its interdisciplinary or values-based orientation, and the advantage of studying in Istanbul. Model: 'I chose this program because [specific faculty/lab] works on [topic] that matches my interest in [X]; the curriculum's emphasis on [clinical practicum/research] fits how I want to train; and studying here lets me learn in a diverse, international environment.' Name at least one professor or research area — generic praise signals you didn't research.",
    keyPoints: ["name specific faculty/research", "curriculum + practicum", "did-your-homework signal", "connect to your goals"],
  },
  {
    id: "hr-003",
    category: "interview-hr",
    topic: "Self-awareness",
    difficulty: 2,
    question: "What are your greatest strengths and weaknesses?",
    answer:
      "Strengths: pick 2–3 relevant to clinical work (empathy, active listening, conscientiousness, resilience, cultural openness) and BACK EACH WITH EVIDENCE — a brief example. Weakness: choose a real but non-disqualifying one, and crucially show insight and what you're actively doing about it. Model weakness: 'I can be a perfectionist, which sometimes slows me down. I've learned to set time limits and focus on progress over perfection — supervision has helped me tolerate uncertainty.' Avoid fake weaknesses ('I work too hard') and avoid anything suggesting you can't handle clinical responsibility.",
    keyPoints: ["strengths WITH evidence", "clinically relevant", "genuine weakness + growth", "avoid fake/disqualifying weaknesses"],
  },
  {
    id: "hr-004",
    category: "interview-hr",
    topic: "Gap in study",
    difficulty: 2,
    question: "You finished your bachelor's over a year ago. What have you been doing, and how have you kept up?",
    answer:
      "Reframe the gap as purposeful, not a lapse. Be honest but positive: mention any work, volunteering, reading, courses, caregiving, or life experience that built maturity or relevant skills, and show initiative in re-engaging with the field (e.g., 'I've been reviewing core areas — psychopathology, assessment, research methods — and reading current literature to prepare'). Model close: 'The time gave me perspective and maturity, and it clarified that clinical psychology is what I want to commit to. I've been actively refreshing my foundations to be ready for graduate-level work.' Confidence, not apology.",
    keyPoints: ["reframe gap as purposeful", "honest + positive", "show initiative re-engaging", "maturity gained", "no apologizing"],
  },
  {
    id: "hr-005",
    category: "interview-hr",
    topic: "Resilience",
    difficulty: 2,
    question: "How do you handle stress, pressure, or emotionally difficult situations?",
    answer:
      "This matters because clinical work is emotionally demanding. Show self-awareness and concrete strategies plus a real example. Model: 'I recognize my early stress signs and rely on structured routines, prioritization, and social support. When I face something emotionally heavy, I process it — through reflection, talking to trusted people, and, importantly, I understand the value of supervision and self-care in this profession.' Mentioning self-care, reflective practice, and supervision signals you understand clinician burnout and professional boundaries.",
    keyPoints: ["real strategies + example", "self-awareness of stress signs", "mention supervision + self-care", "shows readiness for clinical demands"],
  },
  {
    id: "hr-006",
    category: "interview-hr",
    topic: "Goals",
    difficulty: 1,
    question: "Where do you see yourself in five years?",
    answer:
      "Show ambition that is realistic and aligned with the program. Model: 'In five years I see myself having completed this Master's and working as a clinical psychologist — ideally in [setting: hospital/clinic/community], continuing supervised practice toward full competence, possibly pursuing further specialization or research in [area of interest]. I want to be a skilled, ethical practitioner who keeps learning.' Tie your future to what the program equips you for; avoid answers that suggest you'll leave the field or have no direction.",
    keyPoints: ["realistic + ambitious", "aligned with the degree", "name a setting/specialization", "commitment to the field"],
  },
  {
    id: "hr-007",
    category: "interview-hr",
    topic: "Teamwork",
    difficulty: 2,
    question: "Describe a time you worked in a team or handled a conflict. (Behavioral question)",
    answer:
      "Use the STAR method: Situation, Task, Action, Result. Pick a real example showing collaboration, communication, and emotional maturity (relevant since clinicians work in multidisciplinary teams). Model frame: 'Situation — during [project/job]... Task — I needed to... Action — I listened to both perspectives, communicated calmly, and proposed... Result — we reached [outcome] and I learned [insight].' Emphasize listening, perspective-taking, and constructive resolution rather than 'winning.'",
    keyPoints: ["STAR method", "real specific example", "listening + perspective-taking", "constructive outcome + lesson"],
  },
  {
    id: "hr-008",
    category: "interview-hr",
    topic: "Ethics scenario",
    difficulty: 3,
    question: "What would you do if a client told you they intended to seriously harm someone?",
    answer:
      "They're testing ethical judgment and composure. Show you know confidentiality has limits. Model: 'I would stay calm and assess the seriousness — the specificity of the threat, the intended victim, means, and intent. Confidentiality is vital but not absolute: if there is a credible risk of serious harm to an identifiable person, I have a duty to protect, which may include warning the potential victim and notifying authorities, consistent with the Tarasoff principle and my ethical/legal obligations. I would also consult my supervisor and document my reasoning.' Balance protecting the client's trust with protecting others.",
    keyPoints: ["confidentiality has limits", "assess threat (intent/means/victim)", "duty to protect / Tarasoff", "consult supervisor + document"],
  },
  {
    id: "hr-009",
    category: "interview-hr",
    topic: "Values",
    difficulty: 2,
    question: "What qualities make a good clinical psychologist, and do you have them?",
    answer:
      "Name qualities and mirror them to yourself with evidence: empathy and warmth, strong listening, emotional stability and self-awareness, intellectual rigor and scientific mindset (scientist-practitioner), ethical integrity, cultural sensitivity, patience, and resilience. Model: 'A good clinical psychologist blends genuine empathy with scientific rigor — able to build trust while thinking critically about evidence. I bring [strength] shown by [example], and I'm committed to developing the skills I don't yet have through training and supervision.' Show humility about growth, not a claim of perfection.",
    keyPoints: ["empathy + scientific rigor (scientist-practitioner)", "ethics + cultural sensitivity", "self-awareness/resilience", "evidence + humility"],
  },
  {
    id: "hr-010",
    category: "interview-hr",
    topic: "Handling weakness",
    difficulty: 3,
    question: "If we asked about a concept you didn't know during this interview, how would you respond?",
    answer:
      "This is really about honesty and coachability. Never bluff. Model behavior: acknowledge the limit gracefully, reason aloud from what you do know, and show willingness to learn. Say: 'I'm not certain about that specific point, but based on related principles I'd reason that... and it's an area I'd want to study further.' Interviewers value intellectual honesty and the ability to tolerate not-knowing far more than a confident wrong answer — a crucial trait for a clinician.",
    keyPoints: ["never bluff", "acknowledge gracefully", "reason from what you know", "show coachability + honesty"],
  },
  {
    id: "hr-011",
    category: "interview-hr",
    topic: "Closing",
    difficulty: 1,
    question: "Do you have any questions for us? (End of interview)",
    answer:
      "Always have 2–3 thoughtful questions ready — 'no' signals low interest. Good questions: about clinical practicum/placement opportunities, supervision structure, research involvement for students, how the program supports professional development, or what qualities successful students in the program share. Avoid questions easily answered on the website or that focus only on ease/workload-avoidance. This is also a subtle chance to show your genuine engagement and fit.",
    keyPoints: ["always have 2–3 questions", "practicum/supervision/research", "shows engagement", "avoid website-answerable questions"],
  },
];
