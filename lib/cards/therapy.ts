import { Card } from "../types";

// Psychotherapy approaches and interventions.
export const therapy: Card[] = [
  {
    id: "thr-001",
    category: "therapy",
    topic: "CBT",
    difficulty: 1,
    question: "What is the central premise of Cognitive Behavioral Therapy (CBT)?",
    answer:
      "CBT holds that thoughts, feelings, and behaviors are interconnected, and that maladaptive cognitions (automatic thoughts, cognitive distortions, and core beliefs/schemas) drive emotional distress and dysfunctional behavior. By identifying and restructuring these cognitions and changing behavior, symptoms improve. It is present-focused, structured, time-limited, collaborative, and heavily evidence-based, using techniques like cognitive restructuring, behavioral activation, and exposure.",
    keyPoints: ["thoughts-feelings-behaviors linked", "cognitive distortions/schemas", "present-focused, structured", "restructuring + behavioral techniques"],
  },
  {
    id: "thr-002",
    category: "therapy",
    topic: "CBT",
    difficulty: 2,
    question: "Name several common cognitive distortions.",
    answer:
      "All-or-nothing (black-and-white) thinking, overgeneralization, mental filter (focusing only on negatives), disqualifying the positive, jumping to conclusions (mind-reading, fortune-telling), catastrophizing/magnification and minimization, emotional reasoning, 'should' statements, labeling, and personalization. Identifying these distortions in automatic thoughts is a core CBT skill, often practiced with thought records.",
    keyPoints: ["all-or-nothing", "overgeneralization", "catastrophizing", "mind-reading/fortune-telling", "should statements", "personalization"],
  },
  {
    id: "thr-003",
    category: "therapy",
    topic: "Behavioral therapy",
    difficulty: 2,
    question: "What is exposure therapy and what is its proposed mechanism?",
    answer:
      "Exposure therapy systematically and repeatedly confronts a feared stimulus/situation (in vivo, imaginal, or interoceptive) without the avoidance/safety behaviors that maintain fear. Historically explained by habituation and extinction of the conditioned fear response; the contemporary inhibitory learning model holds that exposure creates new, competing 'safety' associations that inhibit the original fear memory. Variants include graded exposure (fear hierarchy), systematic desensitization (paired with relaxation), and flooding.",
    keyPoints: ["confront feared stimulus, block avoidance", "habituation/extinction", "inhibitory learning", "graded / systematic desensitization / flooding"],
  },
  {
    id: "thr-004",
    category: "therapy",
    topic: "Third-wave",
    difficulty: 2,
    question: "What is DBT and for whom was it developed?",
    answer:
      "Dialectical Behavior Therapy, developed by Marsha Linehan, was designed for borderline personality disorder and chronic suicidality/self-harm. It combines CBT with acceptance and mindfulness, built on a 'dialectic' of acceptance AND change. It teaches four skill modules: mindfulness, distress tolerance, emotion regulation, and interpersonal effectiveness, typically delivered via individual therapy plus group skills training and phone coaching.",
    keyPoints: ["Linehan, for BPD/self-harm", "acceptance + change dialectic", "4 modules: mindfulness, distress tolerance, emotion regulation, interpersonal effectiveness"],
  },
  {
    id: "thr-005",
    category: "therapy",
    topic: "Third-wave",
    difficulty: 3,
    question: "What is the core model of Acceptance and Commitment Therapy (ACT)?",
    answer:
      "ACT aims for psychological flexibility rather than symptom reduction, targeting six processes (the 'hexaflex'): acceptance, cognitive defusion, being present, self-as-context, values, and committed action. Instead of challenging the content of thoughts (as in CBT), ACT changes one's relationship to thoughts (defusion) and encourages values-guided action even in the presence of distress. It is rooted in Relational Frame Theory.",
    keyPoints: ["psychological flexibility", "hexaflex 6 processes", "defusion not disputation", "values-based action", "Relational Frame Theory"],
  },
  {
    id: "thr-006",
    category: "therapy",
    topic: "Psychodynamic",
    difficulty: 2,
    question: "What are the defining features of psychodynamic/psychoanalytic therapy?",
    answer:
      "It emphasizes unconscious processes, early childhood experiences, and internal conflict as sources of current difficulties. Key concepts: transference (redirecting feelings about important figures onto the therapist) and countertransference, defense mechanisms, resistance, and free association. The goal is insight — making the unconscious conscious — to resolve conflict. Contemporary versions are briefer and more relational than classical Freudian analysis.",
    keyPoints: ["unconscious + early experience", "transference/countertransference", "defenses, resistance", "insight as goal"],
  },
  {
    id: "thr-007",
    category: "therapy",
    topic: "Humanistic",
    difficulty: 2,
    question: "What are the three core therapist conditions in Rogers' Person-Centered Therapy?",
    answer:
      "Carl Rogers held that three 'necessary and sufficient' therapist-provided conditions foster growth: (1) unconditional positive regard (nonjudgmental acceptance), (2) empathy (accurate empathic understanding of the client's frame of reference), and (3) congruence/genuineness (authenticity). Given these, clients move toward self-actualization. The approach is non-directive and trusts the client's inherent capacity for growth.",
    keyPoints: ["unconditional positive regard", "empathy", "congruence/genuineness", "non-directive, self-actualization"],
  },
  {
    id: "thr-008",
    category: "therapy",
    topic: "Common factors",
    difficulty: 3,
    question: "What is the 'common factors' model, and what does the therapeutic alliance predict?",
    answer:
      "The common factors model argues that outcomes across different therapies are driven largely by shared elements rather than specific techniques — the therapeutic alliance, empathy, positive regard, client expectations/hope, and the therapeutic relationship. The alliance (agreement on goals, tasks, and the emotional bond, per Bordin) is one of the most robust predictors of outcome across modalities, often rivaling technique in effect size.",
    keyPoints: ["shared elements over technique", "alliance = goals/tasks/bond (Bordin)", "strong outcome predictor", "expectancy/hope"],
  },
  {
    id: "thr-009",
    category: "therapy",
    topic: "Motivational interviewing",
    difficulty: 2,
    question: "What is Motivational Interviewing (MI) and its 'spirit'?",
    answer:
      "MI (Miller & Rollnick) is a collaborative, client-centered method for strengthening intrinsic motivation and resolving ambivalence about change, often used in addictions and health behavior. Its 'spirit' is partnership, acceptance, compassion, and evocation. Core skills are OARS (Open questions, Affirmations, Reflective listening, Summaries), and the clinician selectively elicits and reinforces 'change talk' while 'rolling with resistance' rather than confronting.",
    keyPoints: ["resolve ambivalence", "spirit: partnership/acceptance/compassion/evocation", "OARS", "elicit change talk, roll with resistance"],
  },
  {
    id: "thr-010",
    category: "therapy",
    topic: "Evidence-based practice",
    difficulty: 2,
    question: "What does 'evidence-based practice in psychology' (EBPP) integrate?",
    answer:
      "Per the APA, EBPP is the integration of (1) the best available research evidence, (2) clinical expertise, and (3) patient characteristics, culture, values, and preferences. It is broader than 'empirically supported treatments' (specific manualized therapies validated for specific disorders) because it emphasizes clinical judgment and the individual patient, not just choosing a manual.",
    keyPoints: ["research + clinical expertise + patient values", "broader than ESTs", "APA definition"],
  },
  {
    id: "thr-011",
    category: "therapy",
    topic: "Family systems",
    difficulty: 3,
    question: "What is the core idea of family systems therapy?",
    answer:
      "Family systems therapy views the family as an interconnected emotional unit; an individual's symptoms are understood in the context of family patterns rather than as located solely 'in' the person (the 'identified patient'). Key concepts include homeostasis, boundaries, subsystems, triangulation, and circular (vs linear) causality. Approaches include Bowenian (differentiation of self), structural (Minuchin), and strategic therapy.",
    keyPoints: ["family as system", "identified patient", "boundaries/triangulation", "circular causality", "Bowen/Minuchin"],
  },
  {
    id: "thr-012",
    category: "therapy",
    topic: "Trauma treatment",
    difficulty: 2,
    question: "Name evidence-based treatments for PTSD.",
    answer:
      "First-line trauma-focused psychotherapies: Prolonged Exposure (PE), Cognitive Processing Therapy (CPT), and trauma-focused CBT. Eye Movement Desensitization and Reprocessing (EMDR) is also recommended. Pharmacologically, SSRIs/SNRIs (e.g., sertraline, paroxetine) are first-line medications. Prazosin is used for trauma-related nightmares. Trauma-focused psychotherapies generally show stronger and more durable effects than medication alone.",
    keyPoints: ["PE, CPT, TF-CBT", "EMDR", "SSRIs/SNRIs first-line meds", "prazosin for nightmares"],
  },
  {
    id: "thr-013",
    category: "therapy",
    topic: "Behavioral principles",
    difficulty: 1,
    question: "Distinguish classical from operant conditioning.",
    answer:
      "Classical (Pavlovian) conditioning: an initially neutral stimulus becomes a conditioned stimulus by association with an unconditioned stimulus, eliciting a conditioned response (involuntary/reflexive learning). Operant (instrumental) conditioning: behavior is shaped by its consequences — reinforcement increases behavior and punishment decreases it (voluntary learning). Classical explains phobia acquisition; operant explains how avoidance is maintained via negative reinforcement.",
    keyPoints: ["classical = association, reflexive (Pavlov)", "operant = consequences (Skinner)", "reinforcement vs punishment", "phobia acquisition vs maintenance"],
  },
  {
    id: "thr-014",
    category: "therapy",
    topic: "Behavioral principles",
    difficulty: 2,
    question: "Explain the four contingencies: positive/negative reinforcement and positive/negative punishment.",
    answer:
      "Reinforcement increases behavior; punishment decreases it. 'Positive' means adding a stimulus, 'negative' means removing one. Positive reinforcement: add a pleasant stimulus (praise) → behavior ↑. Negative reinforcement: remove an aversive stimulus (stop nagging) → behavior ↑. Positive punishment: add an aversive stimulus (scolding) → behavior ↓. Negative punishment: remove a pleasant stimulus (take away phone) → behavior ↓.",
    keyPoints: ["reinforcement ↑, punishment ↓", "positive = add, negative = remove", "neg reinforcement ≠ punishment"],
    choices: [
      "Negative reinforcement decreases behavior by adding something aversive",
      "Negative reinforcement increases behavior by removing an aversive stimulus",
      "Positive punishment increases behavior",
      "Reinforcement and punishment are the same thing",
    ],
    correctIndex: 1,
  },
  {
    id: "thr-015",
    category: "therapy",
    topic: "Group & modalities",
    difficulty: 3,
    question: "What are Yalom's therapeutic factors in group therapy (name several)?",
    answer:
      "Irvin Yalom identified therapeutic factors including: instillation of hope, universality (realizing one is not alone), imparting information, altruism, corrective recapitulation of the primary family group, development of socializing techniques, imitative behavior, interpersonal learning, group cohesiveness, catharsis, and existential factors. Group cohesiveness is considered the group analog of the individual therapeutic alliance.",
    keyPoints: ["universality", "instillation of hope", "interpersonal learning", "cohesiveness = alliance analog", "altruism, catharsis"],
  },
  {
    id: "thr-016",
    category: "therapy",
    topic: "CBT for depression",
    difficulty: 2,
    question: "What is behavioral activation and why does it work for depression?",
    answer:
      "Behavioral activation counters the depressive cycle in which low mood → withdrawal/inactivity → fewer rewards/mastery → worse mood. The patient schedules and gradually increases engagement in valued, pleasurable, and mastery activities regardless of current motivation, breaking the avoidance spiral and increasing positive reinforcement from the environment. It is effective as a standalone treatment, not just a CBT component.",
    keyPoints: ["breaks withdrawal→low reward→low mood cycle", "schedule valued/mastery activities", "action before motivation", "effective standalone"],
  },
];
